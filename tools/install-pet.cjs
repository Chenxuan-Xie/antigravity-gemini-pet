'use strict';
/**
 * Antigravity Gemini 娘桌宠 v4.0 — 独立一键安装器（零改写 app.asar）
 *
 * - 将独立运行时复制到 `~/.gemini/antigravity-gemini-pet`（可通过 `--runtime=<dir>` 自定义）
 * - 升级安装时自动保留 `data/pet-prefs.json` 偏好与所有已安装的额外 `.webm`（如 106 动作全量包、用户自制动画）
 * - 无损备份并包装桌面 / 开始菜单 `Antigravity.lnk`（若检测到完整增强套件则跳过覆盖并提示共存）
 * - 若 Antigravity 当前已带 CDP 端口运行，自动热注入立即生效
 */
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { resolveResourcesDir, resolveAppExecutable, resolveNodeBin } = require('./agy-paths.cjs');
const { wrapShortcuts } = require('./shortcut-helper.cjs');
const { bootPet } = require('./boot-pet.cjs');

const SOURCE_ROOT = path.resolve(__dirname, '..');

function parseArgs(argv) {
  const opts = {
    runtimeDir: process.env.AGY_PET_RUNTIME_DIR || path.join(os.homedir(), '.gemini', 'antigravity-gemini-pet'),
    antigravityDir: process.env.AGY_APP_DIR || '',
    noShortcuts: false,
    noLive: false,
    quiet: false,
  };
  for (const arg of argv) {
    if (arg.startsWith('--runtime=')) opts.runtimeDir = path.resolve(arg.slice('--runtime='.length));
    else if (arg.startsWith('--antigravity-dir=')) opts.antigravityDir = path.resolve(arg.slice('--antigravity-dir='.length));
    else if (arg === '--no-shortcuts') opts.noShortcuts = true;
    else if (arg === '--no-live') opts.noLive = true;
    else if (arg === '--quiet') opts.quiet = true;
  }
  return opts;
}

function copyDirMerge(srcDir, dstDir, { overwrite = true } = {}) {
  if (!fs.existsSync(srcDir)) return 0;
  fs.mkdirSync(dstDir, { recursive: true });
  let count = 0;
  for (const entry of fs.readdirSync(srcDir, { withFileTypes: true })) {
    const src = path.join(srcDir, entry.name);
    const dst = path.join(dstDir, entry.name);
    if (entry.isDirectory()) {
      count += copyDirMerge(src, dst, { overwrite });
    } else if (entry.isFile()) {
      if (overwrite || !fs.existsSync(dst)) {
        fs.copyFileSync(src, dst);
        count += 1;
      }
    }
  }
  return count;
}

function detectFullSuiteDir() {
  const candidates = [
    process.env.AGY_SUITE_RUNTIME_DIR,
    path.join(os.homedir(), '.gemini', 'antigravity-suite'),
  ].filter(Boolean);
  for (const dir of candidates) {
    if (fs.existsSync(path.join(dir, 'antigravity-gemini-pet', 'core', 'pet-widget.js'))) {
      return path.resolve(dir);
    }
  }
  return null;
}

async function installPet(rawOptions = {}) {
  const runtimeDir = path.resolve(rawOptions.runtimeDir || path.join(os.homedir(), '.gemini', 'antigravity-gemini-pet'));
  const log = rawOptions.quiet ? () => {} : (...a) => console.log(...a);

  if (rawOptions.antigravityDir) {
    process.env.AGY_APP_DIR = rawOptions.antigravityDir;
  }

  const sameDir = path.resolve(SOURCE_ROOT) === runtimeDir;
  log(`[1/4] 准备独立运行目录：${runtimeDir}`);
  fs.mkdirSync(path.join(runtimeDir, 'data'), { recursive: true });

  if (!sameDir) {
    copyDirMerge(path.join(SOURCE_ROOT, 'core'), path.join(runtimeDir, 'core'), { overwrite: true });
    copyDirMerge(path.join(SOURCE_ROOT, 'tools'), path.join(runtimeDir, 'tools'), { overwrite: true });
    // 素材目录采用“增量合并”，保留已下载的 106 动作全量包与用户自定义 .webm！
    copyDirMerge(path.join(SOURCE_ROOT, 'assets', 'sprites'), path.join(runtimeDir, 'assets', 'sprites'), { overwrite: true });
    copyDirMerge(path.join(SOURCE_ROOT, 'assets', 'sounds'), path.join(runtimeDir, 'assets', 'sounds'), { overwrite: true });
    copyDirMerge(path.join(SOURCE_ROOT, 'assets', 'webm'), path.join(runtimeDir, 'assets', 'webm'), { overwrite: false });
    for (const docFile of ['LICENSE', 'THIRD_PARTY_LICENSES.md', 'install-full-pack.ps1', 'uninstall.ps1', 'install-full-pack.sh', 'uninstall.sh']) {
      const src = path.join(SOURCE_ROOT, docFile);
      if (fs.existsSync(src)) {
        const dst = path.join(runtimeDir, docFile);
        fs.copyFileSync(src, dst);
        if (process.platform !== 'win32' && docFile.endsWith('.sh')) {
          try { fs.chmodSync(dst, 0o755); } catch {}
        }
      }
    }
  }

  // 记录当前 Node 可执行路径，供静默 VBS 启动器直接调用（免 PATH 依赖）
  const nodeBin = resolveNodeBin();
  fs.writeFileSync(path.join(runtimeDir, 'data', 'node-bin.txt'), `${nodeBin}\n`, 'utf8');

  const webmDir = path.join(runtimeDir, 'assets', 'webm');
  const webmCount = fs.existsSync(webmDir)
    ? fs.readdirSync(webmDir).filter((f) => f.toLowerCase().endsWith('.webm')).length
    : 0;
  log(`[2/4] 核心代码与透明动画就绪：当前共 ${webmCount} 个 720p 24fps WebM 动画（已自动保留既有扩展包与偏好）。`);

  // 检测是否已安装完整增强套件
  const fullSuiteDir = detectFullSuiteDir();
  if (fullSuiteDir) {
    log(`      提示：检测到本机已安装完整增强套件 (${fullSuiteDir})，将自动避免覆盖套件快捷方式。`);
  }

  // 查找 Antigravity 主程序（绝不写入官方 app.asar 或 macOS .app 内部）
  let resourcesDir = '';
  let exePath = '';
  try {
    resourcesDir = resolveResourcesDir({ refresh: true });
    const candidate = resolveAppExecutable(resourcesDir);
    if (fs.existsSync(candidate)) exePath = candidate;
  } catch {}

  let shortcutResult = { wrapped: [], skippedSuite: [] };
  if (!rawOptions.noShortcuts && (process.platform === 'win32' || process.platform === 'darwin')) {
    if (process.platform === 'darwin') {
      log('[3/4] 正在生成 macOS 独立启动器（~/Applications/Antigravity Pet.app，零改动官方 .app 代码签名）...');
      shortcutResult = wrapShortcuts(runtimeDir, exePath, { resourcesDir, nodeBin });
      if (shortcutResult.appPath) {
        log(`      已生成 ${shortcutResult.appPath} 与 launch-antigravity-pet.command（可拖入程序坞 Dock）。`);
      }
    } else {
      log('[3/4] 正在无损备份并配置 Antigravity 启动快捷方式（零改写 app.asar）...');
      shortcutResult = wrapShortcuts(runtimeDir, exePath);
      if (shortcutResult.wrapped.length > 0) {
        log(`      已接管 ${shortcutResult.wrapped.length} 个快捷方式，原件已备份至 data/shortcut-backups/。`);
      } else if (shortcutResult.skippedSuite.length > 0) {
        log(`      已跳过 ${shortcutResult.skippedSuite.length} 个由完整增强套件托管的快捷方式。`);
      } else {
        log('      未找到桌面或开始菜单的 Antigravity.lnk，可通过运行 node tools/launch-pet.cjs 启动。');
      }
    }
  } else {
    log('[3/4] 已跳过快捷方式配置。');
  }

  let liveAttached = false;
  if (!rawOptions.noLive) {
    log('[4/4] 正在检测运行中的 Antigravity 窗口以尝试即时挂载...');
    try {
      const boot = await bootPet({
        runtimeRoot: runtimeDir,
        maxAttempts: 2,
        intervalMs: 250,
        settleMs: 0,
      });
      liveAttached = !!boot.attached;
      if (liveAttached) {
        log(`      已成功热挂载到当前 Antigravity 窗口（素材服务端口 127.0.0.1:${boot.server.port}）！`);
      } else {
        log('      当前窗口未开启调试端口或未运行；下次通过桌面/开始菜单快捷方式启动 Antigravity 即可自动出现 Gemini 娘！');
      }
    } catch {
      log('      将在下次启动 Antigravity 时自动挂载 Gemini 娘。');
    }
  } else {
    log('[4/4] 已跳过实时窗口检测。');
  }

  // 写入安装元数据
  fs.writeFileSync(
    path.join(runtimeDir, 'data', 'install-meta.json'),
    JSON.stringify({
      version: '4.0.0',
      installedAt: new Date().toISOString(),
      runtimeDir,
      exePath: exePath || null,
      nodeBin,
      webmCount,
    }, null, 2) + '\n',
    'utf8',
  );

  return {
    ok: true,
    runtimeDir,
    exePath: exePath || null,
    webmCount,
    shortcuts: shortcutResult,
    liveAttached,
    fullSuiteDetected: !!fullSuiteDir,
  };
}

if (require.main === module) {
  const opts = parseArgs(process.argv.slice(2));
  installPet(opts)
    .then((res) => {
      if (!opts.quiet) {
        console.log('\n✅ Gemini 娘桌面伴侣 v4.0 独立版安装完成！');
        if (res.webmCount < 106) {
          const hintCmd = process.platform === 'darwin' ? 'bash ./install-full-pack.sh' : '.\\install-full-pack.ps1';
          console.log(`💡 如需解锁全部 106 款高清动画（~356 MB），可运行：${hintCmd}`);
        }
      }
    })
    .catch((err) => {
      console.error('❌ 安装失败:', err.message);
      process.exit(1);
    });
}

module.exports = { installPet };

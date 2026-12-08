'use strict';
/**
 * Antigravity Gemini 娘桌宠 v4.0 — 独立无损卸载器
 *
 * - 仅停止独立的 `antigravity-gemini-pet` 本地服务（绝不影响完整增强套件守护进程！）
 * - 从 `data/shortcut-backups/` 逐字节还原原始 `Antigravity.lnk`
 * - 默认保留 `data/pet-prefs.json` 与 `assets/webm/`（避免重复下载 356 MB 全量包）；
 *   传入 `--purge` 可彻底删除整个独立运行目录
 */
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { restoreShortcuts } = require('./shortcut-helper.cjs');
const { probeHealth } = require('./boot-pet.cjs');

function parseArgs(argv) {
  const opts = {
    runtimeDir: process.env.AGY_PET_RUNTIME_DIR || path.join(os.homedir(), '.gemini', 'antigravity-gemini-pet'),
    purge: false,
    noShortcuts: false,
    quiet: false,
  };
  for (const arg of argv) {
    if (arg.startsWith('--runtime=')) opts.runtimeDir = path.resolve(arg.slice('--runtime='.length));
    else if (arg === '--purge') opts.purge = true;
    else if (arg === '--no-shortcuts') opts.noShortcuts = true;
    else if (arg === '--quiet') opts.quiet = true;
  }
  return opts;
}

async function stopStandaloneServer(runtimeDir) {
  const stoppedPids = [];
  const pidFile = path.join(runtimeDir, 'data', 'pet-server.pid');
  const candidatePids = new Set();

  if (fs.existsSync(pidFile)) {
    try {
      const info = JSON.parse(fs.readFileSync(pidFile, 'utf8'));
      if (info && info.service === 'antigravity-gemini-pet' && Number.isInteger(info.pid)) {
        candidatePids.add(info.pid);
      }
    } catch {}
  }

  for (const port of [Number(process.env.AGY_PET_PORT || 19823), 19829]) {
    const health = await probeHealth(port);
    if (
      health &&
      health.service === 'antigravity-gemini-pet' &&
      (!health.runtimeRoot || path.resolve(health.runtimeRoot) === path.resolve(runtimeDir)) &&
      Number.isInteger(Number(health.pid))
    ) {
      candidatePids.add(Number(health.pid));
    }
  }

  for (const pid of candidatePids) {
    if (pid <= 0 || pid === process.pid) continue;
    try {
      process.kill(pid, 'SIGTERM');
      stoppedPids.push(pid);
    } catch {}
  }

  try {
    if (fs.existsSync(pidFile)) fs.unlinkSync(pidFile);
  } catch {}
  return stoppedPids;
}

async function uninstallPet(rawOptions = {}) {
  const runtimeDir = path.resolve(rawOptions.runtimeDir || path.join(os.homedir(), '.gemini', 'antigravity-gemini-pet'));
  const log = rawOptions.quiet ? () => {} : (...a) => console.log(...a);

  log(`[1/3] 正在停止独立桌宠本地服务（若运行中）...`);
  const stoppedPids = await stopStandaloneServer(runtimeDir);
  if (stoppedPids.length > 0) {
    log(`      已停止独立服务进程 PID: ${stoppedPids.join(', ')}`);
  } else {
    log('      未发现属于此目录的独立服务进程。');
  }

  let shortcutResult = { restored: [], missing: [] };
  if (!rawOptions.noShortcuts && (process.platform === 'win32' || process.platform === 'darwin')) {
    log(process.platform === 'darwin'
      ? '[2/3] 正在移除 macOS 独立启动器（Antigravity Pet.app 与 .command）...'
      : '[2/3] 正在还原 Antigravity 原始快捷方式...');
    shortcutResult = restoreShortcuts(runtimeDir);
    if (shortcutResult.restored.length > 0) {
      log(process.platform === 'darwin'
        ? `      已移除 ${shortcutResult.restored.join(', ')}。`
        : `      已无损还原 ${shortcutResult.restored.length} 个原始快捷方式。`);
    } else {
      log('      无需还原的启动器或快捷方式。');
    }
  } else {
    log('[2/3] 已跳过快捷方式还原。');
  }

  if (rawOptions.purge) {
    log(`[3/3] 已指定 --purge，正在清理运行目录：${runtimeDir}`);
    if (fs.existsSync(runtimeDir)) {
      fs.rmSync(runtimeDir, { recursive: true, force: true });
    }
  } else {
    log('[3/3] 正在移除程序脚本（自动保留 data/pet-prefs.json 与 assets/webm/ 以免重下动画包）...');
    for (const sub of ['core', 'tools', 'backup']) {
      const target = path.join(runtimeDir, sub);
      if (fs.existsSync(target)) {
        fs.rmSync(target, { recursive: true, force: true });
      }
    }
  }

  return { ok: true, runtimeDir, stoppedPids, shortcuts: shortcutResult, purged: !!rawOptions.purge };
}

if (require.main === module) {
  const opts = parseArgs(process.argv.slice(2));
  uninstallPet(opts)
    .then(() => {
      if (!opts.quiet) {
        console.log('\n✅ Gemini 娘桌面伴侣独立版已安全卸载（官方 app.asar 从未被修改）。');
        if (!opts.purge) {
          console.log('   如需一并删除偏好设置与已下载的 106 款动画素材，请追加 -Purge / --purge 参数。');
        }
      }
    })
    .catch((err) => {
      console.error('❌ 卸载失败:', err.message);
      process.exit(1);
    });
}

module.exports = { uninstallPet };

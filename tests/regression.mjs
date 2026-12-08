/**
 * Antigravity Gemini 娘桌面伴侣 v4.0 — 独立仓库回归测试套件
 */
import assert from 'node:assert/strict';
import fs from 'node:fs';
import http from 'node:http';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import { createPetServer, sanitizePetPrefs } from '../core/pet-server.mjs';

const require = createRequire(import.meta.url);
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');

const { installPet } = require('../tools/install-pet.cjs');
const { uninstallPet } = require('../tools/uninstall-pet.cjs');

let passed = 0;
async function test(name, fn) {
  await fn();
  passed += 1;
  console.log(`  ✓ ${name}`);
}

function rawRequest(port, reqPath, { method = 'GET', headers = {}, body = null } = {}) {
  return new Promise((resolve, reject) => {
    const req = http.request(
      { host: '127.0.0.1', port, path: reqPath, method, headers },
      (res) => {
        const chunks = [];
        res.on('data', (c) => chunks.push(c));
        res.on('end', () => resolve({ status: res.statusCode, headers: res.headers, body: Buffer.concat(chunks) }));
      },
    );
    req.on('error', reject);
    if (body) req.write(body);
    req.end();
  });
}

async function run() {
  console.log('Running antigravity-gemini-pet regression tests...\n');

  await test('所有 JS/CJS/MJS 文件通过 node --check 语法检查', () => {
    const dirs = ['core', 'tools', 'tests'];
    const files = [];
    for (const d of dirs) {
      const abs = path.join(ROOT, d);
      for (const entry of fs.readdirSync(abs, { withFileTypes: true })) {
        if (entry.isFile() && /\.(js|cjs|mjs)$/i.test(entry.name)) {
          files.push(path.join(abs, entry.name));
        }
      }
    }
    assert.ok(files.length >= 10, `预期至少 10 个脚本文件，实际 ${files.length}`);
    for (const f of files) {
      execFileSync(process.execPath, ['--check', f], { stdio: 'pipe' });
    }
  });

  await test('核心 18 款 WebM、idle.png 与 7 组 WAV 音效完整存在', () => {
    const core18 = [
      'click_happy', 'click_shy', 'click_tickle', 'click_tsundere', 'click_wave',
      'drag', 'eat_token', 'idle', 'move_crab', 'move_run', 'move_step', 'turn',
      'work_error', 'work_result', 'work_success', 'work_think', 'work_tool', 'work_wait',
    ];
    for (const id of core18) {
      const p = path.join(ROOT, 'assets', 'webm', `${id}.webm`);
      assert.ok(fs.existsSync(p), `缺少核心动画 ${id}.webm`);
      assert.ok(fs.statSync(p).size > 10_000, `动画文件异常偏小: ${id}.webm`);
    }
    assert.ok(fs.statSync(path.join(ROOT, 'assets', 'sprites', 'idle.png')).size > 1000);
    const wavs = fs.readdirSync(path.join(ROOT, 'assets', 'sounds')).filter((f) => f.endsWith('.wav'));
    assert.equal(wavs.length, 7);
  });

  // 启动临时独立服务端进行完整接口与安全测试
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'agy-pet-test-'));
  const prefsFile = path.join(tmpDir, 'data', 'pet-prefs.json');
  const { server } = createPetServer({ runtimeRoot: ROOT, prefsFile });
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  const port = server.address().port;

  try {
    await test('GET /api/health 返回独立服务标识与 startedAt', async () => {
      const r = await rawRequest(port, '/api/health');
      assert.equal(r.status, 200);
      const data = JSON.parse(r.body.toString('utf8'));
      assert.equal(data.ok, true);
      assert.equal(data.service, 'antigravity-gemini-pet');
      assert.equal(data.port, port);
      assert.ok(Number.isFinite(data.startedAt) && data.startedAt > 0);
    });

    await test('GET /api/suite/pet-assets 返回 18 webm / 1 sprite / 7 sounds 清单', async () => {
      const r = await rawRequest(port, '/api/suite/pet-assets');
      assert.equal(r.status, 200);
      const data = JSON.parse(r.body.toString('utf8'));
      assert.equal(data.ok, true);
      assert.equal(Object.keys(data.assets.webm).length, 18);
      assert.equal(Object.keys(data.assets.sprites).length, 1);
      assert.equal(Object.keys(data.assets.sounds).length, 7);
      // 非 19823 自定义端口应返回绝对 URL
      assert.ok(data.assets.webm.idle.startsWith(`http://127.0.0.1:${port}/api/suite/pet-assets/webm/`));
    });

    await test('GET /api/suite/pet-assets/webm/idle.webm 支持 HTTP 206 Range 且魔数正确', async () => {
      const r = await rawRequest(port, '/api/suite/pet-assets/webm/idle.webm', {
        headers: { Range: 'bytes=0-63' },
      });
      assert.equal(r.status, 206);
      assert.equal(r.headers['content-type'], 'video/webm');
      assert.match(String(r.headers['content-range']), /^bytes 0-63\/\d+$/);
      assert.equal(r.body.length, 64);
      // EBML / WebM 文件头魔数 1A 45 DF A3
      assert.deepEqual([...r.body.subarray(0, 4)], [0x1a, 0x45, 0xdf, 0xa3]);

      const oob = await rawRequest(port, '/api/suite/pet-assets/webm/idle.webm', {
        headers: { Range: 'bytes=999999999-' },
      });
      assert.equal(oob.status, 416);
    });

    await test('HEAD /api/suite/pet-assets/sprites/idle.png 返回 200 且响应体为空', async () => {
      const r = await rawRequest(port, '/api/suite/pet-assets/sprites/idle.png', { method: 'HEAD' });
      assert.equal(r.status, 200);
      assert.equal(r.headers['content-type'], 'image/png');
      assert.equal(r.body.length, 0);
    });

    await test('路径穿越、非法扩展名与跨站 Origin/Host 全部被拦截', async () => {
      const badPaths = [
        '/api/suite/pet-assets/webm/../../package.json',
        '/api/suite/pet-assets/webm/%2e%2e%2fpackage.json',
        '/api/suite/pet-assets/webm/..%5cpackage.json',
        '/api/suite/pet-assets/unknown/idle.webm',
        '/api/suite/pet-assets/webm/idle.png',
        '/api/suite/pet-assets?kind=webm&file=../package.json',
      ];
      for (const p of badPaths) {
        const r = await rawRequest(port, p);
        assert.ok(r.status === 400 || r.status === 403, `期望 ${p} 返回 400/403，实际 ${r.status}`);
      }

      const evilOrigin = await rawRequest(port, '/api/suite/pet-assets', {
        headers: { Origin: 'https://evil.example' },
      });
      assert.equal(evilOrigin.status, 403);

      const goodOrigin = await rawRequest(port, '/api/suite/pet-assets', {
        headers: { Origin: 'http://127.0.0.1:54321' },
      });
      assert.equal(goodOrigin.status, 200);
      assert.equal(goodOrigin.headers['access-control-allow-origin'], 'http://127.0.0.1:54321');

      const evilHost = await rawRequest(port, '/api/health', {
        headers: { Host: 'evil.example:19823' },
      });
      assert.equal(evilHost.status, 403);
    });

    await test('GET/POST /api/suite/pet-prefs 白名单清洗、合并与原子持久化', async () => {
      const empty = await rawRequest(port, '/api/suite/pet-prefs');
      assert.equal(empty.status, 200);
      assert.deepEqual(JSON.parse(empty.body.toString('utf8')).prefs, {});

      const payload = JSON.stringify({
        prefs: {
          sizePx: 260, // 应钳制到 180
          scalePreset: 'custom',
          showBubbles: false,
          dndMode: true,
          roamEnabled: false,
          evilKey: 'should-drop',
          randomPool: { work_think: true, 'BAD-KEY!': true },
          todos: [{ id: 't1', text: '测试待办', done: false }],
        },
      });
      const saved = await rawRequest(port, '/api/suite/pet-prefs', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Content-Length': Buffer.byteLength(payload) },
        body: payload,
      });
      assert.equal(saved.status, 200);
      const savedPrefs = JSON.parse(saved.body.toString('utf8')).prefs;
      assert.equal(savedPrefs.sizePx, 180);
      assert.equal(savedPrefs.scalePreset, 'custom');
      assert.equal(savedPrefs.showBubbles, false);
      assert.equal(savedPrefs.dndMode, true);
      assert.equal(savedPrefs.evilKey, undefined);
      assert.deepEqual(savedPrefs.randomPool, { work_think: true });

      // 再次 patch，确认 randomPool 增量合并且旧字段保留
      const patch2 = JSON.stringify({ sizePx: 30, randomPool: { eat_token: false } });
      const res2 = await rawRequest(port, '/api/suite/pet-prefs', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Content-Length': Buffer.byteLength(patch2) },
        body: patch2,
      });
      assert.equal(res2.status, 200);
      const p2 = JSON.parse(res2.body.toString('utf8')).prefs;
      assert.equal(p2.sizePx, 64);
      assert.equal(p2.showBubbles, false);
      assert.deepEqual(p2.randomPool, { work_think: true, eat_token: false });

      // 确认磁盘文件已写入且无残留 .tmp-* 文件
      assert.ok(fs.existsSync(prefsFile));
      const leftover = fs.readdirSync(path.dirname(prefsFile)).filter((f) => f.includes('.tmp-'));
      assert.equal(leftover.length, 0);

      // sanitizePetPrefs 对非法输入安全返回空对象
      assert.deepEqual(sanitizePetPrefs(null), {});
      assert.deepEqual(sanitizePetPrefs([1, 2, 3]), {});
    });

    await test('隔离目录 installPet / 增量升级 / uninstallPet / purge 全流程', async () => {
      const runtimeDir = path.join(tmpDir, 'runtime');
      const r1 = await installPet({ runtimeDir, noShortcuts: true, noLive: true, quiet: true });
      assert.equal(r1.ok, true);
      assert.equal(r1.webmCount, 18);
      assert.ok(fs.existsSync(path.join(runtimeDir, 'core', 'pet-widget.js')));
      assert.ok(fs.existsSync(path.join(runtimeDir, 'core', 'pet-server.mjs')));

      // 模拟用户已安装自定义动画与偏好
      const customWebm = path.join(runtimeDir, 'assets', 'webm', 'custom_dance.webm');
      const customPrefs = path.join(runtimeDir, 'data', 'pet-prefs.json');
      fs.writeFileSync(customWebm, Buffer.from('custom-webm-marker'));
      fs.writeFileSync(customPrefs, JSON.stringify({ sizePx: 128 }));

      // 覆盖安装应保留自定义动画与偏好
      const r2 = await installPet({ runtimeDir, noShortcuts: true, noLive: true, quiet: true });
      assert.equal(r2.webmCount, 19);
      assert.equal(fs.readFileSync(customWebm, 'utf8'), 'custom-webm-marker');
      assert.equal(JSON.parse(fs.readFileSync(customPrefs, 'utf8')).sizePx, 128);

      // 默认卸载保留数据与素材，仅删除 core/tools
      await uninstallPet({ runtimeDir, noShortcuts: true, quiet: true });
      assert.ok(!fs.existsSync(path.join(runtimeDir, 'core')));
      assert.ok(fs.existsSync(customWebm));
      assert.ok(fs.existsSync(customPrefs));

      // --purge 彻底移除目录
      await uninstallPet({ runtimeDir, noShortcuts: true, purge: true, quiet: true });
      assert.ok(!fs.existsSync(runtimeDir));
    });
  } finally {
    await new Promise((resolve) => server.close(resolve));
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }

  await test('所有 .ps1 脚本包含 UTF-8 BOM 且通过 PowerShell 语法解析', () => {
    const ps1Files = fs.readdirSync(ROOT).filter((f) => f.toLowerCase().endsWith('.ps1')).map((f) => path.join(ROOT, f));
    assert.equal(ps1Files.length, 4, '预期根目录有 4 个 .ps1 脚本');
    for (const f of ps1Files) {
      const head = fs.readFileSync(f).subarray(0, 3);
      assert.deepEqual([...head], [0xef, 0xbb, 0xbf], `${path.basename(f)} 缺少 UTF-8 BOM`);
    }
    if (process.platform === 'win32') {
      const script = [
        '$files = Get-ChildItem -LiteralPath $env:AGY_TEST_ROOT -Filter *.ps1 -File;',
        '$allErrors = @();',
        'foreach ($f in $files) {',
        '  $tokens = $null; $errs = $null;',
        '  [void][System.Management.Automation.Language.Parser]::ParseFile($f.FullName, [ref]$tokens, [ref]$errs);',
        '  if ($errs -and $errs.Count -gt 0) { $allErrors += "$($f.Name): $($errs[0].Message)" }',
        '}',
        'if ($allErrors.Count -gt 0) { Write-Error ($allErrors -join "; "); exit 1 }',
      ].join(' ');
      execFileSync('powershell.exe', ['-NoProfile', '-NonInteractive', '-Command', script], {
        windowsHide: true,
        stdio: 'pipe',
        env: { ...process.env, AGY_TEST_ROOT: ROOT },
      });
    }
  });

  await test('所有 .sh 与 .command 脚本为纯 LF、无 BOM 且兼容 macOS Bash 3.2', () => {
    const shFiles = [
      'install.sh',
      'install-online.sh',
      'uninstall.sh',
      'install-full-pack.sh',
      '双击一键安装.command',
      '双击一键卸载.command',
    ];
    for (const rel of shFiles) {
      const abs = path.join(ROOT, rel);
      assert.ok(fs.existsSync(abs), `缺少 macOS 脚本: ${rel}`);
      const buf = fs.readFileSync(abs);
      assert.ok(!(buf[0] === 0xef && buf[1] === 0xbb && buf[2] === 0xbf), `${rel} 不得包含 UTF-8 BOM`);
      assert.ok(!buf.includes(0x0d), `${rel} 必须使用纯 LF 换行`);
      const text = buf.toString('utf8');
      assert.ok(!/\bdeclare\s+-A\b|\bmapfile\b|\breadarray\b|\$\{[A-Za-z0-9_]+,,\}/.test(text), `${rel} 需兼容 macOS Bash 3.2`);
      const unbraced = text.match(/\$[A-Za-z_][A-Za-z0-9_]*[^\x00-\x7F]/);
      assert.ok(!unbraced, `${rel} 存在紧跟非 ASCII 字符的裸变量 (${unbraced?.[0]})，请改为 \${VAR}`);
      if (process.platform === 'darwin') {
        execFileSync('/bin/bash', ['-n', abs], { stdio: 'pipe' });
      }
    }
  });

  if (process.platform === 'darwin') {
    await test('[macOS] 端到端 install.sh、Antigravity Pet.app plutil 校验与 uninstall.sh', () => {
      const macTmp = fs.mkdtempSync(path.join(os.tmpdir(), 'agy-pet-mac-'));
      try {
        const mockApp = path.join(macTmp, 'Antigravity.app');
        const mockRes = path.join(mockApp, 'Contents', 'Resources');
        const mockMacos = path.join(mockApp, 'Contents', 'MacOS');
        fs.mkdirSync(mockRes, { recursive: true });
        fs.mkdirSync(mockMacos, { recursive: true });
        fs.writeFileSync(path.join(mockRes, 'app.asar'), Buffer.from('mock-asar'));
        fs.writeFileSync(path.join(mockRes, 'antigravity.icns'), Buffer.from('mock-icns'));
        fs.writeFileSync(path.join(mockMacos, 'Antigravity'), '#!/bin/bash\nexit 0\n', { mode: 0o755 });

        const runtimeDir = path.join(macTmp, 'runtime');
        const launcherApp = path.join(macTmp, 'Applications', 'Antigravity Pet.app');
        const env = { ...process.env, AGY_PET_LAUNCHER_APP: launcherApp };

        execFileSync('/bin/bash', [path.join(ROOT, 'install.sh'), '--runtime', runtimeDir, '--app', mockApp, '--no-live'], { env, stdio: 'pipe' });
        assert.ok(!fs.existsSync(path.join(mockRes, 'app')), 'macOS 安装不得修改官方 Antigravity.app');
        assert.ok(fs.existsSync(path.join(launcherApp, 'Contents', 'MacOS', 'launcher')));
        assert.ok(fs.existsSync(path.join(launcherApp, 'Contents', 'Resources', 'antigravity.icns')));
        execFileSync('/usr/bin/plutil', ['-lint', path.join(launcherApp, 'Contents', 'Info.plist')], { stdio: 'pipe' });
        execFileSync('/bin/bash', ['-n', path.join(launcherApp, 'Contents', 'MacOS', 'launcher')], { stdio: 'pipe' });

        // Zip-Slip 阻断测试
        const mockZip = path.join(macTmp, 'pack.zip');
        execFileSync('python3', ['-c', `import zipfile, sys
with zipfile.ZipFile(sys.argv[1], 'w') as zf:
  zf.writestr('webm/sea_lion_dance.webm', b'demo')
  zf.writestr('../escape.txt', b'bad')`, mockZip], { stdio: 'pipe' });
        execFileSync('/bin/bash', [path.join(runtimeDir, 'install-full-pack.sh'), '--runtime', runtimeDir, '--zip', mockZip], { env, stdio: 'pipe' });
        assert.ok(fs.existsSync(path.join(runtimeDir, 'assets', 'webm', 'sea_lion_dance.webm')));
        assert.ok(!fs.existsSync(path.join(runtimeDir, 'escape.txt')));

        execFileSync('/bin/bash', [path.join(runtimeDir, 'uninstall.sh'), '--runtime', runtimeDir, '--purge'], { env, stdio: 'pipe' });
        assert.ok(!fs.existsSync(launcherApp), '卸载应移除 Antigravity Pet.app');
        assert.ok(!fs.existsSync(runtimeDir), '--purge 应清空运行目录');
      } finally {
        fs.rmSync(macTmp, { recursive: true, force: true });
      }
    });
  }

  await test('中英双语 README 图片与相对链接全部有效，4 组 GIF 魔数与体积合规', () => {
    const gifFiles = [
      'demo-dual-theme.gif',
      'demo-work-states.gif',
      'demo-festivals-food.gif',
      'demo-play-daily.gif',
    ];
    for (const g of gifFiles) {
      const abs = path.join(ROOT, 'docs', 'assets', g);
      assert.ok(fs.existsSync(abs), `缺少演示 GIF: ${g}`);
      const buf = fs.readFileSync(abs);
      assert.ok(buf.length > 200_000 && buf.length < 5_000_000, `${g} 大小异常: ${buf.length} bytes`);
      const sig = buf.subarray(0, 6).toString('ascii');
      assert.ok(sig === 'GIF89a' || sig === 'GIF87a', `${g} 非合法 GIF 文件头: ${sig}`);
    }

    for (const relDoc of ['README.md', 'docs/README_en.md']) {
      const absDoc = path.join(ROOT, relDoc);
      const docDir = path.dirname(absDoc);
      const md = fs.readFileSync(absDoc, 'utf8');

      // 检查所有 <img src="..."> 与 ![alt](path)
      const imgTargets = [
        ...[...md.matchAll(/<img[^>]+src="([^"]+)"/gi)].map((m) => m[1]),
        ...[...md.matchAll(/!\[[^\]]*\]\(([^)]+)\)/g)].map((m) => m[1]),
      ].filter((u) => !/^https?:\/\//i.test(u));
      assert.ok(imgTargets.length >= 6, `${relDoc} 应至少引用 6 张本地展示图/GIF，实际 ${imgTargets.length}`);
      for (const target of imgTargets) {
        const resolved = path.resolve(docDir, target.split('#')[0]);
        assert.ok(fs.existsSync(resolved), `${relDoc} 图片链接不存在: ${target}`);
      }

      // 检查相对 href="..." 与 [text](path)
      const linkTargets = [
        ...[...md.matchAll(/href="([^"]+)"/gi)].map((m) => m[1]),
        ...[...md.matchAll(/(?<!!)\[[^\]]+\]\(([^)]+)\)/g)].map((m) => m[1]),
      ].filter((u) => u && !u.startsWith('#') && !/^https?:\/\//i.test(u) && !u.startsWith('mailto:'));
      for (const target of linkTargets) {
        const resolved = path.resolve(docDir, target.split('#')[0]);
        assert.ok(fs.existsSync(resolved), `${relDoc} 相对链接不存在: ${target}`);
      }
    }
  });

  console.log(`\n✅ 全部 ${passed} 项回归测试通过！`);
}

run().catch((err) => {
  console.error('\n❌ 回归测试失败:', err);
  process.exit(1);
});

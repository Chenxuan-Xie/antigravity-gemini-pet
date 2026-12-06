'use strict';
/**
 * Antigravity Gemini 娘桌宠 v4.0 — 独立启动注入与轻量守护脚本
 *
 * 1. 确保本地回环素材服务就绪（默认 127.0.0.1:19823）：
 *    - 若检测到完整增强套件守护进程已运行，直接复用（绝不终止套件进程！）；
 *    - 若检测到旧版独立 `antigravity-gemini-pet` 进程（源码 mtime 更新），自动平滑替换；
 * 2. 通过 `cdp-discovery.cjs` 发现 Antigravity 2.0 本地 CDP 调试端口；
 * 3. 使用 Node 22 内置 `WebSocket` 将 `core/pet-widget.js` 无侵入注入主页面（零改写 app.asar）。
 */
const fs = require('node:fs');
const path = require('node:path');
const { spawn } = require('node:child_process');
const { discoverCdp, isCommittedAppFrame } = require('./cdp-discovery.cjs');
const { resolveNodeBin } = require('./agy-paths.cjs');

const ROOT_DIR = path.resolve(__dirname, '..');
const SERVER_SCRIPT = path.join(ROOT_DIR, 'core', 'pet-server.mjs');
const WIDGET_SCRIPT = path.join(ROOT_DIR, 'core', 'pet-widget.js');
const DEFAULT_PORT = Number(process.env.AGY_PET_PORT || 19823);
const DEFAULT_PORT_FILE = process.env.APPDATA
  ? path.join(process.env.APPDATA, 'Antigravity', 'DevToolsActivePort')
  : '';

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function probeHealth(port = DEFAULT_PORT) {
  try {
    const res = await fetch(`http://127.0.0.1:${port}/api/health`, {
      signal: AbortSignal.timeout(1200),
    });
    if (!res.ok) return null;
    const data = await res.json();
    return data && typeof data === 'object' ? data : null;
  } catch {
    return null;
  }
}

async function isPortServingPetAssets(port = DEFAULT_PORT) {
  try {
    const res = await fetch(`http://127.0.0.1:${port}/api/suite/pet-assets`, {
      signal: AbortSignal.timeout(1200),
    });
    return res.ok;
  } catch {
    return false;
  }
}

function tryKillPid(pid) {
  if (!Number.isInteger(pid) || pid <= 0 || pid === process.pid) return;
  try {
    process.kill(pid, 'SIGTERM');
  } catch {}
}

/**
 * 确保素材服务运行并返回实际可用端口。
 */
async function ensurePetServer(options = {}) {
  const preferredPort = Number(options.port || DEFAULT_PORT);
  const runtimeRoot = path.resolve(options.runtimeRoot || ROOT_DIR);
  const serverPath = path.join(runtimeRoot, 'core', 'pet-server.mjs');
  const scriptMtime = fs.existsSync(serverPath) ? fs.statSync(serverPath).mtimeMs : 0;

  let port = preferredPort;
  const health = await probeHealth(preferredPort);

  if (health) {
    if (health.service === 'antigravity-gemini-pet') {
      const sameRoot = !health.runtimeRoot || path.resolve(health.runtimeRoot) === runtimeRoot;
      const isStale = !health.startedAt || Number(health.startedAt) + 500 < scriptMtime || !sameRoot;
      if (!isStale) {
        return { port: preferredPort, reused: true, source: 'standalone' };
      }
      // 仅替换旧版独立桌宠服务进程
      if (health.pid) {
        tryKillPid(Number(health.pid));
        for (let i = 0; i < 15; i++) {
          await sleep(120);
          if (!(await probeHealth(preferredPort))) break;
        }
      }
    } else if (await isPortServingPetAssets(preferredPort)) {
      // 完整增强套件守护进程已开启桌宠接口：直接安全复用，绝不终止
      return { port: preferredPort, reused: true, source: 'suite' };
    } else {
      // 19823 被完整套件（但未启用桌宠模块）或其他程序占用：自动回退到独立备用端口
      port = 19829;
      const altHealth = await probeHealth(port);
      if (altHealth && altHealth.service === 'antigravity-gemini-pet') {
        const isAltStale = !altHealth.startedAt || Number(altHealth.startedAt) + 500 < scriptMtime;
        if (!isAltStale) return { port, reused: true, source: 'standalone-alt' };
        if (altHealth.pid) {
          tryKillPid(Number(altHealth.pid));
          await sleep(350);
        }
      }
    }
  }

  const nodeBin = resolveNodeBin();
  const child = spawn(nodeBin, [serverPath], {
    cwd: runtimeRoot,
    detached: true,
    windowsHide: true,
    stdio: 'ignore',
    env: {
      ...process.env,
      AGY_PET_PORT: String(port),
      AGY_PET_RUNTIME_DIR: runtimeRoot,
      AGY_PET_WATCH_APP: options.watchApp === false ? '0' : '1',
    },
  });
  child.unref();

  for (let i = 0; i < 30; i++) {
    await sleep(120);
    const ready = await probeHealth(port);
    if (ready) return { port, reused: false, source: 'standalone-spawned' };
  }
  throw new Error(`桌宠本地素材服务启动超时 (127.0.0.1:${port})`);
}

/**
 * 极简零依赖 CDP WebSocket 客户端（基于 Node 22 内置 globalThis.WebSocket）。
 */
function openCdpSession(wsUrl, timeoutMs = 8000) {
  return new Promise((resolve, reject) => {
    const ws = new WebSocket(wsUrl);
    let seq = 0;
    const pending = new Map();
    const timer = setTimeout(() => {
      try { ws.close(); } catch {}
      reject(new Error('CDP WebSocket 连接超时'));
    }, timeoutMs);

    ws.addEventListener('open', () => {
      clearTimeout(timer);
      const send = (method, params = {}) => new Promise((res, rej) => {
        const id = ++seq;
        const callTimer = setTimeout(() => {
          pending.delete(id);
          rej(new Error(`CDP 调用超时: ${method}`));
        }, timeoutMs);
        pending.set(id, { res, rej, callTimer });
        ws.send(JSON.stringify({ id, method, params }));
      });
      const close = () => {
        for (const item of pending.values()) clearTimeout(item.callTimer);
        pending.clear();
        try { ws.close(); } catch {}
      };
      resolve({ send, close });
    });

    ws.addEventListener('message', (event) => {
      let msg;
      try { msg = JSON.parse(String(event.data)); } catch { return; }
      if (!msg.id || !pending.has(msg.id)) return;
      const item = pending.get(msg.id);
      pending.delete(msg.id);
      clearTimeout(item.callTimer);
      if (msg.error) item.rej(new Error(msg.error.message || JSON.stringify(msg.error)));
      else item.res(msg.result);
    });

    ws.addEventListener('error', (err) => {
      clearTimeout(timer);
      reject(new Error(err?.message || 'CDP WebSocket 错误'));
    });
  });
}

function buildInjectionExpression(widgetSource, assetPort) {
  const baseLine = assetPort === 19823
    ? `window.__agyPetAssetBase = window.__agyPetAssetBase || 'http://127.0.0.1:19823/api/suite/pet-assets';`
    : `window.__agyPetAssetBase = 'http://127.0.0.1:${assetPort}/api/suite/pet-assets';`;
  return `(() => {\n  ${baseLine}\n  window.__agyGeminiPetStandalone = true;\n${widgetSource}\n  return { ok: true, version: '4.0.0' };\n})();`;
}

async function injectPetIntoAntigravity(options = {}) {
  const onlyIfMissing = options.onlyIfMissing !== false;
  const assetPort = Number(options.assetPort || DEFAULT_PORT);
  const widgetPath = path.resolve(options.widgetPath || WIDGET_SCRIPT);
  const widgetSource = fs.readFileSync(widgetPath, 'utf8');

  const endpoint = await discoverCdp({
    ignoreCache: !!options.ignoreCache,
    noScan: !!options.noScan,
  });
  const pages = (endpoint.targets || []).filter(
    (t) => t.type === 'page' && t.webSocketDebuggerUrl && /^https?:\/\/127\.0\.0\.1(?::|\/)/.test(t.url || ''),
  );

  let injected = 0;
  let present = 0;
  let skipped = 0;

  for (const page of pages) {
    let session;
    try {
      session = await openCdpSession(page.webSocketDebuggerUrl, 6000);
      await session.send('Page.enable');
      const tree = await session.send('Page.getFrameTree');
      const topFrame = tree?.frameTree?.frame;
      if (!topFrame || !isCommittedAppFrame(topFrame, page.url)) {
        skipped += 1;
        continue;
      }

      if (onlyIfMissing) {
        const check = await session.send('Runtime.evaluate', {
          expression: 'Boolean(document.getElementById("agy-gemini-pet-root") || typeof window.__agyGeminiPetCleanup === "function")',
          returnByValue: true,
        });
        if (check?.result?.value === true) {
          present += 1;
          continue;
        }
      }

      const evalRes = await session.send('Runtime.evaluate', {
        expression: buildInjectionExpression(widgetSource, assetPort),
        returnByValue: true,
      });
      if (evalRes?.exceptionDetails) {
        throw new Error(evalRes.exceptionDetails.text || '注入执行异常');
      }
      injected += 1;
    } catch {
      skipped += 1;
    } finally {
      session?.close();
    }
  }

  return { port: endpoint.port, pages: pages.length, injected, present, skipped };
}

async function bootPet(options = {}) {
  const serverInfo = await ensurePetServer({
    port: options.port || DEFAULT_PORT,
    runtimeRoot: options.runtimeRoot || ROOT_DIR,
    watchApp: options.watchApp,
  });

  const startedAt = Number(options.startedAt || Date.now());
  const maxAttempts = Number(options.maxAttempts || 120);
  const intervalMs = Number(options.intervalMs || 250);
  const settleMs = Number(options.settleMs ?? 1800);
  const force = !!options.force;

  let attached = false;
  let lastResult = null;
  for (let attempt = 0; attempt < maxAttempts; attempt++) {
    let portFileFresh = false;
    try {
      if (DEFAULT_PORT_FILE && fs.existsSync(DEFAULT_PORT_FILE)) {
        portFileFresh = fs.statSync(DEFAULT_PORT_FILE).mtimeMs >= startedAt - 5000;
      }
    } catch {}
    const noScan = !portFileFresh && attempt % 12 !== 10;
    try {
      const res = await injectPetIntoAntigravity({
        onlyIfMissing: !force,
        ignoreCache: true,
        noScan,
        assetPort: serverInfo.port,
      });
      lastResult = res;
      if (res.injected > 0 || res.present > 0) {
        attached = true;
        break;
      }
    } catch {}
    await sleep(intervalMs);
  }

  // 启动页跳转到正式 HostBridge 端口后补检一次，确保主界面稳定显示桌宠
  if (attached && settleMs > 0) {
    await sleep(settleMs);
    try {
      lastResult = await injectPetIntoAntigravity({
        onlyIfMissing: true,
        ignoreCache: true,
        assetPort: serverInfo.port,
      });
    } catch {}
  }

  return { attached, server: serverInfo, result: lastResult };
}

if (require.main === module) {
  const args = process.argv.slice(2);
  const once = args.includes('--once');
  const force = args.includes('--force');
  bootPet({
    maxAttempts: once ? 3 : 120,
    settleMs: once ? 0 : 1800,
    force,
  })
    .then((summary) => {
      if (args.includes('--json')) {
        console.log(JSON.stringify(summary));
      } else if (summary.attached) {
        console.log(`[gemini-pet] 已就绪 (素材端口 ${summary.server.port}, 注入 ${summary.result?.injected || 0}, 已存在 ${summary.result?.present || 0})`);
      } else if (once) {
        process.exitCode = 2;
      }
    })
    .catch((err) => {
      console.error('[gemini-pet] 启动失败:', err.message);
      process.exitCode = 1;
    });
}

module.exports = { ensurePetServer, injectPetIntoAntigravity, bootPet, probeHealth };

'use strict';
/**
 * Antigravity Gemini 娘桌宠 v4.0 — 零改写启动器
 *
 * 读取当前 Windows 系统代理，以 `--remote-debugging-port=0 --remote-debugging-address=127.0.0.1`
 * 拉起官方原生 Antigravity.exe（完全不改写 app.asar），并异步拉起 `boot-pet.cjs` 完成自动挂载。
 */
const fs = require('node:fs');
const path = require('node:path');
const { spawn } = require('node:child_process');
const { resolveResourcesDir, resolveNodeBin } = require('./agy-paths.cjs');
const { getProxyEnvironment, loopbackBypass } = require('./native-proxy.cjs');

const ROOT_DIR = path.resolve(__dirname, '..');
const BOOT_SCRIPT = path.join(__dirname, 'boot-pet.cjs');

function resolveAntigravityExe() {
  if (process.env.AGY_EXE_PATH && fs.existsSync(process.env.AGY_EXE_PATH)) {
    return process.env.AGY_EXE_PATH;
  }
  const resourcesDir = resolveResourcesDir({ refresh: true });
  const appDir = path.dirname(resourcesDir);
  const exePath = path.join(appDir, 'Antigravity.exe');
  if (!fs.existsSync(exePath)) {
    throw new Error(`未找到 Antigravity.exe（已检查 ${exePath}）。请确认已安装 Antigravity 或设置环境变量 AGY_APP_DIR。`);
  }
  return exePath;
}

function buildLaunchArgs(passthroughArgs = []) {
  const args = [...passthroughArgs];
  const hasDebugPort = args.some((a) => /^--remote-debugging-port(=|$)/i.test(a));
  const hasDebugAddr = args.some((a) => /^--remote-debugging-address(=|$)/i.test(a));
  if (!hasDebugPort) args.unshift('--remote-debugging-port=0');
  if (!hasDebugAddr) args.unshift('--remote-debugging-address=127.0.0.1');

  // 透传系统代理并确保 localhost/127.0.0.1 绕过代理（避免阻断本地素材与 CDP 接口）
  const proxyEnv = getProxyEnvironment(process.env);
  if (proxyEnv.HTTPS_PROXY || proxyEnv.HTTP_PROXY) {
    const hasBypass = args.some((a) => /^--proxy-bypass-list=/i.test(a));
    if (!hasBypass) {
      args.push(`--proxy-bypass-list=${loopbackBypass()}`);
    }
  }
  return { args, proxyEnv };
}

function launchAntigravityWithPet(passthroughArgs = []) {
  const exePath = resolveAntigravityExe();
  const nodeBin = resolveNodeBin();
  const { args, proxyEnv } = buildLaunchArgs(passthroughArgs);

  const appChild = spawn(exePath, args, {
    cwd: path.dirname(exePath),
    detached: true,
    stdio: 'ignore',
    env: { ...process.env, ...proxyEnv },
  });
  appChild.unref();

  const bootChild = spawn(nodeBin, [BOOT_SCRIPT], {
    cwd: ROOT_DIR,
    detached: true,
    windowsHide: true,
    stdio: 'ignore',
    env: { ...process.env, AGY_PET_RUNTIME_DIR: ROOT_DIR },
  });
  bootChild.unref();

  return { exePath, pid: appChild.pid, bootPid: bootChild.pid };
}

if (require.main === module) {
  try {
    launchAntigravityWithPet(process.argv.slice(2));
  } catch (err) {
    console.error('[gemini-pet] 启动 Antigravity 失败:', err.message);
    process.exit(1);
  }
}

module.exports = { resolveAntigravityExe, buildLaunchArgs, launchAntigravityWithPet };

'use strict';
/**
 * Windows 快捷方式无损接管与还原工具
 *
 * - 在修改桌面 / 开始菜单的 Antigravity.lnk 前，逐字节备份至 `<runtime>/data/shortcut-backups/`
 * - 若检测到快捷方式已由完整套件（antigravity-suite）接管，跳过覆盖避免冲突
 * - 卸载时完整还原原始 .lnk 文件
 */
const fs = require('node:fs');
const path = require('node:path');
const { execFileSync } = require('node:child_process');

function getCandidateShortcuts() {
  if (process.platform !== 'win32') return [];
  const list = [];
  const userProfile = process.env.USERPROFILE || '';
  const appData = process.env.APPDATA || '';
  const psScript = [
    '[Console]::OutputEncoding=[System.Text.UTF8Encoding]::new($false);',
    '$paths=@();',
    '$desk=[Environment]::GetFolderPath("DesktopDirectory");',
    'if($desk){$paths+=(Join-Path $desk "Antigravity.lnk")};',
    '$sm=[Environment]::GetFolderPath("Programs");',
    'if($sm){$paths+=(Join-Path $sm "Antigravity\\Antigravity.lnk"); $paths+=(Join-Path $sm "Antigravity.lnk")};',
    '$paths | ConvertTo-Json -Compress',
  ].join(' ');
  try {
    const out = execFileSync('powershell.exe', ['-NoProfile', '-NonInteractive', '-Command', psScript], {
      windowsHide: true,
      encoding: 'utf8',
      timeout: 5000,
    }).trim();
    const parsed = JSON.parse(out || '[]');
    for (const p of Array.isArray(parsed) ? parsed : [parsed]) {
      if (p) list.push(p);
    }
  } catch {
    if (userProfile) list.push(path.join(userProfile, 'Desktop', 'Antigravity.lnk'));
    if (appData) {
      list.push(path.join(appData, 'Microsoft', 'Windows', 'Start Menu', 'Programs', 'Antigravity', 'Antigravity.lnk'));
      list.push(path.join(appData, 'Microsoft', 'Windows', 'Start Menu', 'Programs', 'Antigravity.lnk'));
    }
  }
  return [...new Set(list)].filter((p) => fs.existsSync(p));
}

function readShortcutMeta(lnkPath) {
  const script = [
    '[Console]::OutputEncoding=[System.Text.UTF8Encoding]::new($false);',
    '$sh=New-Object -ComObject WScript.Shell;',
    '$sc=$sh.CreateShortcut($env:AGY_LNK_PATH);',
    '@{target=$sc.TargetPath;args=$sc.Arguments;icon=$sc.IconLocation;cwd=$sc.WorkingDirectory;desc=$sc.Description} | ConvertTo-Json -Compress',
  ].join(' ');
  const out = execFileSync('powershell.exe', ['-NoProfile', '-NonInteractive', '-Command', script], {
    windowsHide: true,
    encoding: 'utf8',
    timeout: 5000,
    env: { ...process.env, AGY_LNK_PATH: lnkPath },
  }).trim();
  return JSON.parse(out || '{}');
}

function writeWrappedShortcut(lnkPath, vbsPath, iconPath, workingDir, description) {
  const script = [
    '$sh=New-Object -ComObject WScript.Shell;',
    '$sc=$sh.CreateShortcut($env:AGY_LNK_PATH);',
    '$sc.TargetPath=(Join-Path $env:WINDIR "System32\\wscript.exe");',
    '$sc.Arguments=("`"" + $env:AGY_VBS_PATH + "`"");',
    'if($env:AGY_ICON_PATH){$sc.IconLocation=$env:AGY_ICON_PATH};',
    'if($env:AGY_WORK_DIR){$sc.WorkingDirectory=$env:AGY_WORK_DIR};',
    'if($env:AGY_DESC){$sc.Description=$env:AGY_DESC};',
    '$sc.WindowStyle=7;',
    '$sc.Save();',
  ].join(' ');
  execFileSync('powershell.exe', ['-NoProfile', '-NonInteractive', '-Command', script], {
    windowsHide: true,
    encoding: 'utf8',
    timeout: 5000,
    env: {
      ...process.env,
      AGY_LNK_PATH: lnkPath,
      AGY_VBS_PATH: vbsPath,
      AGY_ICON_PATH: iconPath || '',
      AGY_WORK_DIR: workingDir || '',
      AGY_DESC: description || 'Antigravity (Gemini-chan Desktop Pet)',
    },
  });
}

function createDesktopPetShortcut(desktopLnkPath, vbsPath, exePath) {
  writeWrappedShortcut(
    desktopLnkPath,
    vbsPath,
    exePath ? `${exePath},0` : '',
    exePath ? path.dirname(exePath) : '',
    'Antigravity (含 Gemini 娘桌宠 v4.0)',
  );
}

function isSuiteManagedShortcut(meta) {
  const combined = `${meta.target || ''} ${meta.args || ''}`.toLowerCase();
  return (
    combined.includes('antigravity-suite') ||
    combined.includes('antigravity-claude-skin') ||
    combined.includes('antigravity-account-switcher')
  );
}

function isAlreadyWrappedByPet(meta, vbsPath) {
  const combined = `${meta.target || ''} ${meta.args || ''}`.toLowerCase();
  return combined.includes('start-pet-silent.vbs') || combined.includes(String(vbsPath || '').toLowerCase());
}

function wrapShortcuts(runtimeRoot, exePath) {
  if (process.platform !== 'win32') return { wrapped: [], skippedSuite: [], createdFallback: null };
  const backupDir = path.join(runtimeRoot, 'data', 'shortcut-backups');
  const manifestFile = path.join(backupDir, 'manifest.json');
  const vbsPath = path.join(runtimeRoot, 'tools', 'start-pet-silent.vbs');

  let manifest = {};
  if (fs.existsSync(manifestFile)) {
    try { manifest = JSON.parse(fs.readFileSync(manifestFile, 'utf8')) || {}; } catch {}
  }

  const candidates = getCandidateShortcuts();
  const wrapped = [];
  const skippedSuite = [];

  for (const lnkPath of candidates) {
    let meta;
    try { meta = readShortcutMeta(lnkPath); } catch { continue; }

    if (isSuiteManagedShortcut(meta)) {
      skippedSuite.push(lnkPath);
      continue;
    }

    if (!isAlreadyWrappedByPet(meta, vbsPath) && !manifest[lnkPath]) {
      fs.mkdirSync(backupDir, { recursive: true });
      const backupName = `shortcut-${Object.keys(manifest).length + 1}-${Buffer.from(lnkPath).toString('hex').slice(-12)}.lnk`;
      const backupPath = path.join(backupDir, backupName);
      fs.copyFileSync(lnkPath, backupPath);
      manifest[lnkPath] = {
        originalPath: lnkPath,
        backupFile: backupName,
        backedUpAt: new Date().toISOString(),
        originalTarget: meta.target || '',
      };
    }

    const iconLoc = (meta.icon && meta.icon !== ',0') ? meta.icon : (exePath ? `${exePath},0` : '');
    const workDir = exePath ? path.dirname(exePath) : (meta.cwd || '');
    writeWrappedShortcut(lnkPath, vbsPath, iconLoc, workDir, meta.desc || 'Antigravity (Gemini-chan Desktop Pet)');
    wrapped.push(lnkPath);
  }

  if (Object.keys(manifest).length > 0) {
    fs.mkdirSync(backupDir, { recursive: true });
    fs.writeFileSync(manifestFile, JSON.stringify(manifest, null, 2) + '\n', 'utf8');
  }

  return { wrapped, skippedSuite };
}

function restoreShortcuts(runtimeRoot) {
  if (process.platform !== 'win32') return { restored: [], missing: [] };
  const backupDir = path.join(runtimeRoot, 'data', 'shortcut-backups');
  const manifestFile = path.join(backupDir, 'manifest.json');
  if (!fs.existsSync(manifestFile)) return { restored: [], missing: [] };

  let manifest = {};
  try { manifest = JSON.parse(fs.readFileSync(manifestFile, 'utf8')) || {}; } catch { return { restored: [], missing: [] }; }

  const restored = [];
  const missing = [];
  for (const [lnkPath, record] of Object.entries(manifest)) {
    const backupPath = path.join(backupDir, record.backupFile || '');
    if (record.backupFile && fs.existsSync(backupPath)) {
      fs.mkdirSync(path.dirname(lnkPath), { recursive: true });
      fs.copyFileSync(backupPath, lnkPath);
      restored.push(lnkPath);
    } else {
      missing.push(lnkPath);
    }
  }
  return { restored, missing };
}

module.exports = {
  getCandidateShortcuts,
  readShortcutMeta,
  wrapShortcuts,
  restoreShortcuts,
  createDesktopPetShortcut,
  isSuiteManagedShortcut,
};

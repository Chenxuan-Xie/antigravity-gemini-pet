<#
.SYNOPSIS
  一键无损卸载 Antigravity Gemini 娘桌面伴侣 v4.0（独立版）。
  默认保留偏好设置与已下载的动画素材；追加 -Purge 可彻底清空目录。
.EXAMPLE
  powershell -ExecutionPolicy Bypass -File .\uninstall.ps1
.EXAMPLE
  powershell -ExecutionPolicy Bypass -File .\uninstall.ps1 -Purge
#>
param(
    [string]$RuntimeDir = '',
    [switch]$Purge,
    [switch]$NoShortcuts
)

$ErrorActionPreference = 'Stop'
[Console]::OutputEncoding = [System.Text.UTF8Encoding]::new($false)

$nodeCmd = Get-Command node -ErrorAction SilentlyContinue
$nodeExe = if ($nodeCmd) { $nodeCmd.Source } else { Join-Path $env:ProgramFiles 'nodejs\node.exe' }
if (-not (Test-Path -LiteralPath $nodeExe)) {
    Write-Host '❌ 未找到 Node.js，无法执行卸载脚本。' -ForegroundColor Red
    exit 1
}

$uninstallScript = Join-Path $PSScriptRoot 'tools\uninstall-pet.cjs'
if (-not (Test-Path -LiteralPath $uninstallScript)) {
    $fallbackDir = if ($RuntimeDir) { $RuntimeDir } else { Join-Path $HOME '.gemini\antigravity-gemini-pet' }
    $uninstallScript = Join-Path $fallbackDir 'tools\uninstall-pet.cjs'
}

$nodeArgs = @($uninstallScript)
if ($RuntimeDir) { $nodeArgs += "--runtime=$RuntimeDir" }
if ($Purge) { $nodeArgs += '--purge' }
if ($NoShortcuts) { $nodeArgs += '--no-shortcuts' }

& $nodeExe @nodeArgs
exit $LASTEXITCODE

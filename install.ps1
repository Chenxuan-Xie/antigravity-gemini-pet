<#
.SYNOPSIS
  一键安装 Antigravity Gemini 娘桌面伴侣 v4.0（独立版 · 零改写 app.asar）。
  One-click standalone installer for Gemini-chan Desktop Pet v4.0.

.EXAMPLE
  powershell -ExecutionPolicy Bypass -File .\install.ps1
.EXAMPLE
  powershell -ExecutionPolicy Bypass -File .\install.ps1 -WithFullPack
#>
param(
    [string]$RuntimeDir = '',
    [string]$AntigravityDir = '',
    [switch]$WithFullPack,
    [switch]$NoShortcuts,
    [switch]$NoLive
)

$ErrorActionPreference = 'Stop'
[Console]::OutputEncoding = [System.Text.UTF8Encoding]::new($false)

Write-Host ''
Write-Host '================================================================' -ForegroundColor Magenta
Write-Host '  Antigravity Gemini 娘桌面伴侣 v4.0 · 独立一键安装（零改写 ASAR）' -ForegroundColor Magenta
Write-Host '================================================================' -ForegroundColor Magenta
Write-Host ''

# 1. 检查 Node.js 22+
$nodeCmd = Get-Command node -ErrorAction SilentlyContinue
if (-not $nodeCmd) {
    $candidates = @(
        (Join-Path $env:ProgramFiles 'nodejs\node.exe'),
        (Join-Path $env:LOCALAPPDATA 'Programs\nodejs\node.exe')
    )
    foreach ($c in $candidates) {
        if ($c -and (Test-Path -LiteralPath $c)) {
            $nodeExe = $c
            break
        }
    }
} else {
    $nodeExe = $nodeCmd.Source
}

if (-not $nodeExe) {
    Write-Host '❌ 未检测到 Node.js！本工具需要 Node.js 22+（零第三方依赖）。' -ForegroundColor Red
    Write-Host '   请先前往 https://nodejs.org/ 安装 Node.js 22 LTS，或执行：winget install OpenJS.NodeJS.LTS' -ForegroundColor Yellow
    exit 1
}

$verRaw = (& $nodeExe -v).Trim()
if ($verRaw -match '^v(\d+)\.') {
    $major = [int]$Matches[1]
    if ($major -lt 22) {
        Write-Host "❌ 当前 Node.js 版本为 $verRaw，需要 Node.js 22+（内置 WebSocket 客户端）。" -ForegroundColor Red
        Write-Host '   请升级 Node.js 22 LTS 后重试：https://nodejs.org/' -ForegroundColor Yellow
        exit 1
    }
}
Write-Host "✓ 检测到 Node.js $verRaw ($nodeExe)" -ForegroundColor Green

# 2. 调用独立安装器
$installScript = Join-Path $PSScriptRoot 'tools\install-pet.cjs'
$nodeArgs = @($installScript)
if ($RuntimeDir) { $nodeArgs += "--runtime=$RuntimeDir" }
if ($AntigravityDir) { $nodeArgs += "--antigravity-dir=$AntigravityDir" }
if ($NoShortcuts) { $nodeArgs += '--no-shortcuts' }
if ($NoLive) { $nodeArgs += '--no-live' }

& $nodeExe @nodeArgs
if ($LASTEXITCODE -ne 0) {
    exit $LASTEXITCODE
}

# 3. 可选：同时下载安装 106 款全量高清动画扩展包 (~356 MB)
if ($WithFullPack) {
    Write-Host ''
    $packScript = Join-Path $PSScriptRoot 'install-full-pack.ps1'
    $packParams = @{}
    if ($RuntimeDir) { $packParams['RuntimeDir'] = $RuntimeDir }
    & $packScript @packParams
}

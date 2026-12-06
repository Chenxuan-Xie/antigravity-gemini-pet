<#
.SYNOPSIS
  从 GitHub 在线一键下载并安装 Antigravity Gemini 娘桌面伴侣 v4.0（独立版）。
.EXAMPLE
  irm https://raw.githubusercontent.com/Chenxuan-Xie/antigravity-gemini-pet/main/install-online.ps1 | iex
#>
param(
    [string]$DownloadDir = (Join-Path $env:TEMP 'antigravity-gemini-pet-download'),
    [string]$RuntimeDir = '',
    [string]$AntigravityDir = '',
    [switch]$WithFullPack,
    [switch]$NoShortcuts,
    [switch]$NoLive
)

$ErrorActionPreference = 'Stop'

# Windows PowerShell 5.1 默认未启用 TLS 1.2，强制开启以兼容 GitHub HTTPS
try {
    [Net.ServicePointManager]::SecurityProtocol = [Net.ServicePointManager]::SecurityProtocol -bor [Net.SecurityProtocolType]::Tls12
} catch {}

if (Test-Path -LiteralPath $DownloadDir) {
    Remove-Item -LiteralPath $DownloadDir -Recurse -Force -ErrorAction SilentlyContinue
}
New-Item -ItemType Directory -Path $DownloadDir -Force | Out-Null

$zip = Join-Path $DownloadDir 'antigravity-gemini-pet.zip'
$url = 'https://github.com/Chenxuan-Xie/antigravity-gemini-pet/archive/refs/heads/main.zip'
Write-Host '正在下载 Antigravity Gemini 娘桌面伴侣 v4.0（内置核心 18 款 720p 透明动画）...' -ForegroundColor Cyan
Write-Host "来源：$url" -ForegroundColor DarkGray
Invoke-WebRequest -Uri $url -OutFile $zip -UseBasicParsing

Write-Host '正在解压安装包...' -ForegroundColor Cyan
Expand-Archive -LiteralPath $zip -DestinationPath $DownloadDir -Force

$installer = Join-Path $DownloadDir 'antigravity-gemini-pet-main\install.ps1'
$forward = @{}
if ($RuntimeDir) { $forward['RuntimeDir'] = $RuntimeDir }
if ($AntigravityDir) { $forward['AntigravityDir'] = $AntigravityDir }
if ($WithFullPack) { $forward['WithFullPack'] = $true }
if ($NoShortcuts) { $forward['NoShortcuts'] = $true }
if ($NoLive) { $forward['NoLive'] = $true }

& $installer @forward

#!/usr/bin/env bash
# Antigravity Gemini 娘桌面伴侣 v4.0 — macOS 在线一行安装脚本（兼容 Bash 3.2+）
# 用法 / Usage:
#   curl -fsSL https://raw.githubusercontent.com/Chenxuan-Xie/antigravity-gemini-pet/main/install-online.sh | bash
#   curl -fsSL https://raw.githubusercontent.com/Chenxuan-Xie/antigravity-gemini-pet/main/install-online.sh | bash -s -- --with-full-pack
set -euo pipefail

REPO_URL="${AGY_PET_ZIP_URL:-https://github.com/Chenxuan-Xie/antigravity-gemini-pet/archive/refs/heads/main.zip}"
TMP_DIR="$(mktemp -d "${TMPDIR:-/tmp}/antigravity-gemini-pet-download.XXXXXX")"

cleanup() {
  rm -rf "$TMP_DIR" >/dev/null 2>&1 || true
}
trap cleanup EXIT

ARCHIVE="$TMP_DIR/pet.zip"
echo "正在下载 Antigravity Gemini 娘桌面伴侣 v4.0（内置核心 18 款 720p 透明动画）..."
echo "来源：${REPO_URL}"
curl -fsSL --retry 2 --connect-timeout 15 -o "$ARCHIVE" "$REPO_URL"

echo "正在解压安装包..."
if command -v ditto >/dev/null 2>&1; then
  ditto -x -k "$ARCHIVE" "$TMP_DIR"
elif command -v unzip >/dev/null 2>&1; then
  unzip -q -o "$ARCHIVE" -d "$TMP_DIR"
else
  echo "❌ 未找到 ditto 或 unzip，无法解压安装包。" >&2
  exit 1
fi

SRC_DIR="$TMP_DIR/antigravity-gemini-pet-main"
if [ ! -f "$SRC_DIR/install.sh" ]; then
  SRC_DIR="$(find "$TMP_DIR" -maxdepth 2 -name 'install.sh' -exec dirname {} \; | head -n 1)"
fi
if [ -z "$SRC_DIR" ] || [ ! -f "$SRC_DIR/install.sh" ]; then
  echo "❌ 解压后的安装包中未找到 install.sh。" >&2
  exit 1
fi

chmod +x "$SRC_DIR/install.sh"
bash "$SRC_DIR/install.sh" "$@"

#!/usr/bin/env bash
# Antigravity Gemini 娘桌面伴侣 v4.0 — macOS 一键独立安装脚本（兼容 Bash 3.2+）
# 严格零改写官方 Antigravity.app 代码签名与 app.asar。
set -euo pipefail

if [ -n "${BASH_SOURCE[0]:-}" ] && [ -f "${BASH_SOURCE[0]}" ]; then
  SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
else
  SCRIPT_DIR="$(pwd)"
fi

RUNTIME_DIR="${AGY_PET_RUNTIME_DIR:-$HOME/.gemini/antigravity-gemini-pet}"
APP_DIR=""
WITH_FULL_PACK="0"
NO_SHORTCUTS="0"
NO_LIVE="0"

while [ $# -gt 0 ]; do
  case "$1" in
    --runtime) RUNTIME_DIR="${2:-}"; shift 2 ;;
    --runtime=*) RUNTIME_DIR="${1#*=}"; shift ;;
    --app) APP_DIR="${2:-}"; shift 2 ;;
    --app=*) APP_DIR="${1#*=}"; shift ;;
    --with-full-pack) WITH_FULL_PACK="1"; shift ;;
    --no-shortcuts) NO_SHORTCUTS="1"; shift ;;
    --no-live) NO_LIVE="1"; shift ;;
    -h|--help)
      echo "用法: ./install.sh [--runtime <dir>] [--app </Applications/Antigravity.app>] [--with-full-pack] [--no-shortcuts] [--no-live]"
      exit 0 ;;
    *)
      echo "未知参数: $1" >&2
      exit 1 ;;
  esac
done

echo ""
echo "================================================================"
echo "  Antigravity Gemini 娘桌面伴侣 v4.0 · macOS 独立安装（零改写 .app）"
echo "================================================================"
echo ""

NODE_BIN="${AGY_NODE_BIN:-}"
if [ -z "$NODE_BIN" ] || [ ! -x "$NODE_BIN" ]; then
  for cand in "$(command -v node 2>/dev/null || true)" /opt/homebrew/bin/node /usr/local/bin/node /opt/local/bin/node "$HOME/.nvm/current/bin/node"; do
    if [ -n "$cand" ] && [ -x "$cand" ]; then
      NODE_BIN="$cand"
      break
    fi
  done
fi

if [ -z "$NODE_BIN" ] || [ ! -x "$NODE_BIN" ]; then
  echo "❌ 未检测到 Node.js！本工具需要 Node.js 22+（零第三方 npm 依赖）。" >&2
  echo "   请先运行：brew install node@22  或前往 https://nodejs.org/ 安装。" >&2
  exit 1
fi

NODE_VER="$("$NODE_BIN" -v | tr -d '[:space:]')"
NODE_MAJOR="$(printf '%s' "$NODE_VER" | sed -E 's/^v([0-9]+).*/\1/')"
if [ -z "$NODE_MAJOR" ] || [ "$NODE_MAJOR" -lt 22 ]; then
  echo "❌ 当前 Node.js 版本为 ${NODE_VER}，需要 Node.js 22 或更高版本（内置 WebSocket 客户端）。" >&2
  echo "   请先升级：brew install node@22" >&2
  exit 1
fi
echo "✓ 检测到 Node.js ${NODE_VER} (${NODE_BIN})"

NODE_ARGS=("$SCRIPT_DIR/tools/install-pet.cjs" "--runtime=$RUNTIME_DIR")
if [ -n "$APP_DIR" ]; then NODE_ARGS+=("--antigravity-dir=$APP_DIR"); fi
if [ "$NO_SHORTCUTS" = "1" ]; then NODE_ARGS+=("--no-shortcuts"); fi
if [ "$NO_LIVE" = "1" ]; then NODE_ARGS+=("--no-live"); fi

"$NODE_BIN" "${NODE_ARGS[@]}"

if [ "$WITH_FULL_PACK" = "1" ] && [ -f "$SCRIPT_DIR/install-full-pack.sh" ]; then
  echo ""
  bash "$SCRIPT_DIR/install-full-pack.sh" --runtime "$RUNTIME_DIR"
fi

LAUNCHER_APP="${AGY_PET_LAUNCHER_APP:-$HOME/Applications/Antigravity Pet.app}"
echo ""
echo "================================================================"
echo "  启动方式（官方 Antigravity.app 代码签名 100% 完好）："
echo "    • Spotlight / 访达打开：${LAUNCHER_APP}（可拖入程序坞 Dock）"
echo "    • 双击脚本：${RUNTIME_DIR}/launch-antigravity-pet.command"
echo "  📦 解锁全部 106 款高清动画："
echo "    bash \"${RUNTIME_DIR}/install-full-pack.sh\""
echo "  🧹 无损卸载："
echo "    bash \"${RUNTIME_DIR}/uninstall.sh\""
echo "================================================================"
echo ""

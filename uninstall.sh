#!/usr/bin/env bash
# Antigravity Gemini 娘桌面伴侣 v4.0 — macOS 一键无损卸载脚本（兼容 Bash 3.2+）
set -euo pipefail

if [ -n "${BASH_SOURCE[0]:-}" ] && [ -f "${BASH_SOURCE[0]}" ]; then
  SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
else
  SCRIPT_DIR="$(pwd)"
fi

RUNTIME_DIR="${AGY_PET_RUNTIME_DIR:-$HOME/.gemini/antigravity-gemini-pet}"
PURGE="0"
NO_SHORTCUTS="0"

while [ $# -gt 0 ]; do
  case "$1" in
    --runtime) RUNTIME_DIR="${2:-}"; shift 2 ;;
    --runtime=*) RUNTIME_DIR="${1#*=}"; shift ;;
    --purge) PURGE="1"; shift ;;
    --no-shortcuts) NO_SHORTCUTS="1"; shift ;;
    -h|--help)
      echo "用法: ./uninstall.sh [--runtime <dir>] [--purge] [--no-shortcuts]"
      exit 0 ;;
    *)
      echo "未知参数: $1" >&2
      exit 1 ;;
  esac
done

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
  echo "❌ 未找到 Node.js，无法执行卸载脚本。" >&2
  exit 1
fi

UNINSTALL_CJS="$RUNTIME_DIR/tools/uninstall-pet.cjs"
if [ ! -f "$UNINSTALL_CJS" ]; then
  UNINSTALL_CJS="$SCRIPT_DIR/tools/uninstall-pet.cjs"
fi

NODE_ARGS=("$UNINSTALL_CJS" "--runtime=$RUNTIME_DIR")
if [ "$PURGE" = "1" ]; then NODE_ARGS+=("--purge"); fi
if [ "$NO_SHORTCUTS" = "1" ]; then NODE_ARGS+=("--no-shortcuts"); fi

"$NODE_BIN" "${NODE_ARGS[@]}"

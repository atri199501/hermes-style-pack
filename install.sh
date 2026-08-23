#!/usr/bin/env bash
# ============================================================
#  Hermes 风格包 · 一键安装脚本（bash / git-bash 可用）
#  用法:  bash install.sh [HERMES_HOME]
#  不带参数时自动检测: %LOCALAPPDATA%\hermes 或 ~/.hermes
# ============================================================
set -euo pipefail

SRC="$(cd "$(dirname "$0")" && pwd)"

HERMES_HOME="${1:-${HERMES_HOME:-}}"
if [ -z "$HERMES_HOME" ]; then
  if [ -n "${LOCALAPPDATA:-}" ]; then
    HERMES_HOME="$LOCALAPPDATA/hermes"
  else
    HERMES_HOME="$HOME/.hermes"
  fi
fi

PLUGIN_DIR="$HERMES_HOME/desktop-plugins"
mkdir -p "$PLUGIN_DIR/chat-bubbles" "$PLUGIN_DIR/image-panel"

# 1) 气泡布局插件
cp "$SRC/desktop-plugins/chat-bubbles/plugin.js" \
   "$PLUGIN_DIR/chat-bubbles/plugin.js"

# 2) 右侧背景图
cp "$SRC/desktop-plugins/image-panel/panel.png" \
   "$PLUGIN_DIR/image-panel/panel.png"

# 3) 背景插件：把 __PANEL_PATH__ 渲染成双重转义的真实路径（JS 源码中每个 \ 写成 \\）
PANEL_PATH="$HERMES_HOME\\desktop-plugins\\image-panel\\panel.png"
# sed 替换会再次解释反斜杠（\\ -> \），所以第一遍用 4:1 放大，最终净效果为 1 变 2
ESCAPED="$(printf '%s' "$PANEL_PATH" | sed 's/\\/\\\\\\\\/g')"
sed "s|__PANEL_PATH__|$ESCAPED|g" \
  "$SRC/desktop-plugins/image-panel/plugin.template.js" \
  > "$PLUGIN_DIR/image-panel/plugin.js"

echo "✅ 已安装到: $PLUGIN_DIR"
echo "👉 生效方式: 按 Ctrl+K → 输入 Reload desktop plugins 回车"
echo "   （或直接重启 Hermes，插件随启动自动加载）"
echo "👉 卸载: 设置 → Plugins 关闭，或删除对应插件文件夹"
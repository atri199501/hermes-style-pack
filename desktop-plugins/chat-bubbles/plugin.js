/**
 * Chat Bubbles — 对话气泡布局
 *
 * 效果：
 *   - 助手（Hermes）的回复 → 左侧气泡框（限制宽度、圆角、细边框、淡背景）
 *   - 用户（你）的消息   → 右侧气泡框（原本全宽，改为贴合内容右对齐）
 *
 * 安装位置：<hermes home>/desktop-plugins/chat-bubbles/plugin.js
 * 卸载：在 设置 → Plugins 关闭，或删除整个 chat-bubbles 文件夹。
 *
 * 只用主题变量（--ui-* / --dt-*），跟随当前皮肤与明暗模式，无硬编码颜色。
 */
const ID = 'chat-bubbles'

const CSS = /* css */ `
/* ── 助手回复：左侧气泡 ───────────────────────────── */
[data-slot="aui_assistant-message-root"] {
  width: fit-content !important;
  max-width: min(90%, 72rem) !important;
}
[data-slot="aui_assistant-message-content"] {
  border-radius: 0.75rem !important;
  border: 1px solid var(--ui-stroke-tertiary) !important;
  background: color-mix(in srgb, var(--ui-text-primary) 5%, transparent) !important;
  padding: 0.5rem 0.75rem !important;
}
/* ── 用户消息：右侧气泡（贴合内容宽，靠右对齐）──────────── */
[data-slot="aui_user-message-root"] {
  align-self: flex-end !important;
}
.composer-human-message {
  width: fit-content !important;
  margin-left: auto !important; /* 在全宽容器内把气泡推到右侧 */
  max-width: min(86%, 44rem) !important;
}
`

function ensureStyle() {
  let el = document.getElementById('chat-bubbles-css')
  if (!el) {
    el = document.createElement('style')
    el.id = 'chat-bubbles-css'
    document.head.appendChild(el)
  }
  el.textContent = CSS
}

export default {
  id: ID, // 必须与文件夹名一致
  name: 'Chat Bubbles',
  register() {
    ensureStyle()
  }
}
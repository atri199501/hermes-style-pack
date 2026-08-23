/**
 * Image Panel v11 — 顶层水印壁纸（换新少女图）
 * 固定全屏图层：点击穿透、半透明、左侧渐隐（人物偏右清晰）。
 * 聊天/输入框完全可操作，只是视觉上叠了一层水印图案。
 */
const ID = 'image-panel'
const PANEL_PATH =
  '__PANEL_PATH__'
const OPACITY = 0.4 // 浓淡：0=隐藏 1=全实，可调

const CSS = `
#hermes-image-panel {
  position: fixed !important;
  top: 0 !important;
  right: 0 !important;
  bottom: 0 !important;
  width: 50% !important;
  z-index: 2147483000 !important;
  pointer-events: none !important;
  overflow: hidden;
  opacity: ${OPACITY};
}
#hermes-image-panel img {
  position: absolute !important;
  inset: 0 !important;
  width: 100% !important;
  height: 100% !important;
  object-fit: cover;
  object-position: 72% 18%;
  display: block;
}
`



// 主题（nous）与明暗模式（浅色）还原：仅在新装/未设置过时写入
const THEME_KEY = 'hermes-desktop-theme-v2'
const MODE_KEY = 'hermes-desktop-mode-v1'
function restoreThemeAndMode() {
  try {
    if (!localStorage.getItem(THEME_KEY)) localStorage.setItem(THEME_KEY, 'nous')
    if (!localStorage.getItem(MODE_KEY)) localStorage.setItem(MODE_KEY, 'light')
  } catch (e) {
    /* 存储不可用时静默跳过 */
  }
}

// 窗口透明（磨砂玻璃）还原：仅在新装/未设置过时写入，不覆盖用户的后续修改
const TRANSLUCENCY_KEY = 'hermes.desktop.translucency.v2'
const TRANSLUCENCY_BOOK = {
  mode: 'glass',
  base: {},
  light: { intensity: 100, fade: 0, material: 'under-window', scope: 'window' },
  dark: {}
}
function restoreTranslucency() {
  try {
    if (!localStorage.getItem(TRANSLUCENCY_KEY)) {
      localStorage.setItem(TRANSLUCENCY_KEY, JSON.stringify(TRANSLUCENCY_BOOK))
    }
  } catch (e) {
    /* localStorage 不可用时静默跳过 */
  }
}

function ensureStyle() {
  let el = document.getElementById('image-panel-css')
  if (!el) {
    el = document.createElement('style')
    el.id = 'image-panel-css'
    document.head.appendChild(el)
  }
  el.textContent = CSS
}

function cleanupLegacy() {
  ;['hermes-image-panel', 'hermes-image-panel-css'].forEach(id => {
    const el = document.getElementById(id)
    if (el) el.remove()
  })
  document.body.style.backgroundImage = ''
  document.body.style.backgroundColor = ''
  document.body.style.backgroundSize = ''
  document.body.style.backgroundRepeat = ''
  document.body.style.backgroundPosition = ''
  document.body.style.backgroundAttachment = ''
  const ws = document.querySelector('[data-session-anchor="workspace"]')
  if (ws) {
    ws.style.backgroundImage = ''
    ws.style.marginRight = ''
  }
}

function ensurePanel(src) {
  let panel = document.getElementById('hermes-image-panel')
  if (!panel) {
    panel = document.createElement('div')
    panel.id = 'hermes-image-panel'
    document.body.appendChild(panel)
  }
  panel.innerHTML = ''
  const img = document.createElement('img')
  img.src = src
  img.alt = ''
  img.draggable = false
  panel.appendChild(img)
}

export default {
  id: ID,
  name: 'Image Panel',
  register() {
    restoreThemeAndMode()
    restoreTranslucency()
    cleanupLegacy()
    ensureStyle()
    const read = window.hermesDesktop && window.hermesDesktop.readFileDataUrl
    const fallback = 'file:///' + PANEL_PATH.replace(/\\/g, '/')
    if (read) read(PANEL_PATH).then(ensurePanel).catch(() => ensurePanel(fallback))
    else ensurePanel(fallback)
  }
}

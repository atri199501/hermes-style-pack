# 🐾 Hermes 风格包（Hermes Style Pack）

把 [Hermes 桌面端](https://hermes-agent.nousresearch.com/docs) 调成「**右侧透明少女背景 + 气泡式聊天布局**」的完整配置包。

![实际效果](docs/screenshot.png)

*左侧灰色气泡为助手回复,右侧蓝色气泡为你的消息:*

![气泡布局示意](docs/preview.png)

*默认背景素材(可替换):*

![背景素材示例](docs/art.png)

## ✨ 特性

- 🫧 **气泡聊天布局**：助手回复靠左气泡、你的消息靠右气泡，贴合内容宽度
- 🖼️ **右侧透明少女背景**：半透明、点击穿透，完全不挡操作，左侧渐隐不干扰阅读
- 🧊 **磨砂玻璃窗口**：首次安装自动写入「玻璃 / 100% 强度 / 深邃磨砂 / 整个窗口」（只在你没设置过时写入，不覆盖后续修改）
- 🌗 **主题还原**：自动确保桌面主题为 `nous`、浅色模式
- 🔁 **更新友好**：Hermes 自动更新后样式异常时，重载插件即可恢复

## 📦 包含内容

```
hermes-style-pack/
├── install.sh          # 一键安装脚本（bash / git-bash）
├── install.bat         # 一键安装脚本（Windows cmd，需要 python）
├── README.md           # 本说明
├── LICENSE             # MIT 许可证
└── desktop-plugins/
    ├── chat-bubbles/plugin.js      # 气泡布局：助手左侧气泡、你的消息右侧气泡
    └── image-panel/
        ├── panel.png               # 右侧 50% 背景少女图（透明底 PNG）
        └── plugin.template.js      # 背景插件模板（安装时自动填入图片路径）
```

## 🚀 安装

### 方式一：Hermes 助手代劳（推荐）

把整个包（或本仓库地址）发给 Hermes 助手，让它自动安装即可。

### 方式二：手动安装

1. 下载本仓库到本地（`git clone` 或下载 ZIP 解压）
2. 自动检测主目录并一键安装：

   - **git-bash / Linux / macOS**：`bash install.sh`
   - **Windows cmd**：双击 `install.bat`
   - 自定义主目录：`bash install.sh /path/to/hermes_home` 或先设置环境变量 `HERMES_HOME`

   主目录默认 `%LOCALAPPDATA%\hermes`（Windows）/ `~/.hermes`（其他系统）。

3. 生效：按 **Ctrl+K** → 输入 **Reload desktop plugins** 回车；或直接重启 Hermes

### 安装后必读

- **磨砂玻璃**：玻璃配置在**应用下次启动**时生效——重载插件后没有玻璃效果的话，重启一次 Hermes 即可
- **主题**：仅在你未设置过时写入 `nous` + 浅色（防止未来默认值变动）

## 🎛️ 微调

`desktop-plugins/image-panel/plugin.template.js` 顶部：

| 参数 | 默认 | 说明 |
|---|---|---|
| `OPACITY` | `0.4` | 背景浓淡（0 = 隐藏，1 = 全实） |
| `object-position` | `72% 18%` | 人物在右侧面板内的位置 |
| `width: 50%` | `50%` | 背景占据的宽度比例 |

`desktop-plugins/chat-bubbles/plugin.js`：

| 参数 | 默认 | 说明 |
|---|---|---|
| `max-width: min(90%, 72rem)` | `90%` | 助手气泡最大宽度 |

**换图**：用新图覆盖 `desktop-plugins/image-panel/panel.png`（透明底 PNG 效果最佳），然后 Reload desktop plugins。安装时脚本会把新图的绝对路径自动写进插件。

## 🧹 卸载

- 设置 → Plugins 里关闭对应插件；或
- 删除安装目录下的 `desktop-plugins/chat-bubbles/` 与 `desktop-plugins/image-panel/` 文件夹，重载/重启后恢复默认界面

## ❓ 常见问题

**Q: 安装 / 重载后没有效果？**
先确认 Hermes 是桌面端（不是 CLI），再按 Ctrl+K → Reload desktop plugins；仍无效就重启 Hermes 一次。

**Q: Hermes 更新后样式丢了？**
先 Reload desktop plugins；仍异常则重新运行一次安装脚本（脚本会重新写入全部配置）。

**Q: 玻璃效果没出现？**
玻璃配置在应用下次启动时生效，重启一次即可。如果重启后仍没有，检查「设置 → 外观」里玻璃相关选项是否被手动改过（手动修改过就不会被覆盖，这是设计如此）。

**Q: 插件对其他 profile 生效吗？**
不生效。插件只安装到当时所在的 profile（默认 profile）；新建 profile 需要重装一次。

## ⚠️ 说明

- 插件只使用 Hermes 主题变量（`--ui-*` / `--dt-*`）与官方支持的 localStorage 键，无硬编码颜色，跟随当前皮肤与明暗模式
- 背景采用顶层固定图层 + 点击穿透方案，不会遮挡任何聊天或输入操作
- `panel.png` 为 AI 生成图像（OpenAI gpt-image），仅作默认示例，可自由替换
- 本项目与 Hermes 官方无关，是社区风格包，按 MIT 许可证分发

## 📄 许可证

[MIT](LICENSE) © 2026 atri199501
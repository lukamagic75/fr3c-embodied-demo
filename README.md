# FR3C 具身操作双路线实测展台

静态双语（中文 / English）科研展示站，集中呈现同一套 6 轴 FR3C 机械臂、腕部 RGB-D 相机与三指灵巧手上的两条具身操作技术路线：

- **Fast-RUA 路线**：真实 FR3C 四段零干预全通装配（P1 至 P4，35 次 MoveJ / 2 次 MoveL 零报错，P3 停稳误差 `0.0535 mm`），以及裁剪 6 处冗余 MoveJ、固定等待压缩 `10.6 s` 的离线候选版 Fast-RUA Lite。
- **单腕 π0.5 真 VJP RTC 路线**：纯仿真权重以 `0` 条真机训练样本完成 `308` 拍真机控制（最小 Z 轴对准差 `+0.067 mm`）；静态 CUDA Graph 捕获 5 步真 VJP 将推理 P95 压至 `164.60 ms`（较 Eager 提速 `3.5x`），3-seed MuJoCo 闭环将最大跟踪差降低 `59.8%`；Phase 2 已离线合入 `125 Hz` PCHIP 子插值（`196/196` 单测通过）。

纯原生 HTML / CSS / ES Module 实现，零构建工具、零第三方前端框架依赖，支持本地即时预览与 GitHub Pages 直接发布。

## 快速开始（5 步内本地预览与上线 GitHub Pages）

1. **进入项目根目录**：
   ```bash
   cd fr3c-embodied-demo
   ```
2. **启动本地静态服务器**（浏览器加载 ES Module 需通过 HTTP，不能直接双击 `file://` 打开）：
   ```bash
   python3 -m http.server 8000
   ```
3. **打开浏览器预览**：访问 `http://localhost:8000`（可使用 `?lang=en` 或 `?lang=zh` 指定默认语言）。
4. **投放实拍视频（可选）**：将 6 个标准命名的 `.mp4` 文件放入 `assets/videos/`，刷新页面即自动启用播放。
5. **发布到 GitHub Pages**：
   - 将本目录推送至 GitHub 仓库的 `main` 分支根目录；
   - 在仓库 **Settings → Pages → Build and deployment** 中选择 **Deploy from a branch**，分支选 `main`、目录选 `/ (root)` 并保存，约 1 分钟即可生成公开链接。

## 视频替换说明

页面自动检测 `assets/videos/` 下是否存在对应 `.mp4` 文件：

- **已放入视频**：Hero 2x2 展台自动静音循环预览，演示画廊与 Lightbox 播放器直接播放视频，支持 `1x / 2x / 4x` 倍速与章节跳转，录像归档表状态自动切换为“视频已就位”。
- **尚未放入视频**：自动展示 `assets/images/` 下的 16:9 定制封面图、准确的目标文件路径与章节大纲，无 404 报错弹窗。

完整 6 槽位精确文件名与 `ffmpeg` 转码命令见 [assets/videos/README.md](assets/videos/README.md)。

## 目录结构

```text
fr3c-embodied-demo/
├── index.html
├── README.md
├── styles/
│   └── site.css
├── js/
│   ├── app.js          # 交互渲染、双语切换、SVG 架构联动与 Lightbox 播放器
│   ├── data.js         # 全部双语实测指标、演示卡片、技术路线与对比表格数据
│   └── i18n.js         # 中英文界面文案
└── assets/
    ├── images/         # 4 张 16:9 定制封面图
    └── videos/         # 6 个标准 MP4 视频投放槽位与命名清单
```

## 常见问题

**Q：直接双击 `index.html` 打开页面空白或数据未渲染？**
A：浏览器安全策略禁止在 `file://` 协议下加载 ES Module（`js/app.js` 导入 `i18n.js` / `data.js`）。请按上方第 2 步使用 `python3 -m http.server 8000` 或部署到 GitHub Pages 后访问。

**Q：放入 `.mp4` 后浏览器有声音无画面，或拖拽章节卡顿？**
A：常见原因是视频使用了 HEVC/H.265 编码或未写入 `faststart` 索引。使用 [assets/videos/README.md](assets/videos/README.md) 中的 `ffmpeg` 命令转为 `H.264 (yuv420p)` 并加上 `-movflags +faststart` 即可。

**Q：仓库推送时提示单个视频超过 100 MB？**
A：GitHub 普通仓库单文件上限为 100 MB。建议先用 `ffmpeg` 将演示录像压至 720p (`-crf 23`)，单段 1-5 分钟录像通常在 10-40 MB 之间，加载速度也更快。

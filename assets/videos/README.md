# 视频一键投放命名清单

将实拍或仿真导出的 `.mp4` 视频按以下**精确文件名**放入本目录（`assets/videos/`），刷新网页即可自动从封面占位切换为可直接播放的视频（含 Hero 2x2 展台、演示画廊、录像归档状态列与 Lightbox 倍速/章节播放器），无需修改任何代码。

## 6 个标准视频槽位

| 精确文件名 | 对应页面槽位 | 推荐内容 | 验证口径 |
| --- | --- | --- | --- |
| `rua_p1_p4_real.mp4` | Hero 左上 + Fast-RUA 主卡片 + 归档 #1 | 04:31.87 · 30 fps · P1–P4 现场录像，原速静音 | 实拍，另附的 5 分 18 秒封箱数据来自其他批次 |
| `rua_lite_p1_p4.mp4` | Hero 右上 + Lite 卡片 + 归档 #2 | 01:45.73 · 30 fps · 29 MoveJ + 2 MoveL | MuJoCo 运动学回放，工件随动与时间为示意 |
| `pi05_p1_rtc_real.mp4` | Hero 左下 + π0.5 真机卡片 + 归档 #3 | 单腕 π0.5 真机 308 拍 | 缺对应实拍，保留封面 |
| `pi05_p1_mujoco_rtc.mp4` | Hero 右下 + MuJoCo 卡片 + 归档 #4 | 03:40.32 · 25 fps · 单腕 π0.5 真 VJP RTC，H=38、β=10.0、d=6 | MuJoCo 闭环记录重渲染，seeds 42–44 |
| `pi05_p1_wrist_pip.mp4` | 归档 #5 | 03:40.32 · 25 fps · 腕部主画面、第三视角与 192×144 原始视图 | 仿真，与 #4 同步 |
| `pi05_step3_air_follow.mp4` | 归档 #6 | 单腕 π0.5 高空预检 24 拍 | 缺对应实拍，保留封面 |

更换素材后，请按成片核对 `js/data.js` 的时长、章节、封面与来源。播放器在演示卡片和归档中共用章节。#4 和 #5 保留每个试次全部 1,836 拍。

## 推荐转码参数（兼容所有浏览器与 GitHub Pages）

- 容器与编码：`MP4` + `H.264 (avc1)` + `yuv420p`
- 画面比例：`16:9`（建议 `1920x1080` 或 `1280x720`，25-30 fps）
- 网页秒开优化：务必加上 `-movflags +faststart`，保证拖拽章节时间戳无需等待整文件下载
- 体积建议：单文件控制在 `25-50 MB` 以内（GitHub 单文件硬上限 100 MB）

一键转码示例命令：

```bash
ffmpeg -i raw_clip.mp4 \
  -c:v libx264 -preset medium -crf 23 -pix_fmt yuv420p \
  -vf "scale=1280:-2" -movflags +faststart -an \
  assets/videos/rua_p1_p4_real.mp4
```

> 如需保留现场环境音，去掉 `-an` 并添加 `-c:a aac -b:a 128k`。

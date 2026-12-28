const RUA_CHAPTERS = [
  { time: "00:00", sec: 0, label: { zh: "P1 AGV 取机", en: "P1 Pick from AGV" } },
  { time: "00:59.8", sec: 59.8, label: { zh: "P2 转运托盘", en: "P2 Transfer tray" } },
  { time: "02:37.8", sec: 157.8, label: { zh: "P3 装配位取放", en: "P3 Assembly seating" } },
  { time: "03:44.8", sec: 224.8, label: { zh: "P4 放至传送带", en: "P4 Place on conveyor" } }
];

const LITE_CHAPTERS = [
  { time: "00:00", sec: 0.0, label: { zh: "P1 取机至雕刻位", en: "P1 AGV to engraver" } },
  { time: "00:30.4", sec: 30.37, label: { zh: "P2 托盘转运", en: "P2 Tray transfer" } },
  { time: "01:04.8", sec: 64.77, label: { zh: "P3 竖直放置", en: "P3 Vertical seating" } },
  { time: "01:25.3", sec: 85.3, label: { zh: "P4 落盘撤离", en: "P4 Final drop" } }
];

const RTC_CHAPTERS = [
  { time: "00:00", sec: 0.0, label: { zh: "试次 1 · 起步", en: "Trial 1 · Start" } },
  { time: "00:07", sec: 7.0, label: { zh: "试次 1 · 抓取", en: "Trial 1 · Grasp" } },
  { time: "00:30", sec: 30.0, label: { zh: "试次 1 · 放置", en: "Trial 1 · Release" } },
  { time: "01:13.4", sec: 73.44, label: { zh: "试次 2 · 起步", en: "Trial 2 · Start" } },
  { time: "02:26.9", sec: 146.88, label: { zh: "试次 3 · 起步", en: "Trial 3 · Start" } }
];

export const SITE_DATA = {
  demos: [
    {
      id: "rua-full",
      accent: "teal",
      modelLabel: { zh: "Fast-RUA · 真机实拍", en: "Fast-RUA · Real Robot" },
      title: { zh: "四段连续装配实机演示", en: "Four-Stage Real-Robot Assembly" },
      summary: {
        zh: "FR3C 真机连续完成无人机抓取、托盘转运、装配位放置与最终回盘。",
        en: "Real FR3C completes P1 to P4 drone pick, tray transfer, and final assembly."
      },
      poster: "assets/images/rua-field.jpg",
      video: "assets/videos/rua_p1_p4_real.mp4",
      duration: "04:32",
      chapters: RUA_CHAPTERS
    },
    {
      id: "rua-lite",
      accent: "teal",
      modelLabel: { zh: "Fast-RUA · 精简路径仿真", en: "Fast-RUA · Sim Replay" },
      title: { zh: "精简轨迹四段运动学回放", en: "Pruned Four-Stage Trajectory Replay" },
      summary: {
        zh: "去除冗余中转停靠后的精简四段路径，在 MuJoCo 中回放完整 P1 至 P4 轨迹。",
        en: "Pruned P1 to P4 trajectory replay in MuJoCo with redundant stops removed."
      },
      poster: "assets/images/rua-kinematic.jpg",
      video: "assets/videos/rua_lite_p1_p4.mp4",
      duration: "01:46",
      chapters: LITE_CHAPTERS
    },
    {
      id: "pi05-sim",
      hidden: true,
      accent: "cobalt",
      modelLabel: { zh: "π0.5 + RTC · 仿真外部视角", en: "π0.5 + RTC · Sim View" },
      title: { zh: "单腕 π0.5 加 RTC 闭环搬运", en: "Single-Wrist π0.5 with RTC" },
      summary: {
        zh: "仅用单腕部视觉输入并加入 RTC 实时控制，在 MuJoCo 中连续完成三组无人机抓放。",
        en: "Single-wrist π0.5 with RTC completing three consecutive drone pick-and-place trials."
      },
      poster: "assets/images/pi05-rtc.jpg",
      video: "assets/videos/pi05_p1_mujoco_rtc.mp4",
      duration: "03:40",
      chapters: RTC_CHAPTERS
    },
    {
      id: "pi05-wrist",
      hidden: true,
      accent: "cobalt",
      modelLabel: { zh: "π0.5 + RTC · 仿真腕部视角", en: "π0.5 + RTC · Wrist Sim" },
      title: { zh: "同步腕部相机与原始观测视角", en: "Wrist Camera & Policy Input View" },
      summary: {
        zh: "与外部视角一一对应的腕部第一视角画面，右下角同步展示策略实际看到的原始 RGB。",
        en: "Synchronized first-person wrist view paired with the raw RGB policy input inset."
      },
      poster: "assets/images/pi05-wrist.jpg",
      video: "assets/videos/pi05_p1_wrist_pip.mp4",
      duration: "03:40",
      chapters: RTC_CHAPTERS
    }
  ],

  comparison: {
    headers: [
      { zh: "对比维度", en: "Dimension" },
      { zh: "Fast-RUA（视觉几何路线）", en: "Fast-RUA (Visual Geometry)" },
      { zh: "π0.5 + RTC（端到端策略路线）", en: "π0.5 + RTC (End-to-End VLA)" },
      { zh: "详情", en: "Details" }
    ],
    rows: [
      {
        id: "paradigm",
        topic: { zh: "核心模型与控制方式", en: "Model & Control Paradigm" },
        rua: { zh: "视觉定位分割 + 显式逆解轨迹规划", en: "Visual grounding + explicit IK trajectory" },
        pi05: { zh: "单腕 π0.5 策略 + RTC 实时流式控制", en: "Single-wrist π0.5 policy + RTC streaming" },
        detail: {
          overview: {
            zh: "两条路线共享完全相同的 FR3C 六轴机械臂、三指灵巧手与单腕部 D435i 相机，分别验证工业确定性装配与端到端视觉语言动作策略的落地能力。",
            en: "Both tracks run on the exact same 6-DOF FR3C arm, 3-finger hand, and single wrist D435i camera, contrasting deterministic assembly against end-to-end VLA execution."
          },
          ruaPoints: {
            zh: [
              "每段在观察位采集实时 RGB-D，结合点选定位、实例分割与竖直高度切片解算目标中心。",
              "结合手眼标定与工具偏置求解抓取关节角，关键装配位采用 35 mm 竖直直线 MoveL 进出。"
            ],
            en: [
              "Captures fresh wrist RGB-D at each observation pose, combining grounding, segmentation, and vertical height slicing.",
              "Solves grasp joints via hand-eye calibration and uses 35 mm vertical MoveL entry/exit at tight fixtures."
            ]
          },
          pi05Points: {
            zh: [
              "策略仅接收单腕部 RGB 图像与实时关节/灵巧手反馈，直接输出 25 Hz 连续动作块。",
              "通过 RTC（Real-Time Chunking）在异步推理期间保持轨迹连续，避免块切换跳变与停顿。"
            ],
            en: [
              "Takes only wrist RGB frames plus arm and hand proprioception to predict 25 Hz continuous action chunks.",
              "Applies RTC (Real-Time Chunking) across asynchronous inference cycles to avoid pauses and chunk-boundary jumps."
            ]
          }
        }
      },
      {
        id: "task-scope",
        topic: { zh: "任务范围与完成度", en: "Task Scope & Results" },
        rua: { zh: "真机四段全通（P1 至 P4 连续搬运）", en: "Real 4/4 stages (P1 to P4 full cycle)" },
        pi05: { zh: "仿真 3/3 闭环通过，真机打通核心抓起与 RTC", en: "Sim 3/3 closed-loop pass, real RTC & lift" },
        detail: {
          overview: {
            zh: "任务覆盖 AGV 抓取无人机到雕刻位（P1）、AGV 托盘送至传送带（P2）、雕刻位取机装配（P3）、装配位取机回放托盘（P4）。",
            en: "The full task covers AGV drone to engraver (P1), tray to conveyor (P2), engraver to assembly fixture (P3), and final drone placement onto tray (P4)."
          },
          ruaPoints: {
            zh: [
              "真机完整跑通 P1 至 P4 四段搬运，现场补齐了 P2 双翼完整掩码过滤与 P3 居中落点标定。",
              "四段转运期间灵巧手 F1/F3 持续稳定持流，全程零控制器报错。"
            ],
            en: [
              "Completed all four stages on real hardware, including dual-wing tray mask filtering on P2 and centered seating on P3.",
              "Maintained consistent F1/F3 grasp holding current across all four transfers with zero controller faults."
            ]
          },
          pi05Points: {
            zh: [
              "单腕纯仿真模型在 MuJoCo 中连续 3 组随机种子均完成 P1 物理抓放，机器人与环境零穿透。",
              "零样本迁移至真机跑通 50 Hz 伺服与 100% RTC 实时推理，结合指尖竖升护盾实现真机笔直抓起无人机。"
            ],
            en: [
              "Single-wrist simulation policy passed 3/3 MuJoCo P1 pick-and-place seeds with 0.00 mm robot-environment penetration.",
              "Zero-shot transfer achieved 50 Hz real-robot servoing with 100% live RTC inference and vertical fingertip lift-off."
            ]
          }
        }
      },
      {
        id: "realtime",
        topic: { zh: "实时性与控制平滑度", en: "Real-Time Latency & Smoothness" },
        rua: { zh: "精简路径减少 6 段 MoveJ，固定等待 -10.6 s", en: "Pruned path cuts 6 MoveJ & 10.6 s dwell" },
        pi05: { zh: "RTC 推理 P95 164.6 ms，最大跟踪差降 59.8%", en: "RTC P95 164.6 ms, max tracking err -59.8%" },
        detail: {
          overview: {
            zh: "两条路线分别针对长程节拍耗时与高频端到端控制抖动做了系统级优化。",
            en: "Each track targets its primary bottleneck: waypoint dwell overhead for Fast-RUA and inference latency plus jitter for π0.5."
          },
          ruaPoints: {
            zh: [
              "精简路线（Fast-RUA Lite）合并冗余回撤停靠点，MoveJ 由 35 段减至 29 段，保留 P3 竖直 35 mm MoveL。",
              "非关键空中过渡停稳由 0.5 s 缩至 0.1 s，经 12,003 个正向运动学采样点验证零越限。"
            ],
            en: [
              "Fast-RUA Lite removes redundant retreat stops (35 to 29 MoveJ moves) while keeping the 35 mm vertical MoveL at P3.",
              "Shortens non-critical aerial dwell from 0.5 s to 0.1 s with zero violations across 12,003 offline FK samples."
            ]
          },
          pi05Points: {
            zh: [
              "将 5 步去噪与 RTC 引导捕获进静态图加速，单卡 RTX 3090 推理 P95 由 573 ms 降至 164.6 ms（提速 3.5×）。",
              "闭环最大跟踪误差较旧版降低 59.8%（5.73° 降至 2.31°），叠加高频子步插值与平滑后实机加速度 RMS 降低 73.8%。"
            ],
            en: [
              "Static graph capture accelerates 5-step RTC inference on RTX 3090 from 573 ms to 164.6 ms P95 (3.5× speedup).",
              "Cuts closed-loop max tracking error by 59.8% (5.73° to 2.31°), while high-rate sub-interpolation and smoothing cut real acceleration RMS by 73.8%."
            ]
          }
        }
      },
      {
        id: "perception",
        topic: { zh: "视觉感知与鲁棒性", en: "Perception & Robustness" },
        rua: { zh: "实时 RGB-D 顶面切片 + 完整双翼筛选", en: "Live RGB-D height slice + tray filtering" },
        pi05: { zh: "60 fps 单腕 RGB 同步流，单帧处理 1.56 ms", en: "60 fps wrist RGB stream, 1.56 ms latency" },
        detail: {
          overview: {
            zh: "无第三方全景相机，两条路线全部仅依赖固定在机械臂腕部的单颗 Intel RealSense D435i。",
            en: "Both systems rely solely on a single wrist-mounted Intel RealSense D435i without an external overhead camera."
          },
          ruaPoints: {
            zh: [
              "将深度按腕部外参换算至世界竖直高度再做顶面切片，斜视场景 X 轴复算残差由 5.76 mm 降至 1.22 mm。",
              "针对托盘缺翼误分割新增几何面积与外接框过滤，稳定命中完整托盘轮廓。"
            ],
            en: [
              "Projects depth into world vertical height before slicing, cutting oblique X residual from 5.76 mm to 1.22 mm.",
              "Adds area and bounding-box filtering for trays to reject partial-wing masks and lock onto the full tray."
            ]
          },
          pi05Points: {
            zh: [
              "升级 60 fps 腕图流并严格校验臂、手、图三路时间戳，长程运行实现零同步拒绝。",
              "采用多线程分块缩放与后台异步落盘，将单帧处理发布中位耗时由 5.68 ms 压至 1.56 ms，同时无损留存真机训练数据。"
            ],
            en: [
              "Upgraded to a 60 fps wrist stream with strict arm-hand-image timestamp sync and zero sync rejections across continuous runs.",
              "Tiled multi-threaded resizing and async disk archiving cut median frame publish latency from 5.68 ms to 1.56 ms while saving lossless real-robot episodes."
            ]
          }
        }
      },
      {
        id: "hardware-safety",
        topic: { zh: "统一硬件与安全机制", en: "Hardware & Safety Guardrails" },
        rua: { zh: "双帧到位核验 · 逆正解预检 · 异常不松手", en: "Dual-frame settle · IK preflight · Hold on fault" },
        pi05: { zh: "关节/步差硬限幅 · 独立双停 · 软底保护", en: "Step/joint clamps · Dual-stop · Soft Z floor" },
        detail: {
          overview: {
            zh: "真机部署建立在统一的软硬件安全护栏之上，确保策略探索或视觉异常时均不会损坏工件与工装。",
            en: "Real-robot execution enforces shared hardware and software guardrails so policy anomalies or perception glitches never risk hardware damage."
          },
          ruaPoints: {
            zh: [
              "统一平台为 6 轴 FR3C 机械臂、DexHand021 S 三指灵巧手与单腕 D435i 相机。",
              "每步移动前做离线正逆解与限位预检，异常停机时保持夹持绝不自动松爪。"
            ],
            en: [
              "Unified workcell: 6-DOF FR3C manipulator, DexHand021 S 3-finger hand, and wrist-mounted D435i camera.",
              "Runs IK/FK and joint-limit preflight checks before motion and never auto-releases the gripper on fault."
            ]
          },
          pi05Points: {
            zh: [
              "实时伺服桥接层强制校验单步角增量、跟踪误差、三路时差与空间边界，超限即时双停 HOLD。",
              "针对工位边缘可达性与落位保护，集成指尖 45 mm 纯竖直离托与雕刻位软地板，全部通过 278 项离线隔离单测。"
            ],
            en: [
              "Live servo bridge enforces per-step delta, tracking error, sensor freshness, and workspace bounds with immediate dual-stop HOLD.",
              "Integrates a 45 mm vertical fingertip lift-off shield and station soft Z floor, backed by 278 isolated offline tests."
            ]
          }
        }
      }
    ]
  }
};

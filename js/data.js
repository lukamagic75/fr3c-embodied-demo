// Chapter positions use the encoded frame clock. Both views share the same RTC ticks.
const RUA_CHAPTERS = [
  { time: "00:00", sec: 0, label: { zh: "P1 从 AGV 取机", en: "P1 Pick from AGV" } },
  { time: "00:59.8", sec: 59.8, label: { zh: "P2 转运托盘", en: "P2 Transfer tray" } },
  { time: "02:37.8", sec: 157.8, label: { zh: "P3 取机并装配", en: "P3 Pick and seat" } },
  { time: "03:44.8", sec: 224.8, label: { zh: "P4 放至传送带", en: "P4 Place on conveyor" } }
];

const LITE_CHAPTERS = [
  { time: "00:00", sec: 0.0, label: { zh: "P1 取机至雕刻位", en: "P1 AGV to engraver" } },
  { time: "00:30.37", sec: 30.366666666666667, label: { zh: "P2 托盘过桥", en: "P2 Tray transfer" } },
  { time: "01:04.77", sec: 64.76666666666667, label: { zh: "P3 竖直放置", en: "P3 Vertical placement" } },
  { time: "01:25.3", sec: 85.3, label: { zh: "P4 落盘与撤离", en: "P4 Drop and retract" } }
];

const RTC_CHAPTERS = [
  { time: "00:00", sec: 0.0, label: { zh: "42 · 起步", en: "42 · Start" } },
  { time: "00:07", sec: 7.0, label: { zh: "42 · 合指前", en: "42 · Pre-grasp" } },
  { time: "00:30", sec: 30.0, label: { zh: "42 · 释放前", en: "42 · Pre-release" } },
  { time: "01:13.44", sec: 73.44, label: { zh: "43 · 起步", en: "43 · Start" } },
  { time: "01:20.44", sec: 80.44, label: { zh: "43 · 合指前", en: "43 · Pre-grasp" } },
  { time: "01:43.44", sec: 103.44, label: { zh: "43 · 释放前", en: "43 · Pre-release" } },
  { time: "02:26.88", sec: 146.88, label: { zh: "44 · 起步", en: "44 · Start" } },
  { time: "02:33.88", sec: 153.88, label: { zh: "44 · 合指前", en: "44 · Pre-grasp" } },
  { time: "02:56.88", sec: 176.88, label: { zh: "44 · 释放前", en: "44 · Pre-release" } }
];

export const SITE_DATA = {
  metrics: [
    {
      id: "rua-stages",
      value: "4 / 4",
      label: {
        zh: "真机零干预四段全通",
        en: "Zero-intervention stages"
      },
      caption: {
        zh: "Fast-RUA 在真实 FR3C 上一次跑通 P1 至 P4 装配流程，35 次 MoveJ 与 2 次 MoveL 零报错。",
        en: "Fast-RUA completed P1 to P4 uninterrupted on real FR3C across 35 MoveJ and 2 MoveL moves with zero errors."
      }
    },
    {
      id: "pi05-z-err",
      value: "0.07 mm",
      label: {
        zh: "单腕 π0.5 零样本 Z 轴对准",
        en: "Zero-shot real Z alignment"
      },
      caption: {
        zh: "纯仿真权重以 0 条真机训练样本跑完 308 拍，监控窗内 Tool0 相对参考位最小 Z 差 +0.067 mm。",
        en: "Simulation-only single-wrist π0.5 ran 308 real-robot ticks with zero real demos, reaching +0.067 mm min Z offset."
      }
    },
    {
      id: "rtc-p95",
      value: "164.6 ms",
      label: {
        zh: "真 VJP RTC CUDA Graph P95",
        en: "True VJP RTC Graph P95"
      },
      caption: {
        zh: "较 Eager 提速 3.5x（5 步去噪 8.7x），MuJoCo 闭环相对 F2 将最大跟踪差降低 59.8%。",
        en: "3.5x faster than eager (8.7x on 5-step denoise) and cuts MuJoCo max tracking error by 59.8% vs F2."
      }
    },
    {
      id: "pchip-hz",
      value: "125 Hz",
      label: {
        zh: "PCHIP 5x8 ms 伺服子插值",
        en: "PCHIP 5x8 ms servo rate"
      },
      caption: {
        zh: "每 40 ms 策略拍拆分为 5x8 ms 子步，308 拍实机记录回放最大子步由 1.35° 降至 0.28°（离线验收）。",
        en: "Splits each 40 ms tick into 5x8 ms sub-steps, reducing 308-tick replay max step from 1.35° to 0.28° (offline verified)."
      }
    }
  ],

  demos: [
    {
      id: "rua-full",
      category: "rua",
      trackLabel: {
        zh: "Fast-RUA 路线",
        en: "Fast-RUA track"
      },
      platform: { zh: "FR3C · 现场录像", en: "FR3C · Field recording" },
      statusType: "real",
      statusLabel: { zh: "真机 · 原速", en: "Real · 1×" },
      title: { zh: "Fast-RUA 四段真机实拍", en: "Fast-RUA on the FR3C · P1–P4" },
      summary: { zh: "镜头从 AGV 取机阶段开始。机械臂把无人机放到雕刻位，再把托盘送上传送带，随后完成装配位取放，将无人机放回托盘。下方表格中的 5 分 18 秒来自另一轮封箱记录。", en: "The clip starts during the AGV pickup. The arm moves the drone to the engraving station, transfers the tray to the conveyor, then seats and retrieves the drone before placing it on the tray. The 5 min 18 s benchmark below comes from a separate run." },
      poster: "assets/images/rua-field.jpg",
      video: "assets/videos/rua_p1_p4_real.mp4",
      durationLabel: { zh: "04:31.87 · 30 fps", en: "04:31.87 · 30 fps" },
      metricsInline: [
        { zh: "P1–P4 连续实拍", en: "Continuous P1–P4 footage" },
        { zh: "原速 · 静音", en: "Real time · Muted" }
      ],
      chapters: RUA_CHAPTERS
    },
    {
      id: "rua-lite",
      category: "rua",
      trackLabel: {
        zh: "Fast-RUA 路线",
        en: "Fast-RUA track"
      },
      platform: { zh: "MuJoCo · 运动学仿真", en: "MuJoCo · Kinematics" },
      statusType: "sim",
      statusLabel: { zh: "仿真 · 轨迹回放", en: "Sim · Path replay" },
      title: { zh: "Fast-RUA Lite 四段运动学回放", en: "Fast-RUA Lite · P1–P4 kinematic replay" },
      summary: { zh: "按 Lite 离线规划器的 29 次 MoveJ 和 2 次 MoveL 顺序回放，保留 P3 的 35 mm 竖直下放与回升。画面用插值演示关节运动与工件随动，时长仅用于展示，未评估抓取接触或实机净空。", en: "The replay follows the Lite planner’s 29 MoveJ and 2 MoveL commands, including the 35 mm vertical descent and return at P3. Joint and object motion use interpolated poses. Timing is illustrative. Grasp contact and real clearance were not evaluated." },
      poster: "assets/images/rua-kinematic.jpg",
      video: "assets/videos/rua_lite_p1_p4.mp4",
      durationLabel: { zh: "01:45.73 · 30 fps", en: "01:45.73 · 30 fps" },
      metricsInline: [
        { zh: "MoveJ 35 → 29 (-6 段)", en: "MoveJ 35 → 29 (-6 moves)" },
        { zh: "固定等待 18.5 s → 7.9 s (-10.6 s)", en: "Fixed dwell 18.5 s → 7.9 s (-10.6 s)" },
        { zh: "12,003 FK 点 0 越限", en: "12,003 FK points 0 violations" }
      ],
      chapters: LITE_CHAPTERS
    },
    {
      id: "pi05-real",
      category: "pi05",
      trackLabel: {
        zh: "π0.5 真机实测",
        en: "π0.5 real-robot"
      },
      platform: {
        zh: "真实 FR3C（0 条真机训练样本）",
        en: "Real FR3C (0 real training demos)"
      },
      statusType: "real",
      statusLabel: { zh: "实测记录 · 待实拍", en: "Logged · Footage pending" },
      title: {
        zh: "零样本单腕 π0.5 真机 308 拍达到 0.07 mm 竖直对准",
        en: "Zero-shot single-wrist π0.5 reaches 0.07 mm Z alignment on real FR3C"
      },
      summary: {
        zh: "冻结的纯仿真单腕 π0.5 权重在真实 FR3C 上连续执行 308 拍 25 Hz 闭环控制，无主副错、无碰撞与急停，监控窗内 Tool0 相对 AGV 参考位最小 Z 差 +0.067 mm（同帧 XY +0.31/+0.56 mm），F2 抓取电流峰值 385 mA；第 309 拍写前超时安全双停 HOLD（无力传感器，实际载荷接触未单独标定）。Phase 2 真 RTC 与 125 Hz PCHIP 已完成 196/196 离线验收，待现场授权录制新真机视频。",
        en: "Frozen simulation-only single-wrist π0.5 executed 308 continuous 25 Hz real-robot ticks with zero faults or collisions, reaching +0.067 mm min Z offset to AGV.pos2 (same-frame XY +0.31/+0.56 mm) and 385 mA F2 grasp current before a safe pre-write timeout HOLD at tick 309 (no tactile sensor; physical load unverified). Phase 2 true RTC + 125 Hz PCHIP passed 196/196 offline tests and awaits live field recording."
      },
      poster: "assets/images/pi05-real.png",
      video: "assets/videos/pi05_p1_rtc_real.mp4",
      durationLabel: { zh: "308 拍 · 25 Hz · 暂无录像", en: "308 ticks · 25 Hz · No footage" },
      metricsInline: [
        { zh: "0 条真机训练样本", en: "0 real training demos" },
        { zh: "最小 Z 差 +0.067 mm", en: "Min Z offset +0.067 mm" },
        { zh: "308/308 零错零碰撞", en: "308/308 ticks zero faults" }
      ],
      chapters: []
    },
    {
      id: "pi05-sim",
      category: "sim",
      trackLabel: {
        zh: "MuJoCo 闭环验证",
        en: "MuJoCo closed-loop"
      },
      platform: { zh: "MuJoCo · P1 · Seeds 42–44", en: "MuJoCo · P1 · Seeds 42–44" },
      statusType: "sim",
      statusLabel: { zh: "仿真 · 闭环记录", en: "Sim · Closed loop" },
      title: { zh: "单腕 π0.5 真 VJP RTC 闭环回放", en: "Single-wrist π0.5 · True VJP RTC replay" },
      summary: { zh: "在同一机位依次回放三个单腕闭环试次，每次 1,836 拍。按原始控制量重演后，全部 5,508 拍的六轴状态与记录一致。三次均完成物理抓放，三指持续接触和相对漂移两项均未达标。录像归档第 5 项提供同步腕部画面。", en: "Three single-wrist runs share one camera angle and 1,836 ticks per seed. Replaying the logged commands reproduced all 5,508 six-joint states exactly. All three completed the physical transfer. None met the sustained three-finger contact and relative drift criteria. See archive item 5 for the synchronized wrist view." },
      poster: "assets/images/pi05-rtc.jpg",
      video: "assets/videos/pi05_p1_mujoco_rtc.mp4",
      durationLabel: { zh: "03:40.32 · 25 fps", en: "03:40.32 · 25 fps" },
      metricsInline: [
        { zh: "H=38 · β=10.0 · d=6", en: "H=38 · β=10.0 · d=6" },
        { zh: "物理通过 3/3", en: "Physical pass 3/3" },
        { zh: "完整判据 0/3", en: "All criteria 0/3" }
      ],
      chapters: RTC_CHAPTERS
    }
  ],

  tracks: {
    rua: {
      title: {
        zh: "Fast-RUA：确定性腕部 RGB-D 几何装配流水线",
        en: "Fast-RUA: deterministic wrist RGB-D assembly pipeline"
      },
      summary: {
        zh: "围绕工业现场可重复性与安全闭环设计，在真实 FR3C 上完成四段零干预封箱，并形成离线精简 6 段 MoveJ 的 Fast-RUA Lite 候选版本。",
        en: "Engineered for deterministic repeatability and fault containment, verified end-to-end across four real-robot stages with an offline-verified 6-move pruned candidate."
      },
      diagramNodes: [
        {
          id: "rua-vision",
          stepIndex: 0,
          label: { zh: "腕部 RGB-D 高度切片", en: "Wrist RGB-D height slice" },
          sub: { zh: "P20 ±15 mm 竖直点云筛选", en: "P20 ±15 mm vertical filter" },
          metric: { zh: "X 残差 1.22 mm", en: "1.22 mm X residual" }
        },
        {
          id: "rua-movel",
          stepIndex: 1,
          label: { zh: "双向 35 mm MoveL 插装", en: "35 mm vertical MoveL" },
          sub: { zh: "39/39 逆正解校验 + 偏置补偿", en: "39/39 IK/FK check + offset" },
          metric: { zh: "误差 0.0535 mm", en: "0.0535 mm Tool0 err" }
        },
        {
          id: "rua-hand",
          stepIndex: 2,
          label: { zh: "三指 Hall 与电流闭环", en: "3-finger Hall & current" },
          sub: { zh: "48 次手控 + 提起反馈复核", en: "48 cmds + lift verify" },
          metric: { zh: "4/4 零干预", en: "4/4 zero intervention" }
        },
        {
          id: "rua-lite",
          stepIndex: 3,
          label: { zh: "Fast-RUA Lite 精简", en: "Fast-RUA Lite pruning" },
          sub: { zh: "MoveJ 35→29 / 0.1s", en: "MoveJ 35 → 29 + 0.1 s dwell" },
          metric: { zh: "等待 -10.6 s (离线)", en: "-10.6 s dwell (offline)" }
        }
      ],
      steps: [
        {
          code: "R1",
          title: {
            zh: "腕相机竖直高度筛选，抑制斜视点云截断",
            en: "Pose-transformed vertical filtering prevents oblique truncation"
          },
          detail: {
            zh: "按腕部相机外参将掩码深度换算为世界系竖直高度，采用 P20 上下 15 mm 剔除异高干扰点，替代易截断机身的相机光轴切片。P1/P3/P4 保留 19,421 / 17,923 / 18,661 点，复算最大 X 残差由 5.76 mm 降至 1.22 mm。",
            en: "Converts masked depth into world vertical height using wrist pose and filters within P20 ±15 mm instead of optical-axis slicing. Retains 19,421 / 17,923 / 18,661 points on P1/P3/P4 and cuts max X residual from 5.76 mm to 1.22 mm."
          },
          metric: {
            zh: "X 残差 5.76 → 1.22 mm",
            en: "X residual 5.76 → 1.22 mm"
          }
        },
        {
          code: "R2",
          title: {
            zh: "P3 双向 35 mm 直线 MoveL，保证立柱安全净空",
            en: "Bidirectional 35 mm MoveL secures column clearance on P3"
          },
          detail: {
            zh: "结合工具偏置重算与放置偏置 (0, +5.45, +2.50) mm，先离线验证 39/39 沿线逆正解与 50/50 封箱检查，再执行实机竖直下降与回升，最终 Tool0 停稳误差 0.0535 mm，两立柱均落于机身外侧。",
            en: "Applies recalibrated tool offset and (0, +5.45, +2.50) mm placement offset with 39/39 offline IK/FK checks and 50/50 sealed checks, reaching 0.0535 mm settled Tool0 error with both columns outside the fuselage."
          },
          metric: {
            zh: "Tool0 停稳误差 0.0535 mm",
            en: "Settled error 0.0535 mm"
          }
        },
        {
          code: "R3",
          title: {
            zh: "三指霍尔/电流提起复核与零报错安全门控",
            en: "Three-finger Hall and current verification with fault containment"
          },
          detail: {
            zh: "全程 35 次 MoveJ、2 次 MoveL 与 48 次手部指令均由驱动返回成功，13 帧 0x601 仅见正常夹持 MOT_BLOCK，四段均用实时新图与深度并严格执行双帧到位、异常停臂与不自动松手。",
            en: "All 35 MoveJ, 2 MoveL, and 48 hand commands returned success; all 13 0x601 frames were normal MOT_BLOCK grasp contacts. Every stage uses fresh RGB-D frames with dual-frame settle polling and no auto-release on faults."
          },
          metric: {
            zh: "48 次手控 · 0 报错",
            en: "48 hand cmds · 0 errors"
          }
        },
        {
          code: "R4",
          title: {
            zh: "Fast-RUA Lite 精简 6 段 MoveJ 与离线运动学复核",
            en: "Fast-RUA Lite cuts 6 MoveJ moves with 12,003-point FK verification"
          },
          detail: {
            zh: "保留 12 个拍照/抓放关键点 0.5 s 停顿，将空中过渡缩至 0.1 s、预热减至 15 帧，经初始位整段固定等待从 18.5 s 降至 7.9 s（-10.6 s）。三段新路径 12,003 点 FK 零越限、最小余量 53.498°，保留 --legacy-path 回退，待真机净空核验。",
            en: "Keeps 0.5 s settles at 12 critical capture/grasp/place poses while shortening aerial dwell to 0.1 s and warmup to 15 frames, cutting fixed dwell from 18.5 s to 7.9 s (-10.6 s). Verified offline over 12,003 FK points (0 violations, 53.498° min margin); real-robot validation pending."
          },
          metric: {
            zh: "等待 -10.6 s · 离线 37+39 通过",
            en: "-10.6 s dwell · 37+39 offline pass"
          }
        }
      ]
    },

    pi05: {
      title: {
        zh: "单腕 π0.5：零样本 VLA + 真 VJP RTC CUDA Graph + 125 Hz 伺服",
        en: "Single-wrist π0.5: zero-shot VLA + true VJP RTC CUDA Graph + 125 Hz servo"
      },
      summary: {
        zh: "仅用单腕相机与纯仿真训练权重，在真机跑出 308 拍 0.07 mm Z 轴对准；随后攻克静态 CUDA Graph 5 步真 VJP 加速与 125 Hz PCHIP 离线合入，为现场真 RTC 闭环做好准备。",
        en: "Achieved 0.07 mm real-robot Z alignment over 308 zero-shot ticks from a single wrist camera, followed by static CUDA Graph 5-step true VJP acceleration and 125 Hz PCHIP offline integration."
      },
      diagramNodes: [
        {
          id: "pi05-obs",
          stepIndex: 0,
          label: { zh: "单腕观察与重锚定", en: "Wrist obs & re-anchor" },
          sub: { zh: "2.6B 冻结 + dim_mask", en: "2.6B no-grad Prefix + dim_mask" },
          metric: { zh: "0 样本 · +0.067 mm", en: "0 demos · +0.067 mm" }
        },
        {
          id: "pi05-graph",
          stepIndex: 1,
          label: { zh: "5 步真 VJP CUDA Graph", en: "5-step VJP CUDA Graph" },
          sub: { zh: "300M 专家零拷贝 KV", en: "300M Expert zero-copy KV" },
          metric: { zh: "164.6 ms P95 (3.5x)", en: "164.6 ms P95 (3.5x)" }
        },
        {
          id: "pi05-wire",
          stepIndex: 2,
          label: { zh: "RTC_WIRE_V1 异步直切", en: "RTC_WIRE_V1 streaming" },
          sub: { zh: "d=6, H=38, β=10", en: "commit=12, d=6, H=38, β=10" },
          metric: { zh: "跟踪差 -59.8%", en: "-59.8% tracking err" }
        },
        {
          id: "pi05-servo",
          stepIndex: 3,
          label: { zh: "125 Hz PCHIP 伺服桥接", en: "125 Hz PCHIP bridge" },
          sub: { zh: "5x8 ms 子步 + 独立双停", en: "5x8 ms sub-step + dual-stop" },
          metric: { zh: "1.35° → 0.28° (离线)", en: "1.35° → 0.28° (offline)" }
        }
      ],
      steps: [
        {
          code: "P1",
          title: {
            zh: "单腕零样本真机迁移与相对动作空间重锚定",
            en: "Single-wrist zero-shot transfer and relative-action re-anchoring"
          },
          detail: {
            zh: "冻结 W0 EMA 全部 812 个参数（退出核验 changed=False, grad=False），在每次查询前将剩余物理目标相对最新臂角重锚定，真实 W0 往返误差 0.0、dim_mask 通道 9..31 泄漏 0.0。纯仿真权重真机直跑 308 拍，实现 +0.067 mm 最小 Z 差。",
            en: "Freezes all 812 W0 EMA parameters (verified changed=False, grad=False) and re-anchors leftover physical targets to the latest arm joint angles before each query (0.0 round-trip error on W0, 0.0 channel 9..31 leakage). Zero real demos reached +0.067 mm Z offset over 308 ticks."
          },
          metric: {
            zh: "0 真机样本 · +0.067 mm",
            en: "0 real demos · +0.067 mm"
          }
        },
        {
          code: "P2",
          title: {
            zh: "修复真 VJP 反传断链并捕获静态 CUDA Graph",
            en: "Fix broken VJP autograd and capture 5 steps in a static CUDA Graph"
          },
          detail: {
            zh: "修正 lerobot 0.5.1 中 requires_grad_(True) 顺序错误，使未来步（t >= 24）梯度范数由 0.0 恢复至 0.048205；结合只读零拷贝 Prefix KV 缓存，将完整 5 步真 VJP 捕获进静态 CUDA Graph，把推理 P95 从 573.04 ms 压缩至 164.60 ms（显存 8,199.8 MiB，与 Eager 30/30 逐比特一致）。",
            en: "Fixes the requires_grad_(True) ordering bug in lerobot 0.5.1, restoring unweighted future-step (t >= 24) gradient norm from 0.0 to 0.048205. Combined with a read-only zero-copy Prefix KV cache, static CUDA Graph capture cuts P95 latency from 573.04 ms to 164.60 ms (8,199.8 MiB VRAM, 30/30 bit-exact with eager)."
          },
          metric: {
            zh: "573.04 → 164.60 ms (3.5x)",
            en: "573.04 → 164.60 ms (3.5x)"
          }
        },
        {
          code: "P3",
          title: {
            zh: "零外部余弦混合的 RTC_WIRE_V1 异步流式切换",
            en: "Zero-blend RTC_WIRE_V1 async chunk switching"
          },
          detail: {
            zh: "锁定 commit=12（480 ms 预算）、d=6、H=38、β=10.0、exp 权重，首帧 83,024 B，续帧尾部附加 1,520 B 剩余物理目标与 SHA-256 校验，客户端零 PyTorch 依赖。估算端到端 209.60 ms 稳进预算，3-seed MuJoCo 闭环将最大跟踪差由 5.731° 压降至 2.305°（-59.8%），>2.5° 跳变彻底清零。",
            en: "Locks commit=12 (480 ms budget), d=6, H=38, β=10.0, and exp schedule over a NumPy-only wire protocol (83,024 B base + 1,520 B tail with SHA-256). At 209.60 ms estimated E2E, 3-seed MuJoCo cuts worst tracking error from 5.731° to 2.305° (-59.8%) and eliminates all >2.5° spikes."
          },
          metric: {
            zh: "209.60 ms E2E · 跟踪差 -59.8%",
            en: "209.60 ms E2E · -59.8% tracking"
          }
        },
        {
          code: "P4",
          title: {
            zh: "125 Hz PCHIP 5x8 ms 子插值与 Phase 2 离线验收",
            en: "125 Hz PCHIP 5x8 ms sub-interpolation and Phase 2 integration"
          },
          detail: {
            zh: "保持 25 Hz 策略频率，拆分为 5x8 ms PCHIP 子步并集成持久化会话循环、HTTP Keep-Alive 与禁止静音回落 Eager 锁。实机 308 拍与 24 拍高空记录离线回放最大 8 ms 子步分别降至 0.2823° 与 0.1795°，196/196 离线单测与 12/12 干跑通过，待现场授权开展真机实测。",
            en: "Keeps the 25 Hz policy cadence while splitting ticks into 5x8 ms PCHIP sub-steps with persistent session looping, HTTP Keep-Alive, and no silent eager fallback. Offline replay of the 308-tick P1 and 24-tick air logs cuts max 8 ms step to 0.2823° and 0.1795°; 196/196 unit tests and 12/12 dry runs passed (live run pending authorization)."
          },
          metric: {
            zh: "196/196 离线通过 · 0.28° 子步",
            en: "196/196 offline · 0.28° sub-step"
          }
        }
      ]
    }
  },

  tables: {
    rtc: {
      caption: {
        zh: "单腕 π0.5 真 VJP RTC CUDA Graph 与基线对比（GPU 实测 + 3-seed MuJoCo 非盲 P1 闭环）",
        en: "Single-wrist π0.5 true VJP RTC CUDA Graph vs baselines (RTX 3090 benchmark + 3-seed MuJoCo P1)"
      },
      headers: [
        { zh: "配置方案", en: "Configuration" },
        { zh: "服务端 P95 / 估算 E2E (ms)", en: "Server P95 / Est. E2E (ms)" },
        { zh: "P1 物理通过 / 机械臂与环境穿透", en: "P1 pass / robot–environment penetration" },
        { zh: "最大单拍跳变 max Δq", en: "Max step jump Δq" },
        { zh: ">1.5° / >2.5° 拍数", en: ">1.5° / >2.5° ticks" },
        { zh: "最大跟踪差 (最坏)", en: "Max tracking err" },
        { zh: "加速度 RMS all / bnd / int (deg/s²)", en: "Acc RMS all / bnd / int (deg/s²)" }
      ],
      rows: [
        {
          highlight: false,
          cells: [
            { zh: "RTC Eager (真 VJP, 未图捕获)", en: "RTC Eager (true VJP, no graph)" },
            { zh: "573.04 / 618.04 (+45 ms)", en: "573.04 / 618.04 (+45 ms)" },
            { zh: "超 480 ms 预算", en: "Exceeds 480 ms budget" },
            { zh: "-", en: "-" },
            { zh: "-", en: "-" },
            { zh: "-", en: "-" },
            { zh: "-", en: "-" }
          ]
        },
        {
          highlight: false,
          cells: [
            { zh: "旧版 F2 (n=2, 8 拍余弦混合)", en: "Legacy F2 (n=2, 8-tick cosine)" },
            { zh: "140.82 / 213.51 (+75 ms)", en: "140.82 / 213.51 (+75 ms)" },
            { zh: "3/3 · 0.0000 mm", en: "3/3 · 0.0000 mm" },
            { zh: "1.821°", en: "1.821°" },
            { zh: "6 / 0", en: "6 / 0" },
            { zh: "5.731°", en: "5.731°" },
            { zh: "79.5 / 77.2 / 85.8", en: "79.5 / 77.2 / 85.8" }
          ]
        },
        {
          highlight: false,
          cells: [
            { zh: "旧版 F1 skip (n=1, 无混合直切)", en: "Legacy F1 skip (n=1, no blend)" },
            { zh: "129.54 / 201.81 (+75 ms)", en: "129.54 / 201.81 (+75 ms)" },
            { zh: "3/3 · 0.0000 mm", en: "3/3 · 0.0000 mm" },
            { zh: "4.622°", en: "4.622°" },
            { zh: "11 / 5", en: "11 / 5" },
            { zh: "5.095°", en: "5.095°" },
            { zh: "145.7 / 224.7 / 123.9", en: "145.7 / 224.7 / 123.9" }
          ]
        },
        {
          highlight: true,
          cells: [
            {
              zh: "RTC Graph H=38, β=10.0 (推荐, n=1, 无混合)",
              en: "RTC Graph H=38, β=10.0 (recommended, n=1, no blend)"
            },
            { zh: "164.60 / 209.60 (+45 ms)", en: "164.60 / 209.60 (+45 ms)" },
            { zh: "3/3 · 0.0000 mm", en: "3/3 · 0.0000 mm" },
            { zh: "1.830°", en: "1.830°" },
            { zh: "3 / 0", en: "3 / 0" },
            { zh: "2.305°", en: "2.305°" },
            { zh: "126.8 / 153.4 / 120.8", en: "126.8 / 153.4 / 120.8" }
          ]
        }
      ],
      footnote: {
        zh: "全部闭环配置均为 commit=12、seeds 42/43/44、单腕输入。客观说明：RTC (n=1) 全程加速度 RMS (126.8 deg/s²) 高于 F2 (79.5 deg/s²) 系单样本与双样本平均导致的块内噪声底差异 (120.8 vs 85.8 ≈ 120.8/√2)；同为 n=1 时 RTC 在块内与边界均优于 F1 skip。连续 1,824 次闭环调用实测服务端 P95 为 167.46 ms、Max 为 181.72 ms。",
        en: "All closed-loop trials use commit=12, seeds 42/43/44, and single-wrist input. Objective note: RTC (n=1) overall Acc RMS (126.8 deg/s²) exceeds F2 (79.5 deg/s²) due to single- vs two-sample intra-chunk noise floor (120.8 vs 85.8, matching 120.8/sqrt(2)); within n=1, RTC beats F1 skip on both boundary (-31.7%) and interior smoothness. Across 1,824 continuous closed-loop calls, server P95 was 167.46 ms (Max 181.72 ms)."
      }
    },

    rua: {
      caption: {
        zh: "Fast-RUA 真机封箱 P1 至 P4 逐段实测记录（独立于上方实拍），以及 Fast-RUA Lite 离线精简对照",
        en: "Fast-RUA P1 to P4 measurements from a separate sealed run and Fast-RUA Lite offline delta"
      },
      headers: [
        { zh: "工位 / 模式", en: "Stage / Mode" },
        { zh: "腕部深度 (mm)", en: "Wrist depth (mm)" },
        { zh: "抓取目标 ΔXYZ (mm)", en: "Grasp target ΔXYZ (mm)" },
        { zh: "提起后 F1/F2/F3 (Hall, mA)", en: "Post-lift F1/F2/F3 (Hall, mA)" },
        { zh: "放前非零电流帧", en: "Pre-place active frames" },
        { zh: "验证状态与关键指标", en: "Status & key notes" }
      ],
      rows: [
        {
          highlight: false,
          cells: [
            { zh: "P1 (AGV 取机 → 曲线工位)", en: "P1 (AGV pick to station)" },
            { zh: "260", en: "260" },
            { zh: "-1.181, +0.680, -2.546", en: "-1.181, +0.680, -2.546" },
            { zh: "(244, 192) / (248, 0) / (188, 198)", en: "(244, 192) / (248, 0) / (188, 198)" },
            { zh: "473 / 0 / 473 (共 473)", en: "473 / 0 / 473 (of 473)" },
            { zh: "真机通过 · 高度筛选 19,421 点", en: "Real verified · 19,421 pts" }
          ]
        },
        {
          highlight: false,
          cells: [
            { zh: "P2 (托盘取放 → 高桥转运)", en: "P2 (Tray pick to bridge)" },
            { zh: "296", en: "296" },
            { zh: "+1.804, -1.318, +0.690", en: "+1.804, -1.318, +0.690" },
            { zh: "(249, 0) / (251, 0) / (240, 198)", en: "(249, 0) / (251, 0) / (240, 198)" },
            { zh: "0 / 0 / 871 (共 871)", en: "0 / 0 / 871 (of 871)" },
            { zh: "真机通过 · 原偏置高桥无碰撞", en: "Real verified · Bridge clear" }
          ]
        },
        {
          highlight: true,
          cells: [
            { zh: "P3 (立柱间隙精密装配)", en: "P3 (Precision column seating)" },
            { zh: "338", en: "338" },
            { zh: "+1.052, +1.494, +2.684", en: "+1.052, +1.494, +2.684" },
            { zh: "(244, 189) / (252, 0) / (205, 198)", en: "(244, 189) / (252, 0) / (205, 198)" },
            { zh: "418 / 0 / 418 (共 418)", en: "418 / 0 / 418 (of 418)" },
            { zh: "真机通过 · MoveL 停稳误差 0.0535 mm", en: "Real verified · MoveL 0.0535 mm" }
          ]
        },
        {
          highlight: false,
          cells: [
            { zh: "P4 (装配位 → 传送带托盘)", en: "P4 (Assembly to conveyor)" },
            { zh: "315", en: "315" },
            { zh: "-1.562, +9.730, +1.563", en: "-1.562, +9.730, +1.563" },
            { zh: "(246, 198) / (253, 0) / (231, 198)", en: "(246, 198) / (253, 0) / (231, 198)" },
            { zh: "291 / 0 / 291 (共 291)", en: "291 / 0 / 291 (of 291)" },
            { zh: "真机通过 · 落稳托盘 · 18,661 点", en: "Real verified · Seated · 18,661 pts" }
          ]
        },
        {
          highlight: false,
          cells: [
            { zh: "Fast-RUA Lite (离线精简候选)", en: "Fast-RUA Lite (offline candidate)" },
            { zh: "复用封箱视觉", en: "Same vision" },
            { zh: "MoveJ 35 → 29 (-6 段)", en: "MoveJ 35 → 29 (-6 moves)" },
            { zh: "固定等待 18.5 s → 7.9 s (-10.6 s)", en: "Dwell 18.5 s → 7.9 s (-10.6 s)" },
            { zh: "预热 30 → 15 帧 (-2.0 s)", en: "Warmup 30 → 15 frames (-2.0 s)" },
            { zh: "离线 12,003 FK 点 0 越限 · 待真机验证", en: "Offline 12,003 FK 0 violations · Pending real" }
          ]
        }
      ],
      footnote: {
        zh: "抓取 ΔXYZ 为目标相对工位参考的差值，非落位误差。封箱全段 15.0% 速度运行 5 分 18 秒，35 MoveJ / 2 MoveL / 48 手控零报错；P3 下降末段 F3 Hall 由 205 升至 227 (+22，上轮 +56)，两立柱均在机身外。Fast-RUA Lite 已通过 37 项封箱测试 + 39 项 pytest（含 13 项合成替代），实机轨迹待现场批准。",
        en: "Grasp ΔXYZ is the target delta relative to station reference, not placement error. The sealed run completed in 5 min 18 s at 15.0% speed with 35 MoveJ, 2 MoveL, and 48 hand commands without errors; P3 F3 Hall rose from 205 to 227 (+22 vs +56 prior) with both columns outside the fuselage. Fast-RUA Lite passed 37 sealed + 39 pytest cases offline (13 synthetic mocks) and awaits real-robot clearance approval."
      }
    },

    hardware: {
      caption: {
        zh: "统一硬件平台、线协议规格与实时安全防护边界",
        en: "Unified robot hardware, wire protocol specs, and real-time safety guardrails"
      },
      headers: [
        { zh: "子系统", en: "Subsystem" },
        { zh: "实测规格与关键数值", en: "Verified specification" },
        { zh: "当前验证口径", en: "Verification scope" },
        { zh: "安全边界与约束说明", en: "Safety limits & caveats" }
      ],
      rows: [
        {
          highlight: false,
          cells: [
            { zh: "机械臂与灵巧手", en: "Manipulator & hand" },
            {
              zh: "6 轴 FR3C 机械臂 + 腕部 RGB-D + CAN 三指灵巧手 (0x281/0x601)",
              en: "6-DOF FR3C arm + wrist RGB-D + CAN 3-finger hand (0x281/0x601)"
            },
            { zh: "真机已验证", en: "Real-robot verified" },
            {
              zh: "双帧到位轮询、异常立即停臂、严禁自动松手，停后 1.5 s 内核验连续 300 ms 静止",
              en: "Dual-frame settle polling, immediate fault halt, no auto-release, 300 ms continuous stillness check within 1.5 s"
            }
          ]
        },
        {
          highlight: false,
          cells: [
            { zh: "π0.5 零样本真机 308 拍", en: "π0.5 zero-shot 308-tick run" },
            {
              zh: "25 Hz 策略 (40 ms/拍)，Tool0 最小 Z 差 +0.067 mm (同帧 XY +0.31/+0.56 mm)，F2 峰值 385 mA",
              en: "25 Hz policy (40 ms/tick), +0.067 mm min Z offset (XY +0.31/+0.56 mm), F2 peak 385 mA"
            },
            { zh: "真机已验证 (0 真机训练样本)", en: "Real-robot verified (0 real demos)" },
            {
              zh: "308/308 指令返 0，1,503 监控帧零故障零碰撞；第 309 拍写前超限 (+33.63 ms) 安全双停 HOLD；无触觉力传感",
              en: "308/308 commands returned 0 across 1,503 fault-free frames; tick 309 halted safely (+33.63 ms); contact force unverified"
            }
          ]
        },
        {
          highlight: true,
          cells: [
            { zh: "真 VJP RTC CUDA Graph", en: "True VJP RTC CUDA Graph" },
            {
              zh: "RTX 3090, 5 步真 VJP P95 164.60 ms (显存 8,199.8 MiB), RTC_WIRE_V1 首帧 83,024 B + 尾 1,520 B",
              en: "RTX 3090, 5-step VJP P95 164.60 ms (8,199.8 MiB VRAM), RTC_WIRE_V1 83,024 B + 1,520 B tail"
            },
            { zh: "GPU 基准 + 3-seed MuJoCo 闭环", en: "GPU benchmark + 3-seed MuJoCo" },
            {
              zh: "812 参数冻结复核 (changed=False, grad=False)，逐帧 SHA-256 校验，禁止图捕获失败后静音回落 Eager",
              en: "812-parameter freeze audit (changed=False, grad=False), per-frame SHA-256 checks, no silent eager fallback"
            }
          ]
        },
        {
          highlight: false,
          cells: [
            { zh: "125 Hz PCHIP 与 Phase 2 桥接", en: "125 Hz PCHIP & Phase 2 bridge" },
            {
              zh: "25 Hz → 5x8 ms PCHIP 子插值 + HTTP Keep-Alive；308 拍回放最大子步 1.3518° → 0.2823° (24 拍高空 0.1795°)",
              en: "25 Hz to 5x8 ms PCHIP + HTTP Keep-Alive; 308-tick replay max step 1.3518° to 0.2823° (24-tick air 0.1795°)"
            },
            { zh: "离线合入验收 (196/196 单测, 12/12 干跑)", en: "Offline verified (196/196 tests, 12/12 dry runs)" },
            {
              zh: "外拍上限 2.5°/1.5°，8 ms 子步上限 0.75°/0.45°，跟踪差上限 6°，独立双停 (ServoMoveEnd + StopMotion)；现场实机待授权",
              en: "Outer cap 2.5°/1.5°, 8 ms cap 0.75°/0.45°, tracking cap 6°, independent dual-stop; live field run pending authorization"
            }
          ]
        }
      ],
      footnote: {
        zh: "页面展示的所有技术参数均来自公开脱敏后的实测报告，不含任何内网地址、本机路径、SSH 配置或私有评估集数据。",
        en: "All specifications above are sanitized from primary experimental reports with zero internal network addresses, local paths, SSH configs, or private evaluation data."
      }
    }
  },

  archive: [
    {
      id: "rua-full",
      statusType: "real",
      title: { zh: "Fast-RUA 四段真机实拍", en: "Fast-RUA on the FR3C · P1–P4" },
      track: {
        zh: "Fast-RUA 路线",
        en: "Fast-RUA"
      },
      platform: { zh: "FR3C · 现场录像", en: "FR3C · Field recording" },
      duration: { zh: "04:31.87 · 30 fps", en: "04:31.87 · 30 fps" },
      video: "assets/videos/rua_p1_p4_real.mp4",
      poster: "assets/images/rua-field.jpg",
      chapters: RUA_CHAPTERS
    },
    {
      id: "rua-lite",
      statusType: "sim",
      title: { zh: "Fast-RUA Lite 四段运动学回放", en: "Fast-RUA Lite · P1–P4 kinematic replay" },
      track: {
        zh: "Fast-RUA 路线",
        en: "Fast-RUA"
      },
      platform: { zh: "MuJoCo · 运动学仿真", en: "MuJoCo · Kinematics" },
      duration: { zh: "01:45.73 · 30 fps", en: "01:45.73 · 30 fps" },
      video: "assets/videos/rua_lite_p1_p4.mp4",
      poster: "assets/images/rua-kinematic.jpg",
      chapters: LITE_CHAPTERS
    },
    {
      id: "pi05-real",
      statusType: "real",
      title: { zh: "单腕 π0.5 真机 308 拍", en: "Single-wrist π0.5 · 308 real ticks" },
      track: {
        zh: "π0.5 真机实测",
        en: "π0.5 real-robot"
      },
      platform: { zh: "FR3C · 测试记录，待实拍", en: "FR3C · Test log, footage pending" },
      duration: { zh: "308 拍 · 25 Hz", en: "308 ticks · 25 Hz" },
      video: "assets/videos/pi05_p1_rtc_real.mp4",
      poster: "assets/images/pi05-real.png",
      chapters: []
    },
    {
      id: "pi05-sim",
      statusType: "sim",
      title: { zh: "单腕 π0.5 真 VJP RTC 闭环回放", en: "Single-wrist π0.5 · True VJP RTC replay" },
      track: {
        zh: "MuJoCo 闭环",
        en: "MuJoCo closed-loop"
      },
      platform: { zh: "MuJoCo · P1 · Seeds 42–44", en: "MuJoCo · P1 · Seeds 42–44" },
      duration: { zh: "03:40.32 · 25 fps", en: "03:40.32 · 25 fps" },
      video: "assets/videos/pi05_p1_mujoco_rtc.mp4",
      poster: "assets/images/pi05-rtc.jpg",
      chapters: RTC_CHAPTERS
    },
    {
      id: "pi05-wrist",
      statusType: "sim",
      title: { zh: "单腕 π0.5 腕部视角与同步画中画", en: "π0.5 wrist view with synchronized PiP" },
      track: {
        zh: "π0.5 视觉观测",
        en: "π0.5 perception"
      },
      platform: { zh: "MuJoCo · 腕部仿真 · 原始 RGB 对照", en: "MuJoCo · Simulated wrist and native RGB" },
      duration: { zh: "03:40.32 · 25 fps", en: "03:40.32 · 25 fps" },
      video: "assets/videos/pi05_p1_wrist_pip.mp4",
      poster: "assets/images/pi05-wrist.jpg",
      chapters: RTC_CHAPTERS
    },
    {
      id: "pi05-air",
      statusType: "ready",
      title: { zh: "单腕 π0.5 高空预检", en: "Single-wrist π0.5 air-follow check" },
      track: {
        zh: "π0.5 安全预检",
        en: "π0.5 safety gate"
      },
      platform: { zh: "FR3C · 预检记录，待实拍", en: "FR3C · Test log, footage pending" },
      duration: { zh: "24 拍 · 25 Hz", en: "24 ticks · 25 Hz" },
      video: "assets/videos/pi05_step3_air_follow.mp4",
      poster: "assets/images/pi05-sim.png",
      chapters: []
    }
  ]
};

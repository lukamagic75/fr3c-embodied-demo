const RUA_CHAPTERS = [
  { time: "00:00", sec: 0, label: { zh: "P1 AGV 取机", en: "P1 Pick from AGV" } },
  { time: "00:59.8", sec: 59.8, label: { zh: "P2 转运托盘", en: "P2 Transfer tray" } },
  { time: "02:37.8", sec: 157.8, label: { zh: "P3 装配位取放", en: "P3 Assembly seating" } },
  { time: "03:44.8", sec: 224.8, label: { zh: "P4 放至传送带", en: "P4 Place on conveyor" } }
];

const LITE_CHAPTERS = [
  { time: "00:00", sec: 0.0, label: { zh: "P1 取机至雕刻位", en: "P1 AGV to engraver" } },
  { time: "00:30.37", sec: 911 / 30, label: { zh: "P2 托盘转运", en: "P2 Tray transfer" } },
  { time: "01:04.77", sec: 1943 / 30, label: { zh: "P3 竖直放置", en: "P3 Vertical seating" } },
  { time: "01:25.3", sec: 85.3, label: { zh: "P4 落盘撤离", en: "P4 Final drop" } }
];

// Chapter boundaries refer to each recording's own frame clock.
const REAL_P1 = [
  { time: "00:00", sec: 0, label: { zh: "起步", en: "Approach" } },
  { time: "00:11.5", sec: 11.5, label: { zh: "抓取离托", en: "Grasp and lift" } },
  { time: "00:32.8", sec: 32.8, label: { zh: "放置松爪", en: "Place and release" } },
  { time: "00:34.1", sec: 34.1, label: { zh: "抬升撤离", en: "Retract" } }
];

const SIM_P1 = [
  { time: "00:00", sec: 0, label: REAL_P1[0].label },
  { time: "00:07.6", sec: 7.6, label: REAL_P1[1].label },
  { time: "00:30.6", sec: 30.6, label: REAL_P1[2].label },
  { time: "00:32.76", sec: 32.76, label: REAL_P1[3].label }
];

export const SITE_DATA = {
  demos: [
    {
      id: "rua-full",
      accent: "teal",
      modelLabel: { zh: "Fast-RUA · 真机实拍", en: "Fast-RUA · Real robot" },
      title: { zh: "四段连续装配", en: "Four-stage assembly" },
      summary: {
        zh: "从 AGV 取机到传送带落盘，连续完成四段操作。",
        en: "From AGV pickup to conveyor drop-off."
      },
      poster: "assets/images/rua-field.jpg",
      video: "assets/videos/rua_p1_p4_real.mp4",
      duration: "04:32",
      chapters: RUA_CHAPTERS
    },
    {
      id: "rua-lite",
      accent: "teal",
      modelLabel: { zh: "Fast-RUA · 仿真对照", en: "Fast-RUA · Simulation" },
      title: { zh: "四段连续装配", en: "Four-stage assembly" },
      summary: {
        zh: "在 MuJoCo 中回放精简路径，保留四段抓放。",
        en: "Four stages on a shorter MuJoCo path."
      },
      poster: "assets/images/rua-kinematic.jpg",
      video: "assets/videos/rua_lite_p1_p4.mp4",
      duration: "01:46",
      chapters: LITE_CHAPTERS
    },
    {
      id: "pi05-real",
      accent: "cobalt",
      modelLabel: { zh: "π0.5 + RTC · 真机实拍", en: "π0.5 + RTC · Real robot" },
      title: { zh: "无人机闭环抓放", en: "Closed-loop drone transfer" },
      summary: {
        zh: "用单腕视觉从 AGV 取机，放至雕刻位。",
        en: "Wrist-guided pick from AGV to engraver."
      },
      poster: "assets/images/pi05-real-demo.jpg",
      video: "assets/videos/pi05_p1_rtc_real.mp4",
      duration: "00:37",
      chapters: REAL_P1
    },
    {
      id: "pi05-sim",
      accent: "cobalt",
      modelLabel: { zh: "π0.5 + RTC · 仿真对照", en: "π0.5 + RTC · Simulation" },
      title: { zh: "无人机闭环抓放", en: "Closed-loop drone transfer" },
      summary: {
        zh: "同机位回放抓取、放置和撤离。",
        en: "One simulated pick, release and retreat."
      },
      poster: "assets/images/pi05-rtc.jpg",
      video: "assets/videos/pi05_p1_mujoco_rtc.mp4",
      duration: "00:37",
      chapters: SIM_P1
    }
  ],

  wrist: {
    id: "pi05-wrist",
    modelLabel: { zh: "π0.5 + RTC · MuJoCo 仿真", en: "π0.5 + RTC · MuJoCo simulation" },
    title: { zh: "P1 腕部视角与同步画中画", en: "P1 wrist view with synchronized inset" },
    poster: "assets/images/pi05-wrist.jpg",
    video: "assets/videos/pi05_p1_wrist_pip.mp4",
    duration: "00:37",
    chapters: SIM_P1
  },

  comparison: {
    headers: [
      { zh: "对比维度", en: "Dimension" },
      { zh: "Fast-RUA", en: "Fast-RUA" },
      { zh: "π0.5 + RTC", en: "π0.5 + RTC" },
      { zh: "详情", en: "Details" }
    ],
    rows: [
      {
        id: "paradigm",
        topic: { zh: "核心模型", en: "Core model" },
        rua: { zh: "视觉定位与几何规划", en: "Visual localization and geometric planning" },
        pi05: { zh: "单腕视觉策略，加入 RTC", en: "Single-wrist policy with RTC" },
        detail: {
          overview: {
            zh: "两套方案使用同一台 FR3C，区别在于如何从相机画面得到下一步动作。",
            en: "Both approaches use the same FR3C. They differ in how a camera observation becomes the next movement."
          },
          ruaPoints: {
            zh: ["在观察位识别目标，用深度计算抓取位置。", "结合工位坐标和手爪偏移量规划各段路径。"],
            en: ["Identify the target and use depth to locate the grasp.", "Plan each transfer using station coordinates and gripper offsets."]
          },
          pi05Points: {
            zh: ["策略根据腕部画面和机械臂、手指的状态预测一段动作。", "RTC 在执行当前动作时准备下一段。"],
            en: ["The policy predicts a sequence of movements from wrist images and arm and hand feedback.", "RTC prepares the next sequence while the current one runs."]
          }
        }
      },
      {
        id: "task-scope",
        topic: { zh: "任务完成度", en: "Task completion" },
        rua: { zh: "真机连续完成 P1–P4", en: "P1–P4 completed on the real robot" },
        pi05: { zh: "真机与仿真均完成 P1 闭环抓放", en: "Closed-loop P1 completed in the lab and in simulation" },
        detail: {
          overview: {
            zh: "P1 是两条路线共有的任务。机械臂从 AGV 托盘取出无人机，移至雕刻位，松爪后抬升。",
            en: "Both approaches perform P1. The arm lifts the drone from the AGV tray, places it on the engraving fixture, releases it and withdraws."
          },
          ruaPoints: {
            zh: ["P2 将托盘送上传送带，P3 把无人机从雕刻位移至装配位，P4 将无人机放回托盘。", "右上方为精简路径的运动学回放，工件随动和节拍用于展示。"],
            en: ["P2 moves the tray to the conveyor. P3 transfers the drone to the assembly fixture. P4 returns it to the tray.", "The upper-right video is a kinematic replay. Object motion and timing are illustrative."]
          },
          pi05Points: {
            zh: ["真机在单次 P1 中完成离托、转运、放置和撤离。", "右下方回放同一任务的一次独立仿真，保留原动作速度。"],
            en: ["The physical robot completes pickup, transfer, release and withdrawal in one P1 run.", "The lower-right video shows an independent simulation of the same task at its original speed."]
          }
        }
      },
      {
        id: "realtime",
        topic: { zh: "实时性与平滑度", en: "Timing and smoothness" },
        rua: { zh: "精简路径减少 6 次停靠", en: "Six fewer stops on the shorter path" },
        pi05: { zh: "RTC 衔接连续动作", en: "RTC connects successive movements" },
        detail: {
          overview: {
            zh: "下列数据来自路径核对和仿真基准。视频长短还受停留时间和任务范围影响。",
            en: "These figures come from path checks and simulation benchmarks. Clip lengths also reflect dwell times and task scope."
          },
          ruaPoints: {
            zh: ["经初始位的整段路径由 35 次关节运动精简为 29 次。", "计划固定等待从 18.5 秒降至 7.9 秒，P3 保留竖直下放与回升。"],
            en: ["The route through the initial pose uses 29 joint moves instead of 35.", "Planned dwell falls from 18.5 to 7.9 seconds. P3 retains the vertical descent and lift."]
          },
          pi05Points: {
            zh: ["仿真按 25 Hz 更新动作，每 40 毫秒一拍。", "三次 P1 仿真中，加入 RTC 后最大跟踪误差从基线的 5.731° 降至 2.305°。"],
            en: ["The simulation applies an action every 40 milliseconds at 25 Hz.", "Across three P1 simulations, peak tracking error fell from 5.731° at baseline to 2.305° with RTC."]
          }
        }
      },
      {
        id: "perception",
        topic: { zh: "视觉感知", en: "Vision" },
        rua: { zh: "腕部彩色图与深度图", en: "Wrist RGB and depth" },
        pi05: { zh: "单腕彩色图与关节反馈", en: "Wrist RGB and joint feedback" },
        detail: {
          overview: {
            zh: "外部相机记录演示，机器人从腕部相机观察工件。",
            en: "The external camera records the demonstration. The robot observes the workpiece through its wrist camera."
          },
          ruaPoints: {
            zh: ["依据物体顶面的高度和轮廓定位抓取点。", "取托盘时检查两侧轮廓，排除只识别到一侧的结果。"],
            en: ["Locate the grasp using the top surface and outline.", "Check both sides of the tray to reject partial detections."]
          },
          pi05Points: {
            zh: ["腕部视频与右下方仿真逐帧同步。", "右上角显示外部机位，右下角保留模型观察到的原始画面。"],
            en: ["The wrist video follows the lower-right simulation frame by frame.", "The upper inset shows the workcell. The lower inset preserves the original camera view."]
          }
        }
      },
      {
        id: "hardware-safety",
        topic: { zh: "硬件与安全", en: "Hardware and safety" },
        rua: { zh: "到位复核与关节限位", en: "Position checks and joint limits" },
        pi05: { zh: "检查动作幅度和跟踪偏差", en: "Step size and tracking checks" },
        detail: {
          overview: {
            zh: "两条路线共用六轴 FR3C 机械臂、三指灵巧手和腕部 D435i 相机。",
            en: "Both setups use a six-axis FR3C, a three-finger hand and a wrist-mounted D435i."
          },
          ruaPoints: {
            zh: ["运动前检查关节范围，到位后连续核对两帧反馈。", "异常停机时保持夹持，等待人工处理。"],
            en: ["Check joint limits before motion and confirm arrival on two successive readings.", "On a fault, stop and hold the object for operator review."]
          },
          pi05Points: {
            zh: ["下发动作前检查相机和关节反馈是否及时。", "单步变化或跟踪偏差超限时中止运动。"],
            en: ["Check that camera and joint data are current before sending an action.", "Stop motion if a joint step or tracking error exceeds its limit."]
          }
        }
      }
    ]
  }
};

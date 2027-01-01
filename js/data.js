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
  stages: [
    {
      code: "P1",
      shared: true,
      title: { zh: "AGV 取机至雕刻位", en: "AGV → Engraver" },
      summary: {
        zh: "抓取无人机上料（双方案验证）",
        en: "Load drone (both tracks)"
      }
    },
    {
      code: "P2",
      shared: false,
      title: { zh: "空托盘送至传送带", en: "Tray → Conveyor" },
      summary: {
        zh: "移走托盘准备承接成品",
        en: "Stage empty tray"
      }
    },
    {
      code: "P3",
      shared: false,
      title: { zh: "雕刻位取机装配", en: "Engraver → Assembly" },
      summary: {
        zh: "竖直精准落入装配夹具",
        en: "Seat into fixture"
      }
    },
    {
      code: "P4",
      shared: false,
      title: { zh: "成品回盘送出", en: "Assembly → Tray" },
      summary: {
        zh: "放回传送带托盘闭环",
        en: "Return to tray"
      }
    }
  ],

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
        zh: "用单腕视觉从 AGV 取机，放至雕刻位并安全撤离。",
        en: "Wrist-guided pick from AGV to engraver and retreat."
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
        zh: "同机位回放单次抓取、放置与撤离。",
        en: "Matched-angle simulated pick, release and retreat."
      },
      poster: "assets/images/pi05-rtc.jpg",
      video: "assets/videos/pi05_p1_mujoco_rtc.mp4",
      duration: "00:37",
      chapters: SIM_P1
    }
  ],

  simGallery: [
    {
      id: "pi05-wrist",
      accent: "cobalt",
      modelLabel: { zh: "π0.5 + RTC · 腕部第一视角", en: "π0.5 + RTC · Wrist view" },
      title: { zh: "腕部相机与策略原始输入", en: "Wrist camera & policy input" },
      summary: {
        zh: "与上方 P1 仿真逐帧同步的腕部画面，附外部机位与原始输入画中画。",
        en: "Synchronized first-person wrist stream with external and policy-input insets."
      },
      poster: "assets/images/pi05-wrist.jpg",
      video: "assets/videos/pi05_p1_wrist_pip.mp4",
      duration: "00:37",
      chapters: SIM_P1
    },
    {
      id: "pi05-seed43",
      accent: "cobalt",
      modelLabel: { zh: "π0.5 + RTC · 仿真高角（Seed 43）", en: "π0.5 + RTC · Elevated (Seed 43)" },
      title: { zh: "多随机种子闭环验证 · 43", en: "Closed-loop rollout · Seed 43" },
      summary: {
        zh: "独立随机种子 P1 闭环抓放，高位视角清晰展示抓取与入槽轨迹。",
        en: "Independent seed closed-loop transfer from an elevated three-quarter angle."
      },
      poster: "assets/images/pi05-sim-seed43.jpg",
      video: "assets/videos/pi05_p1_sim_seed43.mp4",
      duration: "00:37",
      chapters: SIM_P1
    },
    {
      id: "pi05-seed44",
      accent: "cobalt",
      modelLabel: { zh: "π0.5 + RTC · 仿真近景（Seed 44）", en: "π0.5 + RTC · Close-up (Seed 44)" },
      title: { zh: "多随机种子闭环验证 · 44", en: "Closed-loop rollout · Seed 44" },
      summary: {
        zh: "另一组独立随机种子闭环验证，近景呈现离托与雕刻位落位。",
        en: "Another independent seed rollout highlighting lift-off and fixture placement."
      },
      poster: "assets/images/pi05-sim-seed44.jpg",
      video: "assets/videos/pi05_p1_sim_seed44.mp4",
      duration: "00:37",
      chapters: SIM_P1
    },
    {
      id: "rua-lite-top",
      accent: "teal",
      modelLabel: { zh: "Fast-RUA · 四工位俯视", en: "Fast-RUA · Overhead view" },
      title: { zh: "P1–P4 全工位俯视回放", en: "Overhead P1–P4 cell replay" },
      summary: {
        zh: "高空俯视完整呈现 AGV、雕刻位、装配位与传送带的四段产线流转。",
        en: "High overhead view covering the AGV, engraver, assembly fixture and conveyor."
      },
      poster: "assets/images/rua-lite-top.jpg",
      video: "assets/videos/rua_lite_p1_p4_top.mp4",
      duration: "01:46",
      chapters: LITE_CHAPTERS
    }
  ]
};

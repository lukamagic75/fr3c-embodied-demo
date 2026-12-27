export const I18N = {
  zh: {
    meta: {
      title: "FR3C 具身操作实测展台 | Fast-RUA 与单腕 π0.5 真 RTC",
      description:
        "同一套 6 轴 FR3C 机械臂与三指灵巧手上的双路线具身操作实测：Fast-RUA 四段零干预实机封箱，以及单腕 π0.5 零样本真机对准、真 VJP RTC CUDA Graph 与 125 Hz 伺服控制。"
    },
    nav: {
      brand: "FR3C Embodied Lab",
      brandSub: "Fast-RUA / π0.5 RTC",
      overview: "概览",
      demos: "演示",
      tracks: "双路线架构",
      results: "实测数据",
      archive: "录像归档",
      langLabel: "语言"
    },
    hero: {
      title: "零干预四段装配，与单腕 π0.5 亚毫米零样本控制",
      lead: "同一套 6 轴 FR3C 与三指灵巧手，打通视觉几何流水线与实时 VLA 策略。全部数字溯源至真机日志、GPU 基准与 3-seed MuJoCo 闭环。",
      ctaPrimary: "查看演示",
      scrollTarget: "#demos"
    },
    sections: {
      demos: {
        title: "真机实测与仿真闭环演示",
        lead: "查看 Fast-RUA 四段实拍、Lite 运动学回放和单腕 π0.5 闭环仿真。π0.5 真机卡片展示测试记录，实拍待补。",
        filters: {
          all: "全部演示",
          rua: "Fast-RUA 路线",
          pi05: "π0.5 真机实测",
          sim: "MuJoCo 闭环"
        }
      },
      tracks: {
        title: "双路线系统架构与工程突破",
        lead: "在相同的机械臂、腕部 RGB-D 与三指手硬件边界内，对比确定性视觉几何闭环与实时流匹配 VLA 架构。点击右侧步骤高亮左侧对应节点。",
        tabs: {
          rua: "Fast-RUA 四段零干预",
          pi05: "单腕 π0.5 真 VJP RTC + 125 Hz"
        }
      },
      results: {
        title: "定量实测对比与安全边界",
        lead: "每项数据均标注所属验证口径（真机实测、3-seed MuJoCo 闭环或离线验收），不混淆仿真与实机结论。",
        tabs: {
          rtc: "真 RTC 消融对比",
          rua: "Fast-RUA 四段实测",
          hardware: "统一硬件与安全边界"
        }
      },
      archive: {
        title: "实拍与仿真录像归档",
        lead: "第 4、5 项记录了相同的三次 π0.5 仿真。按相同章节跳转，可对照第三视角、腕部视角和原始 RGB。",
        note: "仿真主画面用粉色标出无人机，腕部视频右下角保留原始 RGB 配色。待投放项仅展示封面。",
        cols: ["录像条目", "技术路线", "验证平台与状态", "时长 / 节拍", "状态与播放"],
        openPlayer: "打开播放器",
        videoPending: "待投放视频",
        videoReady: "视频已就位",
        dropHint: "将对应 MP4 文件放入 assets/videos/ 目录后刷新页面即可直接播放。"
      }
    },
    player: {
      realTime: "1× 原速回放",
      fastForward: "倍速回放",
      close: "关闭",
      chapters: "章节跳转",
      speed: "播放倍速",
      pendingTitle: "待补充真机录像",
      pendingDesc:
        "此处仅有测试记录与示意封面，尚无对应实拍。",
      pendingFileLabel: "目标投放路径",
      simBadge: "仿真闭环已验证",
      realBadge: "真机已验证",
      readyBadge: "离线就绪 · 待投视频"
    },
    footer: {
      summary:
        "FR3C 具身操作双路线实测展台 · 全部数据溯源至真机实测记录、GPU 延迟基准与 MuJoCo 闭环评测。",
      backTop: "回到顶部 ↑"
    }
  },
  en: {
    meta: {
      title: "FR3C Embodied Manipulation Benchmark | Fast-RUA & Single-Wrist π0.5 RTC",
      description:
        "Two complementary manipulation tracks on one 6-DOF FR3C arm and three-finger hand: zero-intervention Fast-RUA assembly and zero-shot single-wrist π0.5 with true VJP RTC CUDA Graph."
    },
    nav: {
      brand: "FR3C Embodied Lab",
      brandSub: "Fast-RUA / π0.5 RTC",
      overview: "Overview",
      demos: "Demos",
      tracks: "Architecture",
      results: "Results",
      archive: "Archive",
      langLabel: "Language"
    },
    hero: {
      title: "Zero-intervention assembly and sub-millimeter zero-shot π0.5 control",
      lead: "Two complementary manipulation tracks on one 6-DOF FR3C robot and three-finger hand, backed by real-robot logs, GPU benchmarks, and 3-seed MuJoCo rollouts.",
      ctaPrimary: "Explore demos",
      scrollTarget: "#demos"
    },
    sections: {
      demos: {
        title: "Real-robot rollouts and closed-loop benchmarks",
        lead: "Watch the four-stage Fast-RUA field run, Lite kinematic replay and single-wrist π0.5 simulation. The π0.5 field card shows test results while footage is pending.",
        filters: {
          all: "All demos",
          rua: "Fast-RUA",
          pi05: "π0.5 real-robot",
          sim: "MuJoCo closed-loop"
        }
      },
      tracks: {
        title: "Dual-track architecture and engineering milestones",
        lead: "Comparing deterministic RGB-D geometry control against real-time flow-matching VLA execution on identical FR3C hardware. Select any step to inspect its node.",
        tabs: {
          rua: "Fast-RUA four-stage pipeline",
          pi05: "Single-wrist π0.5 true VJP RTC + 125 Hz"
        }
      },
      results: {
        title: "Quantitative benchmarks and safety boundaries",
        lead: "Every metric explicitly distinguishes real-robot execution, 3-seed MuJoCo simulation, and offline integration checks without mixing evaluation scopes.",
        tabs: {
          rtc: "True RTC ablation",
          rua: "Fast-RUA stage log",
          hardware: "Hardware & safety limits"
        }
      },
      archive: {
        title: "Field and simulation videos",
        lead: "Items 4 and 5 show the same three π0.5 simulations. Select matching chapters to compare the external view, wrist view and native RGB.",
        note: "The drone is pink in the simulation render. The lower-right inset retains the native RGB colors. Pending entries show posters only.",
        cols: ["Recording", "Track", "Platform & status", "Duration", "Status & playback"],
        openPlayer: "Open player",
        videoPending: "Footage pending",
        videoReady: "Video ready",
        dropHint: "Drop the matching MP4 clip into assets/videos/ and reload to enable direct playback."
      }
    },
    player: {
      realTime: "1x Real-time",
      fastForward: "Fast-forward",
      close: "Close",
      chapters: "Chapters",
      speed: "Speed",
      pendingTitle: "Field footage pending",
      pendingDesc:
        "This entry has a test record and an illustrative cover. Matching camera footage is pending.",
      pendingFileLabel: "Target file path",
      simBadge: "Sim verified",
      realBadge: "Real-robot verified",
      readyBadge: "Offline ready · Video slot"
    },
    footer: {
      summary:
        "FR3C Embodied Manipulation Benchmark · All figures trace directly to real-robot logs, GPU benchmarks, and MuJoCo closed-loop trials.",
      backTop: "Back to top ↑"
    }
  }
};

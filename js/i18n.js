export const I18N = {
  zh: {
    meta: {
      title: "FR3C 具身操作演示 | Fast-RUA 与 π0.5 + RTC",
      description:
        "同一台 FR3C 机械臂与单腕相机，对照 Fast-RUA 四段装配与 π0.5 + RTC 无人机闭环抓放的真机和 MuJoCo 仿真视频。"
    },
    nav: {
      brand: "FR3C Embodied",
      brandSub: "Fast-RUA · π0.5 + RTC",
      demos: "真机与仿真",
      sim: "更多仿真",
      langLabel: "语言"
    },
    hero: {
      title: "FR3C 工业具身操作演示",
      lead: "面向工业无人机产线上下料场景，我们在同一台六轴 FR3C 机械臂、三指灵巧手与单腕相机上验证了两套方案：Fast-RUA 通过视觉定位与几何轨迹规划连续跑通四段装配（P1–P4）；π0.5 + RTC 先由 Unity 迁移至 MuJoCo 批量生成训练数据并微调单腕策略，再结合 RTC 实时控制实现真机闭环抓放（P1）。下方左列为真机实拍，右列为同任务 MuJoCo 仿真。"
    },
    stageStripLabel: "产线四阶段业务流程 P1 至 P4",
    demo: {
      playAria: "播放视频",
      chaptersBtn: "放大 / 章节"
    },
    simSection: {
      title: "更多 MuJoCo 仿真演示",
      lead: "腕部第一视角、多随机种子闭环验证与全工位俯视回放，点击封面即可播放与倍速查看。"
    },
    player: {
      realTime: "1× 原速",
      fastForward: "倍速播放",
      close: "关闭",
      chapters: "章节跳转",
      speed: "倍速"
    },
    footer: {
      summary: "FR3C 具身操作演示 · Fast-RUA 与 π0.5 + RTC",
      backTop: "回到顶部 ↑"
    }
  },
  en: {
    meta: {
      title: "FR3C Embodied Manipulation | Fast-RUA & π0.5 + RTC",
      description:
        "Real-robot and MuJoCo simulation demos for Fast-RUA four-stage assembly and π0.5 + RTC closed-loop drone transfer on FR3C."
    },
    nav: {
      brand: "FR3C Embodied",
      brandSub: "Fast-RUA · π0.5 + RTC",
      demos: "Real vs. Sim",
      sim: "More Simulation",
      langLabel: "Language"
    },
    hero: {
      title: "FR3C Embodied Manipulation",
      lead: "On one six-axis FR3C arm with a three-finger hand and a single wrist camera, we validate two industrial pipelines for a drone assembly cell: Fast-RUA runs the full four-stage cycle (P1–P4) via visual-geometric planning, while π0.5 + RTC migrates the cell from Unity to MuJoCo to generate training data, fine-tunes a single-wrist policy, and deploys closed-loop real-robot P1 transfer with Real-Time Chunking. Real robot on the left, matched MuJoCo simulation on the right."
    },
    stageStripLabel: "Four-stage workflow P1 to P4",
    demo: {
      playAria: "Play video",
      chaptersBtn: "Expand / Chapters"
    },
    simSection: {
      title: "More MuJoCo Simulations",
      lead: "Synchronized wrist view, additional closed-loop random seeds, and an overhead view of all four stations."
    },
    player: {
      realTime: "1× Real-time",
      fastForward: "Fast-forward",
      close: "Close",
      chapters: "Chapters",
      speed: "Speed"
    },
    footer: {
      summary: "FR3C Embodied Manipulation Showcase · Fast-RUA & π0.5 + RTC",
      backTop: "Back to top ↑"
    }
  }
};

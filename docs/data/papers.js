window.CWM_META = {
  repoUrl: "https://github.com/kj-chen666/Awesome-Code-World-Models",
  updatedAt: "2026-12-11"
};

window.CWM_PAPERS = [
  // ===================== CORE PARADIGM: CODE WORLD MODELS & SURVEY (34) =====================
  {
    id: "codev",
    name: "CodeV",
    title: "CodeV: Taming Video Generation via Agentic Coding",
    venue: "arXiv 26.12",
    date: "2026-12-04",
    category: "core",
    subcategory: "Code World Models",
    stars: 48,
    repo: "robingg1/CodeV",
    summary: "腾讯 Online Video BU 提出分层 Agentic Coding 管线，借助 Three.js 构建并校验白模/粘土 3D 时空代理，再由微调 MiniMax-H3 通用代理渲染器合成高保真视频，同步发布 CodeVid-Bench。",
    cover: "assets/covers/codev.svg",
    links: {
      paper: "https://arxiv.org/abs/2612.07890",
      code: "https://github.com/robingg1/CodeV",
      project: "https://codev-project.github.io/"
    }
  },
  {
    id: "vidu-s3",
    name: "Vidu S3",
    title: "Vidu S3: Real-Time Interaction, Editing, and Code-Driven Gaming",
    venue: "arXiv 26.12",
    date: "2026-12-04",
    category: "core",
    subcategory: "Code World Models",
    stars: 1200,
    repo: "shengshu-ai/Vidu-S3",
    summary: "生数科技与清华大学推出实时流式 MoE 视频生成架构，其中 Vidu S3-Game 由 Coding Agent 实时编写更新可执行游戏代码，流式视频模型同步渲染多风格及双目立体交互画面。",
    cover: "assets/covers/vidu-s3.svg",
    links: {
      paper: "https://arxiv.org/abs/2612.05429",
      code: "https://github.com/shengshu-ai/Vidu-S3",
      model: "https://huggingface.co/GensPI/Vidu-S3"
    }
  },
  {
    id: "awakenwm",
    name: "AwakenWM",
    title: "AwakenWM: Scaling Video World Models by Eliciting Broad Visual Dynamics",
    venue: "arXiv 26.12",
    date: "2026-12-04",
    category: "core",
    subcategory: "Code World Models",
    stars: null,
    repo: "WWWsy03/AwakenWM",
    summary: "北大、ByteDance 与 CUHK 提出 Broad-to-Precise (B2P) 训练框架和 World-Oriented Agentic Data Engine (W-ADE)，借助智能体数据引擎激发广泛视觉动力学先验以扩展交互视频世界模型。",
    cover: "assets/covers/awakenwm.svg",
    links: {
      paper: "https://arxiv.org/abs/2612.05175",
      code: "https://github.com/WWWsy03/AwakenWM"
    }
  },
  {
    id: "driveblox",
    name: "DriveBlox",
    title: "DriveBlox: Driving Video Generation from Code-Defined Blocks World with Instance-Level Memory",
    venue: "arXiv 26.12",
    date: "2026-12-02",
    category: "core",
    subcategory: "Code World Models",
    stars: null,
    repo: null,
    summary: "闭环 Coding Agent 从单图或视频构建可控的“code-defined blocks world”精确规划交通实例运动与自车轨迹，结合实例级 KV Cache 驱动视频扩散模型长程写实渲染。",
    cover: "assets/covers/driveblox.svg",
    links: {
      paper: "https://arxiv.org/abs/2612.04169",
      project: "https://minseop-kwak.github.io/DriveBlox/"
    }
  },
  {
    id: "unboundrun",
    name: "UnboundRun",
    title: "UnboundRun: Real-Time Endless Parkour Worlds with 3D Visibility-Guided Memory",
    venue: "arXiv 26.12",
    date: "2026-12-02",
    category: "core",
    subcategory: "Code World Models",
    stars: null,
    repo: "YeyingLab/UnboundRun",
    summary: "YeyingLab 结合 Agent 引导的跑酷赛道扩展、白盒低模条件的 2-step 因果渲染器与基于精确引擎几何的免训练 3D 可见性引导记忆机制，实现 40 FPS 实时无尽交互生成。",
    cover: "assets/covers/unboundrun.svg",
    links: {
      paper: "https://arxiv.org/abs/2612.02942",
      code: "https://github.com/YeyingLab/UnboundRun",
      model: "https://huggingface.co/YeyingLab/UnboundRun"
    }
  },
  {
    id: "fastcwm",
    name: "FastCWM",
    title: "FastCWM: Streaming Code World Models That Learn from Their Own Renders",
    venue: "arXiv 26.12",
    date: "2026-12-01",
    category: "core",
    subcategory: "Code World Models",
    stars: null,
    repo: null,
    summary: "提出按 17 帧因果 chunk 同步的流式代码世界模型，支持在数秒内中途响应用户编辑而无需重算历史前缀，并让代码策略从自身渲染反馈中闭环学习。",
    cover: "assets/covers/fastcwm.jpg",
    links: {
      paper: "https://arxiv.org/abs/2612.01144"
    }
  },
  {
    id: "proxycam",
    name: "ProxyCam",
    title: "ProxyCam: Extreme-View Video Reshooting with Proxy Representation",
    venue: "arXiv 26.12",
    date: "2026-12-01",
    category: "core",
    subcategory: "Code World Models",
    stars: null,
    repo: "SeonggwanKo/ProxyCam",
    summary: "无需稠密场景重建，利用多模态大模型构建粗粒度动态 3D 原语代理与源/目标相机轨迹条件，通过 LoRA 微调视频扩散模型实现极端视角切换与遮挡区域一致生成。",
    cover: "assets/covers/proxycam.svg",
    links: {
      paper: "https://arxiv.org/abs/2612.00794",
      code: "https://github.com/SeonggwanKo/ProxyCam",
      project: "https://seonggwanko.github.io/projects/proxycam/",
      model: "https://huggingface.co/sgko1/proxycam"
    }
  },
  {
    id: "genrender-survey",
    name: "Generative Renderers Survey",
    title: "Video Models as Generative Renderers: Foundations, Interfaces, Systems, and Beyond",
    venue: "arXiv 26.12",
    date: "2026-11-30",
    category: "core",
    subcategory: "Survey & Foundations",
    stars: 116,
    repo: "GenRender-Hub/Awesome-Generative-Renderers",
    summary: "82 页系统综述（梳理 340+ 文献与 72 个系统），提出 Specification Ladder 界定视频模型向可编程生成式渲染器的范式跃迁，涵盖预固定与流式世界状态代理接口。",
    cover: "assets/covers/genrender-survey.svg",
    links: {
      paper: "https://arxiv.org/abs/2612.02428",
      code: "https://github.com/GenRender-Hub/Awesome-Generative-Renderers",
      project: "https://genrender-hub.github.io/"
    }
  },
  {
    id: "navcwm",
    name: "NavCWM",
    title: "Navigation Code World Model: Decoupling Semantic Path Planning from Visual Rendering",
    venue: "arXiv 26.11",
    date: "2026-11-30",
    category: "core",
    subcategory: "Code World Models",
    stars: null,
    repo: null,
    summary: "面向具身导航的免训练代码世界模型框架，用可执行 3D 场景代码解耦语义路径规划，通过结构化代理渲染驱动冻结视频生成模型或 3DGS 完成视觉合成。",
    cover: "assets/covers/navcwm.svg",
    links: {
      paper: "https://arxiv.org/abs/2611.41729",
      project: "https://chenhongjin811.github.io/NavCWM/"
    }
  },
  {
    id: "statestream",
    name: "StateStream",
    title: "StateStream: Agentic World-State Reasoning and Control for Interactive Long Video Generation",
    venue: "arXiv 26.11",
    date: "2026-11-30",
    category: "core",
    subcategory: "Code World Models",
    stars: null,
    repo: null,
    summary: "在冻结视频生成器上构建持久化状态程序、状态引导记忆控制与反馈执行机制，无需针对任务微调即可实现交互式长视频中的因果推理与状态保持。",
    cover: "assets/covers/statestream.svg",
    links: {
      paper: "https://arxiv.org/abs/2611.40451",
      project: "https://colezwhy.github.io/statestream-page/"
    }
  },
  {
    id: "videorsi",
    name: "VideoRSI",
    title: "VideoRSI: Verifiable Self-Improvement for Code-to-Video Generation",
    venue: "arXiv 26.11",
    date: "2026-11-27",
    category: "core",
    subcategory: "Code World Models",
    stars: null,
    repo: null,
    summary: "针对“LLM 编写 3D 场景程序 + 视频模型写实渲染”范式，在程序执行层维护统一 4D 物体与相机状态并校验时空约束，实现可验证的自迭代提升。",
    cover: "assets/covers/video-rs.jpg",
    links: {
      paper: "https://arxiv.org/abs/2611.38151"
    }
  },
  {
    id: "mundo",
    name: "Mundo",
    title: "Mundo: Towards Customizable World Models",
    venue: "arXiv 26.11",
    date: "2026-11-27",
    category: "core",
    subcategory: "Code World Models",
    stars: 334,
    repo: "Luo-Yihang/Mundo",
    summary: "VLM Agent 从上下文视图恢复物体布局与物理属性并编写可执行场景程序，模拟物理交互后渲染粗几何 Proxy 帧引导视频模型生成细节。",
    cover: "assets/covers/mundo.jpg",
    links: {
      paper: "https://arxiv.org/abs/2611.37932",
      code: "https://github.com/Luo-Yihang/Mundo",
      project: "https://mundo-world-model.github.io/",
      blog: "https://huggingface.co/blog/Luo-Yihang/mundo-world-model"
    }
  },
  {
    id: "memorenderer",
    name: "MemoRenderer",
    title: "MemoRenderer: Code-Driven Generative World Rendering with Geometry-Aligned Memory",
    venue: "arXiv 26.11",
    date: "2026-11-27",
    category: "core",
    subcategory: "Code World Models",
    stars: 1,
    repo: "DanTargaryen/MemoRenderer",
    summary: "利用引擎 Normal/Instance Map 与 WCM/CCM 建立几何对齐的实例级持久视觉记忆库，解决代码驱动世界模型长程跨视角外观漂移，附带 CodeMemBench。",
    cover: "assets/covers/memorenderer.jpg",
    links: {
      paper: "https://arxiv.org/abs/2611.37359",
      code: "https://github.com/DanTargaryen/MemoRenderer",
      project: "https://dantargaryen.github.io/memorenderer-project-page/"
    }
  },
  {
    id: "enrealworld",
    name: "EnRealWorld",
    title: "EnRealWorld: 4D World Creation as Agentic Engineering",
    venue: "arXiv 26.11",
    date: "2026-11-26",
    category: "core",
    subcategory: "Code World Models",
    stars: 13,
    repo: "ZihanGuo1024/EnRealWorld",
    summary: "将可执行 4D 交互世界构建形式化为 Manager–Engineer–Researcher 多智能体工程闭环，通过主动干预探测修复物理与动态失效。",
    cover: "assets/covers/enrealworld.jpg",
    links: {
      paper: "https://arxiv.org/abs/2611.36327",
      code: "https://github.com/ZihanGuo1024/EnRealWorld",
      project: "https://zihanguo1024.github.io/EnRealWorld/"
    }
  },
  {
    id: "maliang",
    name: "MaLiang",
    title: "MaLiang: Painting Playable Game Worlds from Numbers",
    venue: "arXiv 26.11",
    date: "2026-11-26",
    category: "core",
    subcategory: "Code World Models",
    stars: 7,
    repo: "YeyingLab/MaLiang",
    summary: "以代码实时写入的逐像素整数状态图（Numerical Canvas）代替渲染低模代理，用轻量类别池化编码器直接驱动蒸馏因果 DiT 以 22 FPS 实时渲染。",
    cover: "assets/covers/maliang.jpg",
    links: {
      paper: "https://arxiv.org/abs/2611.35782",
      code: "https://github.com/YeyingLab/MaLiang",
      project: "https://yeyinglab.github.io/MaLiang/"
    }
  },
  {
    id: "videocos",
    name: "VideoCoS",
    title: "VideoCoS: When Do Executable World States Help Video Reasoning and Generation?",
    venue: "arXiv 26.11",
    date: "2026-11-26",
    category: "core",
    subcategory: "Code World Models",
    stars: 2,
    repo: "Yui010206/VideoCoS-code",
    summary: "将视频推理与生成统一为对可执行 Blender 代码世界状态的“读/写”操作，系统界定代码结构状态与扩散写实渲染的互补边界。",
    cover: "assets/covers/videocos.jpg",
    links: {
      paper: "https://arxiv.org/abs/2611.35375",
      code: "https://github.com/Yui010206/VideoCoS-code",
      project: "https://videocos.github.io/"
    }
  },
  {
    id: "neurco",
    name: "NeurCo",
    title: "Neural Rendering Compiler: Generative Video Models as Programmable Renderers",
    venue: "arXiv 26.11",
    date: "2026-11-25",
    category: "core",
    subcategory: "Code World Models",
    stars: 5,
    repo: "OpenRaiser/NeurCo",
    summary: "将冻结视频模型视作可编程神经渲染器，自动探测构建能力手册并将物体/约束/事件/相机中间表示编译为最优执行策略，提出 VComBench。",
    cover: "assets/covers/neurco.jpg",
    links: {
      paper: "https://arxiv.org/abs/2611.34680",
      code: "https://github.com/OpenRaiser/NeurCo",
      project: "https://openraiser.github.io/NeurCo"
    }
  },
  {
    id: "demofoundry",
    name: "DemoFoundry",
    title: "DemoFoundry: Toward Scalable Photorealistic Robot Data with Coding Agents and Generative Rendering",
    venue: "arXiv 26.11",
    date: "2026-11-25",
    category: "core",
    subcategory: "Code World Models",
    stars: 14,
    repo: "RobbinW/DemoFoundry",
    summary: "Coding Agent 重建几何并编写控制程序在物理仿真中输出对齐的 Proxy 视频与动作标签，由生成式渲染器转化为逼真的机器人训练演示。",
    cover: "assets/covers/demofoundry.jpg",
    links: {
      paper: "https://arxiv.org/abs/2611.34671",
      code: "https://github.com/RobbinW/DemoFoundry",
      project: "https://robbinw.github.io/DemoFoundry-Web/"
    }
  },
  {
    id: "m2r",
    name: "M2R",
    title: "A Mesh to Remember: Persistent Appearance for Interactive Video Worlds",
    venue: "arXiv 26.11",
    date: "2026-11-24",
    category: "core",
    subcategory: "Code World Models",
    stars: null,
    repo: null,
    summary: "720p@40FPS 实时因果视频渲染器，将外观特征绑定于 3D Mesh 表面局部坐标系，随物体运动与重访光栅化检索，支持零样本迁移到 Coding Agent 世界。",
    cover: "assets/covers/m2r.jpg",
    links: {
      paper: "https://arxiv.org/abs/2611.32445",
      project: "https://research.nvidia.com/labs/sil/projects/m2r/"
    }
  },
  {
    id: "paintress",
    name: "Paintress (Eidetic CWM)",
    title: "Eidetic Code World Model",
    venue: "arXiv 26.11",
    date: "2026-11-21",
    category: "core",
    subcategory: "Code World Models",
    stars: null,
    repo: null,
    summary: "将可执行几何代理与独立参数化的 3D 高斯外观记忆耦合在同一量纲坐标系下，读写分离消除重访外观漂移，附带 Expedition-33 基准。",
    cover: "assets/covers/paintress.jpg",
    links: {
      paper: "https://arxiv.org/abs/2611.28878",
      project: "https://gabrielinger.github.io/Eidetic-Code-World-Model/"
    }
  },
  {
    id: "contextrenderer",
    name: "ContextRenderer",
    title: "ContextRenderer: Dynamic-Context Video Generation for Interactive Game Worlds",
    venue: "arXiv 26.11",
    date: "2026-11-19",
    category: "core",
    subcategory: "Code World Models",
    stars: null,
    repo: null,
    summary: "面向交互式游戏世界的动态上下文自回归视频扩散渲染框架，着力提升跨代理表示与动态场景演化下的视觉连贯性。",
    cover: "assets/covers/contextrenderer.svg",
    links: {
      paper: "https://arxiv.org/abs/2611.25838",
      project: "https://rainzor.github.io/contextrenderer/"
    }
  },
  {
    id: "worldruler",
    name: "WorldRuler",
    title: "WorldRuler: Interactive World Modeling under Configurable Rules",
    venue: "arXiv 26.11",
    date: "2026-11-18",
    category: "core",
    subcategory: "Code World Models",
    stars: 15,
    repo: "AlayaLab/WorldRuler",
    summary: "通过可执行 3D 规则图闭环连接规则执行、视频生成与感知反馈，支持规则状态持久化存读档、动态实体绑定与属性替换。",
    cover: "assets/covers/worldruler.jpg",
    links: {
      paper: "https://arxiv.org/abs/2611.24869",
      code: "https://github.com/AlayaLab/WorldRuler",
      project: "https://alaya-lab.github.io/WorldRuler"
    }
  },
  {
    id: "cwm2",
    name: "Code World Model 2.0",
    title: "Code World Model 2.0: Towards Infinite Controllable Video Generation",
    venue: "arXiv 26.11",
    date: "2026-11-17",
    category: "core",
    subcategory: "Code World Models",
    stars: 532,
    repo: "inclusionAI/CodeWorldModel",
    summary: "提出 Invoker-Render 与 Progressive Forcing，兼容多粒度结构 Proxy 输入并支持 4 步因果流式渲染，实现 30 分钟级无漂移无限长程可控生成。",
    cover: "assets/covers/cwm2.jpg",
    links: {
      paper: "https://arxiv.org/abs/2611.22925",
      code: "https://github.com/inclusionAI/CodeWorldModel"
    }
  },
  {
    id: "gamewm",
    name: "GameWM",
    title: "GameWM: Toward Next-Generation Video Games with Interaction-Centric World Models",
    venue: "arXiv 26.11",
    date: "2026-11-14",
    category: "core",
    subcategory: "Code World Models",
    stars: 24,
    repo: "hebing-sjtu/GameWM",
    summary: "确立轻量引擎确定性处理规则/状态/镜头、5B–33B 视频模型（Wan2.2 / MiniMax-H3）负责交互渲染的新一代游戏世界模型分工架构。",
    cover: "assets/covers/gamewm.jpg",
    links: {
      paper: "https://arxiv.org/abs/2611.19247",
      code: "https://github.com/hebing-sjtu/GameWM",
      project: "https://game-world-model.github.io/",
      model: "https://huggingface.co/binghe-sjtu/GameWM"
    }
  },
  {
    id: "cocode-world",
    name: "CoCode-World",
    title: "CoCode-World: Shared 3D Proxy Representation for Multi-Player World Models",
    venue: "arXiv 26.11",
    date: "2026-11-11",
    category: "core",
    subcategory: "Code World Models",
    stars: 1,
    repo: "IApple233/CoCode-World",
    summary: "面向多人交互世界模型的共享 3D Proxy 框架，让不同视角与遮挡条件下的多名玩家观测在共享实体几何与外观上保持一致。",
    cover: "assets/covers/cocode-world.jpg",
    links: {
      paper: "https://arxiv.org/abs/2611.15602",
      code: "https://github.com/IApple233/CoCode-World",
      project: "https://iapple233.github.io/CCW/"
    }
  },
  {
    id: "anygamerenderer",
    name: "AnyGameRenderer",
    title: "AnyGameRenderer: Entity-Consistent Generative Rendering Across Games and an Entity-Level Benchmark",
    venue: "arXiv 26.10",
    date: "2026-10-22",
    category: "core",
    subcategory: "Code World Models",
    stars: 57,
    repo: "AlayaLab/AnyGameRenderer",
    summary: "基于 MiniMax-H3（33B）LoRA 的跨品类游戏通用神经渲染器，可将 Agent 编写的灰盒/线框程序美术渲染为实体一致的高保真多风格画面。",
    cover: "assets/covers/anygamerenderer.jpg",
    links: {
      paper: "https://arxiv.org/abs/2610.31466",
      code: "https://github.com/AlayaLab/AnyGameRenderer",
      project: "https://alaya-lab.github.io/AnyGameRenderer/",
      model: "https://huggingface.co/AlayaLab/AnyGameRenderer"
    }
  },
  {
    id: "solarrenderer",
    name: "SolarRenderer",
    title: "SolarRenderer: Few-Step Generative Reference Rendering",
    venue: "arXiv 26.10",
    date: "2026-10-20",
    category: "core",
    subcategory: "Code World Models",
    stars: 442,
    repo: "Enderfga/SolarRenderer",
    summary: "基于冻结 MiniMax-H3（33B）+ 轻量控制 LoRA 实现 4 步少步生成式参考渲染，可将任意灰盒/语义/深度/手绘结构视频转为高保真流式视频。",
    cover: "assets/covers/solarrenderer.jpg",
    links: {
      paper: "https://arxiv.org/abs/2610.28630",
      code: "https://github.com/Enderfga/SolarRenderer",
      project: "https://enderfga.cn/SolarRenderer"
    }
  },
  {
    id: "matrix-game-4",
    name: "Matrix-Game 4.0",
    title: "Matrix-Game 4.0: Harnessing Video Models for Real-Time Playable Game Worlds",
    venue: "arXiv 26.10",
    date: "2026-10-20",
    category: "core",
    subcategory: "Code World Models",
    stars: 3100,
    repo: "SkyworkAI/Matrix-Game",
    summary: "轻量可执行引擎维护物理规则并输出低模 RGB Proxy，蒸馏 Wan2.2 因果视频渲染器以 480p@60FPS 实时渲染，并支持 Coding Agent 自然语言改图改逻辑。",
    cover: "assets/covers/matrix-game-4.jpg",
    links: {
      paper: "https://arxiv.org/abs/2610.27999",
      code: "https://github.com/SkyworkAI/Matrix-Game",
      project: "https://matrix-game-v4-0.github.io/page/"
    }
  },
  {
    id: "state-world-models",
    name: "State World Models",
    title: "State World Models: Execute the Rules, Generate the Pixels",
    venue: "arXiv 26.10",
    date: "2026-10-19",
    category: "core",
    subcategory: "Code World Models",
    stars: 27,
    repo: "Zhangyr2022/StateWorldModel",
    summary: "提出 Stateful Harness 先显式执行规则并更新隐藏世界状态，再交由冻结视频模型渲染既定结果，配套反事实基准 WorldState-Bench。",
    cover: "assets/covers/state-world-models.jpg",
    links: {
      paper: "https://arxiv.org/abs/2610.26811",
      code: "https://github.com/Zhangyr2022/StateWorldModel",
      project: "https://ivg-yanranzhang.github.io/StateWorldModel/"
    }
  },
  {
    id: "edenlive",
    name: "EdenLive",
    title: "EdenLive: Real-Time Generative Rendering for Interactive Worlds from Any Visual Reference",
    venue: "Tech Report 26.10",
    date: "2026-10-15",
    category: "core",
    subcategory: "Code World Models",
    stars: 482,
    repo: "VAST-AI-Research/EdenLive",
    summary: "VAST AI 开源的 5B/14B 实时神经渲染器，单卡 720p@24+FPS 将 3D 灰盒、法线或任意参考视频流式渲染为写实交互世界。",
    cover: "assets/covers/edenlive.jpg",
    links: {
      paper: "https://assets.vast-eden.ai/assets/edenlive/EdenLive-tech-report.pdf",
      code: "https://github.com/VAST-AI-Research/EdenLive",
      project: "https://vast-eden.ai/?p=edenlive",
      model: "https://huggingface.co/VAST-AI/EdenLive"
    }
  },
  {
    id: "agentgarten",
    name: "AgentGarten",
    title: "AgentGarten: Code Worlds for Evolving Agents",
    venue: "arXiv 26.10",
    date: "2026-10-08",
    category: "core",
    subcategory: "Code World Models",
    stars: 240,
    repo: "MirroS-Lab/AgentGarten",
    summary: "坚持“Code owns rules, Renderer owns pixels”理念，提出 Adversarial Forcing 训练共享神经渲染器，并让智能体通过 Playbook 持续演化。",
    cover: "assets/covers/agentgarten.jpg",
    links: {
      paper: "https://arxiv.org/abs/2610.12374",
      code: "https://github.com/MirroS-Lab/AgentGarten",
      project: "https://mirros-lab.github.io/agent-garten"
    }
  },
  {
    id: "coder",
    name: "CoDeR",
    title: "Code Plans, Diffusion Renders: Open-Ended Generative World Modeling",
    venue: "arXiv 26.09",
    date: "2026-09-22",
    category: "core",
    subcategory: "Code World Models",
    stars: null,
    repo: null,
    summary: "多角色智能体协作以代码显式构造可执行世界规则与演化动力学，再交由扩散视频模型进行视觉实现，支持长程记忆与多智能体自主演化。",
    cover: "assets/covers/coder.jpg",
    links: {
      paper: "https://arxiv.org/abs/2609.26458",
      project: "https://becauseimbatman0.github.io/CoDeR"
    }
  },
  {
    id: "cwm",
    name: "Code World Model",
    title: "Code World Model: Coding Agent as World Brain",
    venue: "arXiv 26.08",
    date: "2026-08-26",
    category: "core",
    subcategory: "Code World Models",
    stars: 609,
    repo: "buaacyw/code-world-model",
    summary: "视觉 Code World Model 奠基工作：以 Coding Agent 作为 World Brain 维护可执行持久化状态，编译为时空 Proxy 引导视频模型渲染。",
    cover: "assets/covers/cwm.jpg",
    links: {
      paper: "https://arxiv.org/abs/2608.25927",
      code: "https://github.com/buaacyw/code-world-model"
    }
  },
  {
    id: "streamrender-h3",
    name: "StreamRender-H3",
    title: "StreamRender-H3: Interactive Coding Worlds with Real-time Streaming Diffusion Render",
    venue: "NVIDIA Research 26",
    date: "2026-08-01",
    category: "core",
    subcategory: "Code World Models",
    stars: null,
    repo: null,
    summary: "NVIDIA Research 基于 Sol-Engine 推出的两步流式 MiniMax-H3 实时渲染器，由代码游戏引擎维护世界状态、扩散模型实时流式绘制画面。",
    cover: "assets/covers/streamrender-h3.jpg",
    links: {
      blog: "https://nvlabs.github.io/Sana/Sol-Engine/StreamRender-H3/",
      code: "https://github.com/NVlabs/Sana/tree/sol-engine/models/streamrender_h3",
      model: "https://huggingface.co/yitongl/StreamRender-H3"
    }
  },

  // ===================== DATASETS & BENCHMARKS (21) =====================
  {
    id: "worldrender",
    name: "WorldRender",
    title: "WorldRender: A Multi-Modal and Multi-Fidelity Dataset for Proxy-Conditioned World Modeling",
    venue: "arXiv 26.12",
    date: "2026-12-07",
    category: "benchmarks",
    subcategory: "Datasets & Benchmarks",
    stars: 109,
    repo: "TencentARC/WorldRender",
    summary: "Tencent ARC 等发布多模态多保真度代理世界建模数据集与重访记忆基准，配对 RGB 视频与三级 LOD 彩色/白模 3D Proxy 及深度/法线/光流/材质缓冲，并提出几何引导记忆机制。",
    cover: "assets/covers/worldrender.svg",
    links: {
      paper: "https://arxiv.org/abs/2612.11702",
      code: "https://github.com/TencentARC/WorldRender",
      project: "https://luocfprime.github.io/WorldRender/"
    }
  },
  {
    id: "previsworld",
    name: "PrevisWorld",
    title: "PrevisWorld: Benchmarking Agentic Video Creation through Multi-Level 3D Previsualization",
    venue: "arXiv 26.12",
    date: "2026-12-01",
    category: "benchmarks",
    subcategory: "Benchmarks",
    stars: 3,
    repo: "PrevisWorld/PrevisWorld",
    summary: "包含 615 项任务，面向“Blender 三级抽象 3D 预演（Blockout / Structured / Detailed）→ 代理转视频 → 成片质量”全链路评测 8 个代码智能体与 6 个全参考视频模型。",
    cover: "assets/covers/previsworld.jpg",
    links: {
      paper: "https://arxiv.org/abs/2612.02018",
      code: "https://github.com/PrevisWorld/PrevisWorld",
      project: "https://previsworld.github.io/"
    }
  },
  {
    id: "frontiervideobench",
    name: "FrontierVideo",
    title: "FrontierVideo: Benchmarking Coding Agents for Professional Video Production",
    venue: "arXiv 26.11",
    date: "2026-11-29",
    category: "benchmarks",
    subcategory: "Benchmarks",
    stars: 250,
    repo: "FrontierVideo/FrontierVideo",
    summary: "包含 100 项专业级视频制作任务（视觉复刻、素材剪辑、运动融合、3D 运镜与剧本实现），系统评测 Coding Agent 编写可执行代码生产视频的能力。",
    cover: "assets/covers/frontiervideobench.jpg",
    links: {
      paper: "https://arxiv.org/abs/2611.39988",
      code: "https://github.com/FrontierVideo/FrontierVideo",
      project: "https://frontiervideo.github.io/",
      dataset: "https://huggingface.co/datasets/FrontierVideo/frontiervideo-media-public"
    }
  },
  {
    id: "aaaworld",
    name: "AAAWorld",
    title: "AAAWorld: How Far Are We From Generating AAA Games With a Single Prompt?",
    venue: "arXiv 26.11",
    date: "2026-11-28",
    category: "benchmarks",
    subcategory: "Benchmarks",
    stars: 35,
    repo: "InfRec-Cardinal/AAAWorld",
    summary: "覆盖 15 个大类、42 个子类共 1,001 款交互式 Three.js/OpenCode 游戏基准，引入 Play-Before-Judge 协议与 Game Reviewer Agent 评估单提示词代码构建 3D 世界的空间推理与可玩性。",
    cover: "assets/covers/aaaworld.svg",
    links: {
      paper: "https://arxiv.org/abs/2611.38800",
      code: "https://github.com/InfRec-Cardinal/AAAWorld",
      project: "https://bench.cardinal-agi.com/aaaworld"
    }
  },
  {
    id: "habi-12k",
    name: "HABI-12K",
    title: "HABI-12K: A Synthetic Indoor World Dataset",
    venue: "arXiv 26.11",
    date: "2026-11-27",
    category: "benchmarks",
    subcategory: "Datasets",
    stars: 14,
    repo: "Inception3D/HABI-12K",
    summary: "统一转为 Blender 格式的 12,081 个室内 3D 世界与 216 万帧带深度/法线/位姿全景渲染数据，采用 Agent-in-the-loop 修复与轨迹规划。",
    cover: "assets/covers/habi-12k.jpg",
    links: {
      paper: "https://arxiv.org/abs/2611.37118",
      code: "https://github.com/Inception3D/HABI-12K",
      project: "https://sibo2rr.github.io/HABI-12K",
      dataset: "https://huggingface.co/datasets/Inception3D/HABI-12K"
    }
  },
  {
    id: "reelcodebench",
    name: "ReelCodeBench",
    title: "ReelCodeBench: Can Frontier LLMs Edit What They Rebuild?",
    venue: "arXiv 26.11",
    date: "2026-11-26",
    category: "benchmarks",
    subcategory: "Benchmarks",
    stars: 0,
    repo: "mrakas/reelcode",
    summary: "代码驱动视频重建与可编辑性基准（420 个 HTML/SVG/Canvas/Three.js 视频、844 项时空外观编辑任务），系统评测前沿代码与扩散模型。",
    cover: "assets/covers/reelcodebench.jpg",
    links: {
      paper: "https://arxiv.org/abs/2611.36565",
      code: "https://github.com/mrakas/reelcode",
      project: "https://mrakas.github.io/reelcode",
      dataset: "https://huggingface.co/datasets/marcuskwan/ReelCodeBench"
    }
  },
  {
    id: "blenderfacebench",
    name: "BlenderFaceBench",
    title: "BlenderFaceBench: Evaluating Multimodal Coding Agents on Interactive Fine-Grained 3D Head Reconstruction",
    venue: "arXiv 26.11",
    date: "2026-11-26",
    category: "benchmarks",
    subcategory: "Benchmarks",
    stars: null,
    repo: null,
    summary: "基于 130 个规范化 3D 头部网格，评测多模态 Coding Agent 通过编写与迭代修订 Blender Python 代码完成细粒度几何重建的能力。",
    cover: "assets/covers/blenderfacebench.jpg",
    links: {
      paper: "https://arxiv.org/abs/2611.36353",
      project: "https://blenderfacebench.github.io",
      dataset: "https://huggingface.co/datasets/VectorZhao/BlenderFaceBench"
    }
  },
  {
    id: "reworldbench",
    name: "ReWorldBench",
    title: "ReWorldBench: Evaluating Code-Based Reconstruction and Editing of Realistic 3D Scenes",
    venue: "arXiv 26.11",
    date: "2026-11-26",
    category: "benchmarks",
    subcategory: "Benchmarks",
    stars: null,
    repo: null,
    summary: "包含 50 个室内外场景、2,350 资产与 200 项重建/布局/编辑任务，全面评估 Coding Agent 编写 Blender 代码构建写实场景的能力。",
    cover: "assets/covers/reworldbench.jpg",
    links: {
      paper: "https://arxiv.org/abs/2611.36206"
    }
  },
  {
    id: "longwm-bench",
    name: "LongWM-Bench",
    title: "LongWM-Bench: Benchmarking Persistent and Navigable Worlds over Long-Horizon Interaction",
    venue: "arXiv 26.11",
    date: "2026-11-26",
    category: "benchmarks",
    subcategory: "Benchmarks",
    stars: 5,
    repo: "NJU-LINK/LongWM-Bench",
    summary: "300 项 60–180 秒长程交互任务，系统评估世界模型的持续可控性、延迟重访记忆保持以及物理与因果演化一致性。",
    cover: "assets/covers/longwm-bench.jpg",
    links: {
      paper: "https://arxiv.org/abs/2611.36088",
      code: "https://github.com/NJU-LINK/LongWM-Bench"
    }
  },
  {
    id: "proxygenbench",
    name: "ProxyGenBench",
    title: "ProxyGenBench: Benchmarking Proxy-Guided Video Generation",
    venue: "arXiv 26.11",
    date: "2026-11-25",
    category: "benchmarks",
    subcategory: "Benchmarks",
    stars: 12,
    repo: "2kxx/ProxyGenBench",
    summary: "面向 3D Blockout 等结构代理引导视频生成的专项基准（60 场景、312 用例），量化评测结构保持、细节补全与多模态属性绑定。",
    cover: "assets/covers/proxygenbench.jpg",
    links: {
      paper: "https://arxiv.org/abs/2611.34457",
      code: "https://github.com/2kxx/ProxyGenBench",
      project: "https://2kxx.github.io/ProxyGenBench/"
    }
  },
  {
    id: "asset4d-bench",
    name: "Asset4D-Bench",
    title: "Asset4D-Bench: Benchmarking Coding Agents for Editable 3D and 4D Reconstruction",
    venue: "arXiv 26.11",
    date: "2026-11-25",
    category: "benchmarks",
    subcategory: "Benchmarks",
    stars: null,
    repo: null,
    summary: "通过 114 种条件检验 Coding Agent 从图像/视频参考中恢复可编辑 3D/4D 物体运动轨迹与物理接触关系并交付 Blender 工程的能力。",
    cover: "assets/covers/asset4d-bench.jpg",
    links: {
      paper: "https://arxiv.org/abs/2611.33728"
    }
  },
  {
    id: "scenemembench",
    name: "SceneMemBench",
    title: "SceneMemBench: A Benchmark for Scene Memory in Interactive Video World Models",
    venue: "arXiv 26.11",
    date: "2026-11-24",
    category: "benchmarks",
    subcategory: "Benchmarks",
    stars: 0,
    repo: "Yuheng-Si/SceneMemBench",
    summary: "基于 33 个 Unreal Engine 场景与 600 条受控轨迹，区分评测交互式世界模型的“已见视角回溯”与“跨视角新视角场景恢复”。",
    cover: "assets/covers/scenemembench.jpg",
    links: {
      paper: "https://arxiv.org/abs/2611.31803",
      code: "https://github.com/Yuheng-Si/SceneMemBench",
      project: "https://yuheng-si.github.io/SceneMemBench/",
      dataset: "https://huggingface.co/datasets/scenemembench/SceneMemBench"
    }
  },
  {
    id: "3d-gamedev-arena",
    name: "3D GameDev Arena",
    title: "3D GameDev Arena: Benchmarking Coding Agents That Plan, Build, and Playtest extreme Long-Horizon Browser Games",
    venue: "arXiv 26.11",
    date: "2026-11-18",
    category: "benchmarks",
    subcategory: "Benchmarks",
    stars: null,
    repo: null,
    summary: "包含 14 个品类共 108 项从零构建 3D 浏览器游戏的超长程任务，从代码功能验收、智能体试玩测试与人类盲测偏好三层评测 Coding Agent。",
    cover: "assets/covers/3d-gamedev-arena.svg",
    links: {
      paper: "https://arxiv.org/abs/2611.24073"
    }
  },
  {
    id: "worlddraft",
    name: "WorldDraft",
    title: "WorldDraft: If Code Builds the World, Can Video Models Just Render It?",
    venue: "arXiv 26.11",
    date: "2026-11-12",
    category: "benchmarks",
    subcategory: "Benchmarks",
    stars: 21,
    repo: "KevinHuge/WorldDraft",
    summary: "覆盖 48 个可执行 4D 世界家族、432 组成对用例，系统检验视频生成模型作为程序化 4D 世界渲染器时的结构保持与外观对齐张力。",
    cover: "assets/covers/worlddraft.jpg",
    links: {
      paper: "https://arxiv.org/abs/2611.16217",
      code: "https://github.com/KevinHuge/WorldDraft",
      project: "https://haroldchen19.github.io/WorldDraft-site/"
    }
  },
  {
    id: "vibeprevisbench",
    name: "VibePrevisBench",
    title: "VibePrevisBench: Evaluating Agentic Coding for 4D Scene Generation in Blender",
    venue: "arXiv 26.11",
    date: "2026-11-12",
    category: "benchmarks",
    subcategory: "Benchmarks",
    stars: 23,
    repo: "vibeprevisbench/vibeprevisbench",
    summary: "KlingAI Research 推出的 4D 场景代码生成基准，系统评测 11 个前沿 Coding Agent 将文本与视觉创意编译为多镜头可执行 Blender 场景及 Proxy 视频以驱动下游视频生成的能力。",
    cover: "assets/covers/vibeprevisbench.svg",
    links: {
      paper: "https://arxiv.org/abs/2611.15789",
      code: "https://github.com/vibeprevisbench/vibeprevisbench"
    }
  },
  {
    id: "worldfoundry",
    name: "WorldFoundry",
    title: "WorldFoundry: Towards Unified Infrastructure for World Intelligence",
    venue: "arXiv 26.11",
    date: "2026-11-07",
    category: "benchmarks",
    subcategory: "Benchmarks",
    stars: 380,
    repo: "OpenEnvision/WorldFoundry",
    summary: "面向生成式世界模型、3D 系统与具身交互闭环的统一开源评测基础设施与标准化基准平台。",
    cover: "assets/covers/worldfoundry.jpg",
    links: {
      paper: "https://arxiv.org/abs/2611.10771",
      code: "https://github.com/OpenEnvision/WorldFoundry"
    }
  },
  {
    id: "frontier3dbench",
    name: "Frontier3DBench",
    title: "Frontier3DBench: Benchmarking Coding Agents for 3D Creation across Objects, Scenes, and Interactive Open Worlds",
    venue: "arXiv 26.11",
    date: "2026-11-06",
    category: "benchmarks",
    subcategory: "Benchmarks",
    stars: null,
    repo: "Einsia/Frontier3D",
    summary: "横跨 Blender 资产/场景编辑与 Unreal Engine 交互式开放世界代码构建，全面评估 Coding Agent 的可执行 3D 世界创作能力。",
    cover: "assets/covers/frontier3dbench.svg",
    links: {
      paper: "https://arxiv.org/abs/2611.09017",
      code: "https://github.com/Einsia/Frontier3D"
    }
  },
  {
    id: "blenderworld",
    name: "BlenderWorld",
    title: "BlenderWorld: Benchmarking Visual Agents for 3D Creation from Real-World References",
    venue: "arXiv 26.10",
    date: "2026-10-14",
    category: "benchmarks",
    subcategory: "Benchmarks",
    stars: 355,
    repo: "QwenLM/BlenderWorld",
    summary: "223 项真实参考（文/图/视频/规格）驱动的 Blender 3D 创作基准，通过多视角渲染与细粒度 Rubric 评测视觉 Coding Agent。",
    cover: "assets/covers/blenderworld.jpg",
    links: {
      paper: "https://arxiv.org/abs/2610.23986",
      code: "https://github.com/QwenLM/BlenderWorld"
    }
  },
  {
    id: "exeworldbench",
    name: "ExeWorldBench",
    title: "ExeWorldBench: Benchmarking Code-Based Executable 3D World Modeling",
    venue: "arXiv 26.10",
    date: "2026-10-10",
    category: "benchmarks",
    subcategory: "Benchmarks",
    stars: null,
    repo: null,
    summary: "从机械结构可执行性、组合可执行性到意图驱动可执行世界合成三个递进层级，系统评测代码化 3D 世界建模能力。",
    cover: "assets/covers/exeworldbench.jpg",
    links: {
      paper: "https://arxiv.org/abs/2610.15166"
    }
  },
  {
    id: "video2world",
    name: "Video2World",
    title: "Video2World: Benchmarking Coding Agents for Interactive World Modeling from Embodied Videos",
    venue: "arXiv 26.10",
    date: "2026-10-03",
    category: "benchmarks",
    subcategory: "Benchmarks",
    stars: 229,
    repo: "AetherLabsAI/Video2World",
    summary: "评测 Coding Agent 借助执行反馈将真实具身交互视频（机器人/人类演示）端到端自动转化为可执行交互式仿真环境的能力。",
    cover: "assets/covers/video2world.svg",
    links: {
      paper: "https://arxiv.org/abs/2610.04432",
      code: "https://github.com/AetherLabsAI/Video2World"
    }
  },
  {
    id: "prowbench",
    name: "PROWBench",
    title: "PROWBench: Do Video Models Render What the Program Specifies?",
    venue: "arXiv 26.10",
    date: "2026-10-01",
    category: "benchmarks",
    subcategory: "Benchmarks",
    stars: 0,
    repo: "alaya-lab/PROWBench",
    summary: "170 个程序化构建事件与 600 段代理视频，以可回放状态日志与逻辑-渲染对齐指标严格检验视频模型是否忠实于程序规格。",
    cover: "assets/covers/prowbench.jpg",
    links: {
      paper: "https://arxiv.org/abs/2610.02205",
      code: "https://github.com/alaya-lab/PROWBench"
    }
  },

  // ===================== EXTENDED DIRECTIONS (22) =====================
  {
    id: "spatialrt",
    name: "SpatialRT",
    title: "SpatialRT: Over 200x Acceleration for Photorealistic Embodied Simulation",
    venue: "arXiv 26.12",
    date: "2026-12-09",
    category: "extended",
    subcategory: "Executable 3D & Mesh",
    stars: 25,
    repo: "xkqin/SpatialRT",
    summary: "上海人工智能实验室 IPEC 推出纯 CUDA 渲染引擎与城市级交互环境 SpatialWorld，将物理引擎（UE5/Isaac Lab/MuJoCo）与视觉渲染彻底解耦，单卡支持 65,535 并发世界超百万 FPS。",
    cover: "assets/covers/spatialrt.svg",
    links: {
      paper: "https://arxiv.org/abs/2612.14607",
      code: "https://github.com/xkqin/SpatialRT"
    }
  },
  {
    id: "st-cwm",
    name: "ST-CWM",
    title: "From Editable Task Rules to Robot Videos: A Spatiotemporal Code World Model",
    venue: "arXiv 26.12",
    date: "2026-12-07",
    category: "extended",
    subcategory: "Code-Driven Video & Game",
    stars: null,
    repo: "AricLau07/ST-CWM-A-Spatiotemporal-Code-World-Mode",
    summary: "时空代码世界模型通过统一可编辑任务规则契约同步合成机器人控制、条件化视频生成并校验时空执行约束，借助未遮挡任务表面投影钳位冻结视频生成器隐变量，保证规则一致。",
    cover: "assets/covers/st-cwm.svg",
    links: {
      paper: "https://arxiv.org/abs/2612.10326",
      code: "https://github.com/AricLau07/ST-CWM-A-Spatiotemporal-Code-World-Mode"
    }
  },
  {
    id: "code-any-shape",
    name: "Code Any Shape",
    title: "Code Any Shape: Feedforward 3D Program Generation from a Single Image",
    venue: "arXiv 26.12",
    date: "2026-12-07",
    category: "extended",
    subcategory: "Executable 3D & Mesh",
    stars: 65,
    repo: "dyfcalid/code-any-shape",
    summary: "JHU/Stanford 等提出可在 Blender 原生执行的通用函数几何语言 GeoFunc，用 4B VLM 单次前向将单图直接编译为可编辑 3D 程序（推理成本降约 200×），开源 CAS-600K 与 CAS-Bench。",
    cover: "assets/covers/code-any-shape.svg",
    links: {
      paper: "https://arxiv.org/abs/2612.11712",
      code: "https://github.com/dyfcalid/code-any-shape",
      project: "https://dyfcalid.github.io/code-any-shape/"
    }
  },
  {
    id: "coding2anything",
    name: "Coding2Anything",
    title: "Coding2Anything: A Production Paradigm for Coding Agents in Interactive Worlds and Physical Control",
    venue: "arXiv 26.12",
    date: "2026-12-06",
    category: "extended",
    subcategory: "Code-Driven Video & Game",
    stars: 13,
    repo: "OpenDCAI/Coding2Anything",
    summary: "北京大学等系统总结 Coding Agent 以可执行代码为统一接口，面向交互式世界构建、媒体视频制作与物理控制等七大领域的生产范式。",
    cover: "assets/covers/coding2anything.svg",
    links: {
      paper: "https://arxiv.org/abs/2612.11844",
      code: "https://github.com/OpenDCAI/Coding2Anything"
    }
  },
  {
    id: "building-nyc-agents",
    name: "Building NYC with Agents",
    title: "Building New York City with Agents",
    venue: "arXiv 26.12",
    date: "2026-12-03",
    category: "extended",
    subcategory: "Executable 3D & Mesh",
    stars: null,
    repo: null,
    summary: "Stanford 与 Google Research/DeepMind 利用多模态接地与分层建筑 SDK 驱动 Coding Agent 重建曼哈顿中城等城区的可执行 3D 建筑程序，提出 Harness Evolving 蒸馏可复用技能库。",
    cover: "assets/covers/building-nyc-agents.svg",
    links: {
      paper: "https://arxiv.org/abs/2612.07444",
      project: "https://kyleleey.github.io/city_agent_web"
    }
  },
  {
    id: "proxy2policy",
    name: "Proxy2Policy",
    title: "Proxy2Policy: From a Single Image to Robot Policies via a Proxy Scene",
    venue: "arXiv 26.12",
    date: "2026-12-01",
    category: "extended",
    subcategory: "Code-Driven Video & Game",
    stars: null,
    repo: null,
    summary: "南方科技大学与三星提出将单张 RGB-D 演示合成解耦为两阶段：由 VLM Agent 在简化 3D 代理场景中完成交互轨迹与物理仿真，再交由视频生成模型渲染高保真视觉观测以训练策略。",
    cover: "assets/covers/proxy2policy.svg",
    links: {
      paper: "https://arxiv.org/abs/2612.00289"
    }
  },
  {
    id: "wrap",
    name: "WRAP",
    title: "WoRld As a Program: Programmable Spatial Reasoning for Multimodal LLMs",
    venue: "arXiv 26.11",
    date: "2026-11-30",
    category: "extended",
    subcategory: "Executable 3D & Mesh",
    stars: null,
    repo: null,
    summary: "将普通视频观测转化为可寻址、可执行的 3D 场景状态，通过 Grounded Variables 将视觉对象绑定至 3D 几何实体并执行确定性空间推理程序。",
    cover: "assets/covers/wrap.svg",
    links: {
      paper: "https://arxiv.org/abs/2611.40532"
    }
  },
  {
    id: "cinecoder",
    name: "CineCoder",
    title: "CineCoder: Training Visual Coding Agents via Agentic RL for Consistent Multi-Shot Video Generation",
    venue: "arXiv 26.11",
    date: "2026-11-29",
    category: "extended",
    subcategory: "Code-Driven Video & Game",
    stars: null,
    repo: null,
    summary: "在 Three.js 构建的 CineCoder-Env 中将有状态物体与空间布局锚定于可执行代码，经 SFT + GRPO 训练多模态编码智能体并送入草图对齐参考生视频管线。",
    cover: "assets/covers/cinecoder.svg",
    links: {
      paper: "https://arxiv.org/abs/2611.39699"
    }
  },
  {
    id: "solve-vision-with-code",
    name: "Solve Vision with Code",
    title: "Solve Vision with Code: Coding Agents Are Stronger Visual Reasoners Than Video Models",
    venue: "arXiv 26.11",
    date: "2026-11-25",
    category: "extended",
    subcategory: "Code-Driven Video & Game",
    stars: null,
    repo: null,
    summary: "在 VBVR-Pro-Bench 同条件对比 Coding Agent 写渲染程序与视频模型做视觉推理，代码方案高出最强视频模型 0.22+。",
    cover: "assets/covers/solve-vision-with-code.jpg",
    links: {
      paper: "https://arxiv.org/abs/2611.34813",
      project: "https://solve-vision-with-code.com/"
    }
  },
  {
    id: "vibevideoagent",
    name: "VibeVideoAgent",
    title: "VibeVideoAgent: Closing the Perceptual Loop for Code-Driven Video Generation",
    venue: "arXiv 26.11",
    date: "2026-11-25",
    category: "extended",
    subcategory: "Code-Driven Video & Game",
    stars: 17,
    repo: "Kling-Keye/VibeVideoAgent",
    summary: "为 Coding Agent 提供多时钟多模态感知 MCP 原语与“粗到细”预览闭环，在程序化代码驱动视频制作中自动检错修复。",
    cover: "assets/covers/vibevideoagent.jpg",
    links: {
      paper: "https://arxiv.org/abs/2611.34237",
      code: "https://github.com/Kling-Keye/VibeVideoAgent"
    }
  },
  {
    id: "play2evolve",
    name: "Play2Evolve",
    title: "Playfulness as Feedback for Agentic Game Development",
    venue: "arXiv 26.11",
    date: "2026-11-24",
    category: "extended",
    subcategory: "Code-Driven Video & Game",
    stars: 14,
    repo: "showlab/Play2Evolve",
    summary: "以“可玩性反馈”驱动 Coding Agent 进行三阶段递归游戏演化，并结合视频生成模型与代码合成动态游戏资产。",
    cover: "assets/covers/play2evolve.jpg",
    links: {
      paper: "https://arxiv.org/abs/2611.33457",
      code: "https://github.com/showlab/Play2Evolve",
      project: "https://showlab.github.io/Play2Evolve/"
    }
  },
  {
    id: "meshaxiom",
    name: "MeshAxiom",
    title: "MeshAxiom: An Agent-Native 3D Foundation Stack for Programmable Worlds",
    venue: "arXiv 26.11",
    date: "2026-11-26",
    category: "extended",
    subcategory: "Executable 3D & Mesh",
    stars: 43,
    repo: "AlayaLab/MeshAxiom",
    summary: "面向 Coding Agent 的低模 3D 资产底座（基于 60 万 UE 低模资产训练），按目标面数预算生成可检查、可编辑、可复用的三角网格。",
    cover: "assets/covers/meshaxiom.jpg",
    links: {
      paper: "https://arxiv.org/abs/2611.36484",
      code: "https://github.com/AlayaLab/MeshAxiom",
      project: "https://alaya-lab.github.io/MeshAxiom/",
      model: "https://huggingface.co/AlayaLab/MeshAxiom-Base"
    }
  },
  {
    id: "semproxy",
    name: "SemProxy",
    title: "SemProxy: Semantic 3D Proxies for Controllable Agentic 3D Modeling",
    venue: "arXiv 26.11",
    date: "2026-11-25",
    category: "extended",
    subcategory: "Executable 3D & Mesh",
    stars: null,
    repo: null,
    summary: "提出带标签 3D 边界框的语义 3D 代理（序列化文本 + 渲染图）作为人类意图与 3D Coding Agent 协同建模的轻量可控接口。",
    cover: "assets/covers/semproxy.jpg",
    links: {
      paper: "https://arxiv.org/abs/2611.34414"
    }
  },
  {
    id: "3dcodefactory",
    name: "3DCodeFactory",
    title: "3DCodeFactory: Scaling Training Data for 3D Code Agents",
    venue: "arXiv 26.11",
    date: "2026-11-21",
    category: "extended",
    subcategory: "Executable 3D & Mesh",
    stars: 49,
    repo: "3DCodeFactory/3DCodeFactory",
    summary: "自动化规模化合成 Blender 程序化建模与 Three.js 交互网页场景的多轮代码执行轨迹，显著提升 3D Coding Agent 能力。",
    cover: "assets/covers/3dcodefactory.jpg",
    links: {
      paper: "https://arxiv.org/abs/2611.28783",
      code: "https://github.com/3DCodeFactory/3DCodeFactory",
      dataset: "https://huggingface.co/datasets/3DCodeFactory/3DCodeFactory"
    }
  },
  {
    id: "sceneanything",
    name: "SceneAnything",
    title: "SceneAnything: Agentic Reconstruction of Large-Scale Mesh Scenes from a Single Video",
    venue: "arXiv 26.11",
    date: "2026-11-19",
    category: "extended",
    subcategory: "Executable 3D & Mesh",
    stars: null,
    repo: null,
    summary: "NVIDIA 提出的单视频大规模可编辑 3D 网格场景智能体重建系统：通过软件 Harness 协调视觉先验、Scene-owner / Author / Judge 多智能体与分层 LOD 策略，编写参数化 Blender 脚本闭环构建完整场景。",
    cover: "assets/covers/sceneanything.svg",
    links: {
      paper: "https://arxiv.org/abs/2611.25340"
    }
  },
  {
    id: "mave",
    name: "MAVE",
    title: "MAVE: Reconstructing Editable 3D Blockouts from Film Shots",
    venue: "arXiv 26.11",
    date: "2026-11-17",
    category: "extended",
    subcategory: "Code-Driven Video & Game",
    stars: 113,
    repo: "yfChang-cv/MAVE",
    summary: "从电影镜头逆向重建可编辑的 3D 低模 Blockout（含相机、角色与场景布局），并发布 MAVEBench 与 MAVEData-3K 数据集。",
    cover: "assets/covers/mave.jpg",
    links: {
      paper: "https://arxiv.org/abs/2611.22464",
      code: "https://github.com/yfChang-cv/MAVE",
      project: "https://yfChang-cv.github.io/MAVE/",
      dataset: "https://huggingface.co/datasets/yfChang/MAVE"
    }
  },
  {
    id: "blenderforge",
    name: "BlenderFORGE",
    title: "BlenderFORGE: Framework for Optimizing Reactive 3D-Graphics Editing Ability of MLLMs",
    venue: "NeurIPS 26",
    date: "2026-11-07",
    category: "extended",
    subcategory: "Executable 3D & Mesh",
    stars: 1,
    repo: "SenseTime-FVG/BlenderFORGE",
    summary: "构建隔离 Blender Sandbox 与结构化状态导出机制，通过 SFT + AgentLoop-RL 强化开源 MLLM 编写 Blender Python (bpy) 代码编辑 3D 场景的能力。",
    cover: "assets/covers/blenderforge.svg",
    links: {
      paper: "https://arxiv.org/abs/2611.10768",
      code: "https://github.com/SenseTime-FVG/BlenderFORGE"
    }
  },
  {
    id: "video-coder",
    name: "Video-Coder",
    title: "Video-Coder: Reinforcing Agentic Coding for Video Generation",
    venue: "arXiv 26.11",
    date: "2026-11-06",
    category: "extended",
    subcategory: "Code-Driven Video & Game",
    stars: 79,
    repo: "CYWang735/Video-Coder",
    summary: "通过 SFT 与双奖励 Agentic RL 训练自主编写并执行 Blender 代码的视觉编码智能体，输出无纹理 3D Draft Video 精确引导下游视频模型渲染。",
    cover: "assets/covers/video-coder.svg",
    links: {
      paper: "https://arxiv.org/abs/2611.09894",
      code: "https://github.com/CYWang735/Video-Coder"
    }
  },
  {
    id: "3dcodeverse",
    name: "3DCodeVerse",
    title: "3DCodeVerse: Exploring 3D Worlds as Code",
    venue: "arXiv 26.10",
    date: "2026-10-15",
    category: "extended",
    subcategory: "Executable 3D & Mesh",
    stars: 425,
    repo: "gaoypeng/3dcodeverse",
    summary: "覆盖 Blender / Three.js / CadQuery / URDF 等多语言的可执行 3D 代码生态，包含 3DCodeVerse-2M 数据集与空间视觉反馈多智能体 Harness。",
    cover: "assets/covers/3dcodeverse.jpg",
    links: {
      paper: "https://arxiv.org/abs/2610.22341",
      code: "https://github.com/gaoypeng/3dcodeverse"
    }
  },
  {
    id: "procedura",
    name: "Procedura",
    title: "Procedura: Agentic 3D Modeling with Procedural Control",
    venue: "arXiv 26.08",
    date: "2026-08-26",
    category: "extended",
    subcategory: "Executable 3D & Mesh",
    stars: 503,
    repo: "SpatiaOS/Procedura",
    summary: "以冻结 LLM 编写带类型化连接约束（Mates）与编译/接触校验栈的参数化装配代码，实现可编辑、可仿真的部件级 3D Shape-as-Code。",
    cover: "assets/covers/procedura.jpg",
    links: {
      paper: "https://arxiv.org/abs/2608.26238",
      code: "https://github.com/SpatiaOS/Procedura",
      project: "https://spatiaos.github.io/projects/procedura/"
    }
  },
  {
    id: "worldclaw",
    name: "WorldClaw",
    title: "WorldClaw: Agentic 3D Open-World Generation at Scale",
    venue: "arXiv 26.08",
    date: "2026-08-05",
    category: "extended",
    subcategory: "Executable 3D & Mesh",
    stars: 1500,
    repo: "Tencent-Hunyuan/Hunyuan3D-WorldClaw",
    summary: "腾讯混元推出的大规模全智能体 3D 开放世界生成框架，通过 Blender MCP 编排地形、语义布局与 Hunyuan3D 资产并执行渲染-检视自纠错闭环。",
    cover: "assets/covers/worldclaw.jpg",
    links: {
      paper: "https://arxiv.org/abs/2608.05248",
      code: "https://github.com/Tencent-Hunyuan/Hunyuan3D-WorldClaw",
      project: "https://tencent-hunyuan.github.io/Hunyuan3D-WorldClaw/"
    }
  },
  {
    id: "simworlds",
    name: "SimWorlds",
    title: "SimWorlds: A Multi-Agent System for Dynamic 3D Scene Creation",
    venue: "arXiv 26.07",
    date: "2026-07-02",
    category: "extended",
    subcategory: "Executable 3D & Mesh",
    stars: null,
    repo: null,
    summary: "Planner–Coder–Reviewer 多智能体通过 Blender API 自动构建由物理求解器驱动的动态可编辑 4D 场景，提出 4DBuildBench。",
    cover: "assets/covers/simworlds.jpg",
    links: {
      paper: "https://arxiv.org/abs/2607.01766"
    }
  }
];

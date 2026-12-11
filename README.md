# Awesome Code World Models

[![Awesome](https://cdn.rawgit.com/sindresorhus/awesome/d7305f38d29fed78fa85652e3a63e154dd8e8829/media/badge.svg)](https://github.com/sindresorhus/awesome) [![Project Page](https://img.shields.io/badge/GitHub%20Pages-Visual%20Gallery-2563eb?logo=githubpages&logoColor=white)](https://kj-chen666.github.io/Awesome-Code-World-Models/)

> A curated list of **Code World Models (CWM)**, datasets, benchmarks, and agentic 3D/video pipelines that decouple executable world state from generative visual rendering.

In the **Code World Model (CWM)** paradigm, a **Coding Agent / Programmatic Engine** maintains an explicit, editable, and rule-consistent `WorldState` (e.g., low-poly 3D proxies, numerical canvases, or executable scene programs), while a **Video Diffusion / DiT Renderer** focuses strictly on synthesizing photorealistic and temporally consistent visual observations conditioned on those structural proxies.

If you find missing papers, benchmarks, or repositories, **feel free to open an issue or submit a pull request**. If you find this repository helpful, please consider **giving it a star** 🌟.

---

## Table of Contents
- [📚 Surveys & Foundations](#-surveys--foundations)
- [🧠 Core Paradigm: Code World Models](#-core-paradigm-code-world-models)
  - [2026](#2026)
- [📊 Datasets & Benchmarks](#-datasets--benchmarks)
- [🧩 Extended Directions: Agentic 3D & Code-Driven Pipelines](#-extended-directions-agentic-3d--code-driven-pipelines)
  - [Code-Driven Video & Game Generation](#code-driven-video--game-generation)
  - [Executable 3D Scene & Mesh Agents](#executable-3d-scene--mesh-agents)
- [📝 Contribution](#-contribution)
- [🏆 Impact Leaderboard (Stars & Citations)](#-impact-leaderboard-stars--citations)

---

## 📚 Surveys & Foundations

- **Generative Renderers Survey**: Video Models as Generative Renderers: Foundations, Interfaces, Systems, and Beyond. **`arXiv 26.12`** [[Paper](https://arxiv.org/abs/2612.02428)] [[Code](https://github.com/GenRender-Hub/Awesome-Generative-Renderers)] [[Project](https://genrender-hub.github.io/)]

---

## 🧠 Core Paradigm: Code World Models

> Decoupling executable `WorldState` (managed by coding agents, rule graphs, or physics engines) from visual appearance rendering (handled by DiT / video diffusion renderers).

### 2026
- **CodeV**: Taming Video Generation via Agentic Coding. **`arXiv 26.12`** [[Paper](https://arxiv.org/abs/2612.07890)] [[Code](https://github.com/robingg1/CodeV)] [[Project](https://codev-project.github.io/)]
- **Vidu S3**: Real-Time Interaction, Editing, and Code-Driven Gaming. **`arXiv 26.12`** [[Paper](https://arxiv.org/abs/2612.05429)] [[Code](https://github.com/shengshu-ai/Vidu-S3)] [[Model](https://huggingface.co/GensPI/Vidu-S3)]
- **AwakenWM**: Scaling Video World Models by Eliciting Broad Visual Dynamics. **`arXiv 26.12`** [[Paper](https://arxiv.org/abs/2612.05175)] [[Code](https://github.com/WWWsy03/AwakenWM)]
- **DriveBlox**: Driving Video Generation from Code-Defined Blocks World with Instance-Level Memory. **`arXiv 26.12`** [[Paper](https://arxiv.org/abs/2612.04169)] [[Project](https://minseop-kwak.github.io/DriveBlox/)]
- **UnboundRun**: Real-Time Endless Parkour Worlds with 3D Visibility-Guided Memory. **`arXiv 26.12`** [[Paper](https://arxiv.org/abs/2612.02942)] [[Code](https://github.com/YeyingLab/UnboundRun)] [[Model](https://huggingface.co/YeyingLab/UnboundRun)]
- **FastCWM**: Streaming Code World Models That Learn from Their Own Renders. **`arXiv 26.12`** [[Paper](https://arxiv.org/abs/2612.01144)]
- **ProxyCam**: Extreme-View Video Reshooting with Proxy Representation. **`arXiv 26.12`** [[Paper](https://arxiv.org/abs/2612.00794)] [[Code](https://github.com/SeonggwanKo/ProxyCam)] [[Project](https://seonggwanko.github.io/projects/proxycam/)] [[Model](https://huggingface.co/sgko1/proxycam)]
- **NavCWM**: Navigation Code World Model: Decoupling Semantic Path Planning from Visual Rendering. **`arXiv 26.11`** [[Paper](https://arxiv.org/abs/2611.41729)] [[Project](https://chenhongjin811.github.io/NavCWM/)]
- **StateStream**: Agentic World-State Reasoning and Control for Interactive Long Video Generation. **`arXiv 26.11`** [[Paper](https://arxiv.org/abs/2611.40451)] [[Project](https://colezwhy.github.io/statestream-page/)]
- **VideoRSI**: Verifiable Self-Improvement for Code-to-Video Generation. **`arXiv 26.11`** [[Paper](https://arxiv.org/abs/2611.38151)]
- **Mundo**: Towards Customizable World Models. **`arXiv 26.11`** [[Paper](https://arxiv.org/abs/2611.37932)] [[Code](https://github.com/Luo-Yihang/Mundo)] [[Project](https://mundo-world-model.github.io/)] [[Blog](https://huggingface.co/blog/Luo-Yihang/mundo-world-model)]
- **MemoRenderer**: Code-Driven Generative World Rendering with Geometry-Aligned Memory. **`arXiv 26.11`** [[Paper](https://arxiv.org/abs/2611.37359)] [[Code](https://github.com/DanTargaryen/MemoRenderer)] [[Project](https://dantargaryen.github.io/memorenderer-project-page/)]
- **EnRealWorld**: 4D World Creation as Agentic Engineering. **`arXiv 26.11`** [[Paper](https://arxiv.org/abs/2611.36327)] [[Code](https://github.com/ZihanGuo1024/EnRealWorld)] [[Project](https://zihanguo1024.github.io/EnRealWorld/)]
- **MaLiang**: Painting Playable Game Worlds from Numbers. **`arXiv 26.11`** [[Paper](https://arxiv.org/abs/2611.35782)] [[Code](https://github.com/YeyingLab/MaLiang)] [[Project](https://yeyinglab.github.io/MaLiang/)]
- **VideoCoS**: When Do Executable World States Help Video Reasoning and Generation? **`arXiv 26.11`** [[Paper](https://arxiv.org/abs/2611.35375)] [[Code](https://github.com/Yui010206/VideoCoS-code)] [[Project](https://videocos.github.io/)]
- **NeurCo**: Neural Rendering Compiler: Generative Video Models as Programmable Renderers. **`arXiv 26.11`** [[Paper](https://arxiv.org/abs/2611.34680)] [[Code](https://github.com/OpenRaiser/NeurCo)] [[Project](https://openraiser.github.io/NeurCo)]
- **DemoFoundry**: Toward Scalable Photorealistic Robot Data with Coding Agents and Generative Rendering. **`arXiv 26.11`** [[Paper](https://arxiv.org/abs/2611.34671)] [[Code](https://github.com/RobbinW/DemoFoundry)] [[Project](https://robbinw.github.io/DemoFoundry-Web/)]
- **M2R**: A Mesh to Remember: Persistent Appearance for Interactive Video Worlds. **`arXiv 26.11`** [[Paper](https://arxiv.org/abs/2611.32445)] [[Project](https://research.nvidia.com/labs/sil/projects/m2r/)]
- **Eidetic Code World Model (Paintress)**: Eidetic Code World Model. **`arXiv 26.11`** [[Paper](https://arxiv.org/abs/2611.28878)] [[Project](https://gabrielinger.github.io/Eidetic-Code-World-Model/)]
- **ContextRenderer**: Dynamic-Context Video Generation for Interactive Game Worlds. **`arXiv 26.11`** [[Paper](https://arxiv.org/abs/2611.25838)] [[Project](https://rainzor.github.io/contextrenderer/)]
- **WorldRuler**: Interactive World Modeling under Configurable Rules. **`arXiv 26.11`** [[Paper](https://arxiv.org/abs/2611.24869)] [[Code](https://github.com/AlayaLab/WorldRuler)] [[Project](https://alaya-lab.github.io/WorldRuler)]
- **Code World Model 2.0**: Towards Infinite Controllable Video Generation. **`arXiv 26.11`** [[Paper](https://arxiv.org/abs/2611.22925)] [[Code](https://github.com/inclusionAI/CodeWorldModel)]
- **GameWM**: Toward Next-Generation Video Games with Interaction-Centric World Models. **`arXiv 26.11`** [[Paper](https://arxiv.org/abs/2611.19247)] [[Code](https://github.com/hebing-sjtu/GameWM)] [[Project](https://game-world-model.github.io/)] [[Model](https://huggingface.co/binghe-sjtu/GameWM)]
- **CoCode-World**: Shared 3D Proxy Representation for Multi-Player World Models. **`arXiv 26.11`** [[Paper](https://arxiv.org/abs/2611.15602)] [[Code](https://github.com/IApple233/CoCode-World)] [[Project](https://iapple233.github.io/CCW/)]
- **AnyGameRenderer**: Entity-Consistent Generative Rendering Across Games and an Entity-Level Benchmark. **`arXiv 26.10`** [[Paper](https://arxiv.org/abs/2610.31466)] [[Code](https://github.com/AlayaLab/AnyGameRenderer)] [[Project](https://alaya-lab.github.io/AnyGameRenderer/)] [[Model](https://huggingface.co/AlayaLab/AnyGameRenderer)]
- **SolarRenderer**: Few-Step Generative Reference Rendering. **`arXiv 26.10`** [[Paper](https://arxiv.org/abs/2610.28630)] [[Code](https://github.com/Enderfga/SolarRenderer)] [[Project](https://enderfga.cn/SolarRenderer)]
- **Matrix-Game 4.0**: Harnessing Video Models for Real-Time Playable Game Worlds. **`arXiv 26.10`** [[Paper](https://arxiv.org/abs/2610.27999)] [[Code](https://github.com/SkyworkAI/Matrix-Game)] [[Project](https://matrix-game-v4-0.github.io/page/)]
- **State World Models**: Execute the Rules, Generate the Pixels. **`arXiv 26.10`** [[Paper](https://arxiv.org/abs/2610.26811)] [[Code](https://github.com/Zhangyr2022/StateWorldModel)] [[Project](https://ivg-yanranzhang.github.io/StateWorldModel/)]
- **EdenLive**: Real-Time Generative Rendering for Interactive Worlds from Any Visual Reference. **`Tech Report 26.10`** [[Report](https://assets.vast-eden.ai/assets/edenlive/EdenLive-tech-report.pdf)] [[Code](https://github.com/VAST-AI-Research/EdenLive)] [[Project](https://vast-eden.ai/?p=edenlive)] [[Model](https://huggingface.co/VAST-AI/EdenLive)]
- **AgentGarten**: Code Worlds for Evolving Agents. **`arXiv 26.10`** [[Paper](https://arxiv.org/abs/2610.12374)] [[Code](https://github.com/MirroS-Lab/AgentGarten)] [[Project](https://mirros-lab.github.io/agent-garten)]
- **CoDeR**: Code Plans, Diffusion Renders: Open-Ended Generative World Modeling. **`arXiv 26.09`** [[Paper](https://arxiv.org/abs/2609.26458)] [[Project](https://becauseimbatman0.github.io/CoDeR)]
- **Code World Model**: Coding Agent as World Brain. **`arXiv 26.08`** [[Paper](https://arxiv.org/abs/2608.25927)] [[Code](https://github.com/buaacyw/code-world-model)]
- **StreamRender-H3**: Interactive Coding Worlds with Real-time Streaming Diffusion Render. **`NVIDIA Research 26`** [[Blog / Project](https://nvlabs.github.io/Sana/Sol-Engine/StreamRender-H3/)] [[Code](https://github.com/NVlabs/Sana/tree/sol-engine/models/streamrender_h3)] [[Model](https://huggingface.co/yitongl/StreamRender-H3)]

---

## 📊 Datasets & Benchmarks

- **WorldRender**: A Multi-Modal and Multi-Fidelity Dataset for Proxy-Conditioned World Modeling. **`arXiv 26.12`** [[Paper](https://arxiv.org/abs/2612.11702)] [[Code](https://github.com/TencentARC/WorldRender)] [[Project](https://luocfprime.github.io/WorldRender/)]
- **PrevisWorld**: Benchmarking Agentic Video Creation through Multi-Level 3D Previsualization. **`arXiv 26.12`** [[Paper](https://arxiv.org/abs/2612.02018)] [[Code](https://github.com/PrevisWorld/PrevisWorld)] [[Project](https://previsworld.github.io/)]
- **FrontierVideo (FrontierVideoBench)**: Benchmarking Coding Agents for Professional Video Production. **`arXiv 26.11`** [[Paper](https://arxiv.org/abs/2611.39988)] [[Code](https://github.com/FrontierVideo/FrontierVideo)] [[Project](https://frontiervideo.github.io/)] [[Dataset](https://huggingface.co/datasets/FrontierVideo/frontiervideo-media-public)]
- **AAAWorld**: How Far Are We From Generating AAA Games With a Single Prompt? **`arXiv 26.11`** [[Paper](https://arxiv.org/abs/2611.38800)] [[Code](https://github.com/InfRec-Cardinal/AAAWorld)] [[Project](https://bench.cardinal-agi.com/aaaworld)]
- **HABI-12K**: A Synthetic Indoor World Dataset. **`arXiv 26.11`** [[Paper](https://arxiv.org/abs/2611.37118)] [[Code](https://github.com/Inception3D/HABI-12K)] [[Project](https://sibo2rr.github.io/HABI-12K)] [[Dataset](https://huggingface.co/datasets/Inception3D/HABI-12K)]
- **ReelCodeBench**: Can Frontier LLMs Edit What They Rebuild? **`arXiv 26.11`** [[Paper](https://arxiv.org/abs/2611.36565)] [[Code](https://github.com/mrakas/reelcode)] [[Project](https://mrakas.github.io/reelcode)] [[Dataset](https://huggingface.co/datasets/marcuskwan/ReelCodeBench)]
- **BlenderFaceBench**: Evaluating Multimodal Coding Agents on Interactive Fine-Grained 3D Head Reconstruction. **`arXiv 26.11`** [[Paper](https://arxiv.org/abs/2611.36353)] [[Project](https://blenderfacebench.github.io)] [[Dataset](https://huggingface.co/datasets/VectorZhao/BlenderFaceBench)]
- **ReWorldBench**: Evaluating Code-Based Reconstruction and Editing of Realistic 3D Scenes. **`arXiv 26.11`** [[Paper](https://arxiv.org/abs/2611.36206)]
- **LongWM-Bench**: Benchmarking Persistent and Navigable Worlds over Long-Horizon Interaction. **`arXiv 26.11`** [[Paper](https://arxiv.org/abs/2611.36088)] [[Code](https://github.com/NJU-LINK/LongWM-Bench)]
- **ProxyGenBench**: Benchmarking Proxy-Guided Video Generation. **`arXiv 26.11`** [[Paper](https://arxiv.org/abs/2611.34457)] [[Code](https://github.com/2kxx/ProxyGenBench)] [[Project](https://2kxx.github.io/ProxyGenBench/)]
- **Asset4D-Bench**: Benchmarking Coding Agents for Editable 3D and 4D Reconstruction. **`arXiv 26.11`** [[Paper](https://arxiv.org/abs/2611.33728)]
- **SceneMemBench**: A Benchmark for Scene Memory in Interactive Video World Models. **`arXiv 26.11`** [[Paper](https://arxiv.org/abs/2611.31803)] [[Code](https://github.com/Yuheng-Si/SceneMemBench)] [[Project](https://yuheng-si.github.io/SceneMemBench/)] [[Dataset](https://huggingface.co/datasets/scenemembench/SceneMemBench)]
- **3D GameDev Arena**: Benchmarking Coding Agents That Plan, Build, and Playtest extreme Long-Horizon Browser Games. **`arXiv 26.11`** [[Paper](https://arxiv.org/abs/2611.24073)]
- **WorldDraft**: If Code Builds the World, Can Video Models Just Render It? **`arXiv 26.11`** [[Paper](https://arxiv.org/abs/2611.16217)] [[Code](https://github.com/KevinHuge/WorldDraft)] [[Project](https://haroldchen19.github.io/WorldDraft-site/)]
- **VibePrevisBench**: Evaluating Agentic Coding for 4D Scene Generation in Blender. **`arXiv 26.11`** [[Paper](https://arxiv.org/abs/2611.15789)] [[Code](https://github.com/vibeprevisbench/vibeprevisbench)]
- **WorldFoundry**: Towards Unified Infrastructure for World Intelligence. **`arXiv 26.11`** [[Paper](https://arxiv.org/abs/2611.10771)] [[Code](https://github.com/OpenEnvision/WorldFoundry)]
- **Frontier3DBench**: Benchmarking Coding Agents for 3D Creation across Objects, Scenes, and Interactive Open Worlds. **`arXiv 26.11`** [[Paper](https://arxiv.org/abs/2611.09017)] [[Code](https://github.com/Einsia/Frontier3D)]
- **BlenderWorld**: Benchmarking Visual Agents for 3D Creation from Real-World References. **`arXiv 26.10`** [[Paper](https://arxiv.org/abs/2610.23986)] [[Code](https://github.com/QwenLM/BlenderWorld)]
- **ExeWorldBench**: Benchmarking Code-Based Executable 3D World Modeling. **`arXiv 26.10`** [[Paper](https://arxiv.org/abs/2610.15166)]
- **Video2World**: Benchmarking Coding Agents for Interactive World Modeling from Embodied Videos. **`arXiv 26.10`** [[Paper](https://arxiv.org/abs/2610.04432)] [[Code](https://github.com/AetherLabsAI/Video2World)]
- **PROWBench**: Do Video Models Render What the Program Specifies? **`arXiv 26.10`** [[Paper](https://arxiv.org/abs/2610.02205)] [[Code](https://github.com/alaya-lab/PROWBench)]

---

## 🧩 Extended Directions: Agentic 3D & Code-Driven Pipelines

### Code-Driven Video & Game Generation
- **Coding2Anything**: A Production Paradigm for Coding Agents in Interactive Worlds and Physical Control. **`arXiv 26.12`** [[Paper](https://arxiv.org/abs/2612.11844)] [[Code](https://github.com/OpenDCAI/Coding2Anything)]
- **ST-CWM**: From Editable Task Rules to Robot Videos: A Spatiotemporal Code World Model. **`arXiv 26.12`** [[Paper](https://arxiv.org/abs/2612.10326)] [[Code](https://github.com/AricLau07/ST-CWM-A-Spatiotemporal-Code-World-Mode)]
- **Proxy2Policy**: From a Single Image to Robot Policies via a Proxy Scene. **`arXiv 26.12`** [[Paper](https://arxiv.org/abs/2612.00289)]
- **CineCoder**: Training Visual Coding Agents via Agentic RL for Consistent Multi-Shot Video Generation. **`arXiv 26.11`** [[Paper](https://arxiv.org/abs/2611.39699)]
- **Solve Vision with Code**: Coding Agents Are Stronger Visual Reasoners Than Video Models. **`arXiv 26.11`** [[Paper](https://arxiv.org/abs/2611.34813)] [[Project](https://solve-vision-with-code.com/)]
- **VibeVideoAgent**: Closing the Perceptual Loop for Code-Driven Video Generation. **`arXiv 26.11`** [[Paper](https://arxiv.org/abs/2611.34237)] [[Code](https://github.com/Kling-Keye/VibeVideoAgent)]
- **Play2Evolve**: Playfulness as Feedback for Agentic Game Development. **`arXiv 26.11`** [[Paper](https://arxiv.org/abs/2611.33457)] [[Code](https://github.com/showlab/Play2Evolve)] [[Project](https://showlab.github.io/Play2Evolve/)]
- **MAVE**: Reconstructing Editable 3D Blockouts from Film Shots. **`arXiv 26.11`** [[Paper](https://arxiv.org/abs/2611.22464)] [[Code](https://github.com/yfChang-cv/MAVE)] [[Project](https://yfChang-cv.github.io/MAVE/)] [[Dataset](https://huggingface.co/datasets/yfChang/MAVE)]
- **Video-Coder**: Reinforcing Agentic Coding for Video Generation. **`arXiv 26.11`** [[Paper](https://arxiv.org/abs/2611.09894)] [[Code](https://github.com/CYWang735/Video-Coder)]

### Executable 3D Scene & Mesh Agents
- **SpatialRT**: Over 200x Acceleration for Photorealistic Embodied Simulation. **`arXiv 26.12`** [[Paper](https://arxiv.org/abs/2612.14607)] [[Code](https://github.com/xkqin/SpatialRT)]
- **Code Any Shape**: Feedforward 3D Program Generation from a Single Image. **`arXiv 26.12`** [[Paper](https://arxiv.org/abs/2612.11712)] [[Code](https://github.com/dyfcalid/code-any-shape)] [[Project](https://dyfcalid.github.io/code-any-shape/)]
- **Building NYC with Agents**: Building New York City with Agents. **`arXiv 26.12`** [[Paper](https://arxiv.org/abs/2612.07444)] [[Project](https://kyleleey.github.io/city_agent_web)]
- **WRAP**: WoRld As a Program: Programmable Spatial Reasoning for Multimodal LLMs. **`arXiv 26.11`** [[Paper](https://arxiv.org/abs/2611.40532)]
- **MeshAxiom**: An Agent-Native 3D Foundation Stack for Programmable Worlds. **`arXiv 26.11`** [[Paper](https://arxiv.org/abs/2611.36484)] [[Code](https://github.com/AlayaLab/MeshAxiom)] [[Project](https://alaya-lab.github.io/MeshAxiom/)] [[Model](https://huggingface.co/AlayaLab/MeshAxiom-Base)]
- **SemProxy**: Semantic 3D Proxies for Controllable Agentic 3D Modeling. **`arXiv 26.11`** [[Paper](https://arxiv.org/abs/2611.34414)]
- **3DCodeFactory**: Scaling Training Data for 3D Code Agents. **`arXiv 26.11`** [[Paper](https://arxiv.org/abs/2611.28783)] [[Code](https://github.com/3DCodeFactory/3DCodeFactory)] [[Dataset](https://huggingface.co/datasets/3DCodeFactory/3DCodeFactory)]
- **SceneAnything**: Agentic Reconstruction of Large-Scale Mesh Scenes from a Single Video. **`arXiv 26.11`** [[Paper](https://arxiv.org/abs/2611.25340)]
- **BlenderFORGE**: Framework for Optimizing Reactive 3D-Graphics Editing Ability of MLLMs. **`NeurIPS 26 / arXiv 26.11`** [[Paper](https://arxiv.org/abs/2611.10768)] [[Code](https://github.com/SenseTime-FVG/BlenderFORGE)]
- **3DCodeVerse**: Exploring 3D Worlds as Code. **`arXiv 26.10`** [[Paper](https://arxiv.org/abs/2610.22341)] [[Code](https://github.com/gaoypeng/3dcodeverse)]
- **Procedura**: Agentic 3D Modeling with Procedural Control. **`arXiv 26.08`** [[Paper](https://arxiv.org/abs/2608.26238)] [[Code](https://github.com/SpatiaOS/Procedura)] [[Project](https://spatiaos.github.io/projects/procedura/)]
- **WorldClaw**: Agentic 3D Open-World Generation at Scale. **`arXiv 26.08`** [[Paper](https://arxiv.org/abs/2608.05248)] [[Code](https://github.com/Tencent-Hunyuan/Hunyuan3D-WorldClaw)] [[Project](https://tencent-hunyuan.github.io/Hunyuan3D-WorldClaw/)]
- **SimWorlds**: A Multi-Agent System for Dynamic 3D Scene Creation. **`arXiv 26.07`** [[Paper](https://arxiv.org/abs/2607.01766)]

---

## 📝 Contribution

Pull requests and issues are welcome! When adding a new entry, please follow the format:

```markdown
- **ShortName**: Full Paper Title. **`Venue / arXiv YY.MM`** [[Paper](...)] [[Code](...)] [[Project](...)]
```

---

## 🏆 Impact Leaderboard (Stars & Citations)

> Ranked by **GitHub Stars** (snapshot verified on `2026-12-11`; live badge auto-updates). **Google Scholar** citation links are provided for unified citation tracking. *(Note: `StreamRender-H3` is hosted inside the shared `NVlabs/Sana` monorepo and therefore listed separately in the Core section rather than ranked by monorepo stars.)*

| Rank | Project / Paper | Category | Release | GitHub Stars | Google Scholar | Links |
| :---: | :--- | :--- | :---: | :---: | :---: | :--- |
| 1 | **Matrix-Game 4.0** *(series repo)* | Core CWM | 2026.10 | ![Stars](https://img.shields.io/github/stars/SkyworkAI/Matrix-Game?style=social) (`3,100+`) | [Scholar](https://scholar.google.com/scholar?q=%22Matrix-Game+4.0%3A+Harnessing+Video+Models+for+Real-Time+Playable+Game+Worlds%22) | [Paper](https://arxiv.org/abs/2610.27999) · [Code](https://github.com/SkyworkAI/Matrix-Game) |
| 2 | **WorldClaw** | Extended 3D | 2026.08 | ![Stars](https://img.shields.io/github/stars/Tencent-Hunyuan/Hunyuan3D-WorldClaw?style=social) (`1,500+`) | [Scholar](https://scholar.google.com/scholar?q=%22WorldClaw%3A+Agentic+3D+Open-World+Generation+at+Scale%22) | [Paper](https://arxiv.org/abs/2608.05248) · [Code](https://github.com/Tencent-Hunyuan/Hunyuan3D-WorldClaw) |
| 3 | **Vidu S3** | Core CWM | 2026.12 | ![Stars](https://img.shields.io/github/stars/shengshu-ai/Vidu-S3?style=social) (`1,200+`) | [Scholar](https://scholar.google.com/scholar?q=%22Vidu+S3%3A+Real-Time+Interaction%2C+Editing%2C+and+Code-Driven+Gaming%22) | [Paper](https://arxiv.org/abs/2612.05429) · [Code](https://github.com/shengshu-ai/Vidu-S3) |
| 4 | **Code World Model** | Core CWM | 2026.08 | ![Stars](https://img.shields.io/github/stars/buaacyw/code-world-model?style=social) (`609`) | [Scholar](https://scholar.google.com/scholar?q=%22Code+World+Model%3A+Coding+Agent+as+World+Brain%22) | [Paper](https://arxiv.org/abs/2608.25927) · [Code](https://github.com/buaacyw/code-world-model) |
| 5 | **Code World Model 2.0** | Core CWM | 2026.11 | ![Stars](https://img.shields.io/github/stars/inclusionAI/CodeWorldModel?style=social) (`532`) | [Scholar](https://scholar.google.com/scholar?q=%22Code+World+Model+2.0%3A+Towards+Infinite+Controllable+Video+Generation%22) | [Paper](https://arxiv.org/abs/2611.22925) · [Code](https://github.com/inclusionAI/CodeWorldModel) |
| 6 | **Procedura** | Extended 3D | 2026.08 | ![Stars](https://img.shields.io/github/stars/SpatiaOS/Procedura?style=social) (`503+`) | [Scholar](https://scholar.google.com/scholar?q=%22Procedura%3A+Agentic+3D+Modeling+with+Procedural+Control%22) | [Paper](https://arxiv.org/abs/2608.26238) · [Code](https://github.com/SpatiaOS/Procedura) |
| 7 | **EdenLive** | Core CWM | 2026.10 | ![Stars](https://img.shields.io/github/stars/VAST-AI-Research/EdenLive?style=social) (`482+`) | [Scholar](https://scholar.google.com/scholar?q=%22EdenLive%22+%22VAST%22) | [Report](https://assets.vast-eden.ai/assets/edenlive/EdenLive-tech-report.pdf) · [Code](https://github.com/VAST-AI-Research/EdenLive) |
| 8 | **SolarRenderer** | Core CWM | 2026.10 | ![Stars](https://img.shields.io/github/stars/Enderfga/SolarRenderer?style=social) (`442`) | [Scholar](https://scholar.google.com/scholar?q=%22SolarRenderer%3A+Few-Step+Generative+Reference+Rendering%22) | [Paper](https://arxiv.org/abs/2610.28630) · [Code](https://github.com/Enderfga/SolarRenderer) |
| 9 | **3DCodeVerse** | Extended 3D | 2026.10 | ![Stars](https://img.shields.io/github/stars/gaoypeng/3dcodeverse?style=social) (`425`) | [Scholar](https://scholar.google.com/scholar?q=%223DCodeVerse%3A+Exploring+3D+Worlds+as+Code%22) | [Paper](https://arxiv.org/abs/2610.22341) · [Code](https://github.com/gaoypeng/3dcodeverse) |
| 10 | **WorldFoundry** | Benchmark | 2026.11 | ![Stars](https://img.shields.io/github/stars/OpenEnvision/WorldFoundry?style=social) (`380`) | [Scholar](https://scholar.google.com/scholar?q=%22WorldFoundry%3A+Towards+Unified+Infrastructure+for+World+Intelligence%22) | [Paper](https://arxiv.org/abs/2611.10771) · [Code](https://github.com/OpenEnvision/WorldFoundry) |
| 11 | **BlenderWorld** | Benchmark | 2026.10 | ![Stars](https://img.shields.io/github/stars/QwenLM/BlenderWorld?style=social) (`355`) | [Scholar](https://scholar.google.com/scholar?q=%22BlenderWorld%3A+Benchmarking+Visual+Agents+for+3D+Creation+from+Real-World+References%22) | [Paper](https://arxiv.org/abs/2610.23986) · [Code](https://github.com/QwenLM/BlenderWorld) |
| 12 | **Mundo** | Core CWM | 2026.11 | ![Stars](https://img.shields.io/github/stars/Luo-Yihang/Mundo?style=social) (`334`) | [Scholar](https://scholar.google.com/scholar?q=%22Mundo%3A+Towards+Customizable+World+Models%22) | [Paper](https://arxiv.org/abs/2611.37932) · [Code](https://github.com/Luo-Yihang/Mundo) |
| 13 | **FrontierVideo** | Benchmark | 2026.11 | ![Stars](https://img.shields.io/github/stars/FrontierVideo/FrontierVideo?style=social) (`250`) | [Scholar](https://scholar.google.com/scholar?q=%22FrontierVideo%3A+Benchmarking+Coding+Agents+for+Professional+Video+Production%22) | [Paper](https://arxiv.org/abs/2611.39988) · [Code](https://github.com/FrontierVideo/FrontierVideo) |
| 14 | **AgentGarten** | Core CWM | 2026.10 | ![Stars](https://img.shields.io/github/stars/MirroS-Lab/AgentGarten?style=social) (`240`) | [Scholar](https://scholar.google.com/scholar?q=%22AgentGarten%3A+Code+Worlds+for+Evolving+Agents%22) | [Paper](https://arxiv.org/abs/2610.12374) · [Code](https://github.com/MirroS-Lab/AgentGarten) |
| 15 | **Video2World** | Benchmark | 2026.10 | ![Stars](https://img.shields.io/github/stars/AetherLabsAI/Video2World?style=social) (`229`) | [Scholar](https://scholar.google.com/scholar?q=%22Video2World%3A+Benchmarking+Coding+Agents+for+Interactive+World+Modeling+from+Embodied+Videos%22) | [Paper](https://arxiv.org/abs/2610.04432) · [Code](https://github.com/AetherLabsAI/Video2World) |
| 16 | **Generative Renderers Survey** | Survey | 2026.12 | ![Stars](https://img.shields.io/github/stars/GenRender-Hub/Awesome-Generative-Renderers?style=social) (`116`) | [Scholar](https://scholar.google.com/scholar?q=%22Video+Models+as+Generative+Renderers%3A+Foundations%2C+Interfaces%2C+Systems%2C+and+Beyond%22) | [Paper](https://arxiv.org/abs/2612.02428) · [Code](https://github.com/GenRender-Hub/Awesome-Generative-Renderers) |
| 17 | **MAVE** | Extended Video | 2026.11 | ![Stars](https://img.shields.io/github/stars/yfChang-cv/MAVE?style=social) (`113`) | [Scholar](https://scholar.google.com/scholar?q=%22MAVE%3A+Reconstructing+Editable+3D+Blockouts+from+Film+Shots%22) | [Paper](https://arxiv.org/abs/2611.22464) · [Code](https://github.com/yfChang-cv/MAVE) |
| 18 | **WorldRender** | Dataset & Benchmark | 2026.12 | ![Stars](https://img.shields.io/github/stars/TencentARC/WorldRender?style=social) (`109`) | [Scholar](https://scholar.google.com/scholar?q=%22WorldRender%3A+A+Multi-Modal+and+Multi-Fidelity+Dataset+for+Proxy-Conditioned+World+Modeling%22) | [Paper](https://arxiv.org/abs/2612.11702) · [Code](https://github.com/TencentARC/WorldRender) |
| 19 | **Video-Coder** | Extended Video | 2026.11 | ![Stars](https://img.shields.io/github/stars/CYWang735/Video-Coder?style=social) (`79`) | [Scholar](https://scholar.google.com/scholar?q=%22Video-Coder%3A+Reinforcing+Agentic+Coding+for+Video+Generation%22) | [Paper](https://arxiv.org/abs/2611.09894) · [Code](https://github.com/CYWang735/Video-Coder) |
| 20 | **Code Any Shape** | Extended 3D | 2026.12 | ![Stars](https://img.shields.io/github/stars/dyfcalid/code-any-shape?style=social) (`65+`) | [Scholar](https://scholar.google.com/scholar?q=%22Code+Any+Shape%3A+Feedforward+3D+Program+Generation+from+a+Single+Image%22) | [Paper](https://arxiv.org/abs/2612.11712) · [Code](https://github.com/dyfcalid/code-any-shape) |
| 21 | **AnyGameRenderer** | Core CWM | 2026.10 | ![Stars](https://img.shields.io/github/stars/AlayaLab/AnyGameRenderer?style=social) (`57`) | [Scholar](https://scholar.google.com/scholar?q=%22AnyGameRenderer%3A+Entity-Consistent+Generative+Rendering+Across+Games+and+an+Entity-Level+Benchmark%22) | [Paper](https://arxiv.org/abs/2610.31466) · [Code](https://github.com/AlayaLab/AnyGameRenderer) |
| 22 | **3DCodeFactory** | Extended 3D | 2026.11 | ![Stars](https://img.shields.io/github/stars/3DCodeFactory/3DCodeFactory?style=social) (`49`) | [Scholar](https://scholar.google.com/scholar?q=%223DCodeFactory%3A+Scaling+Training+Data+for+3D+Code+Agents%22) | [Paper](https://arxiv.org/abs/2611.28783) · [Code](https://github.com/3DCodeFactory/3DCodeFactory) |
| 23 | **CodeV** | Core CWM | 2026.12 | ![Stars](https://img.shields.io/github/stars/robingg1/CodeV?style=social) (`48`) | [Scholar](https://scholar.google.com/scholar?q=%22CodeV%3A+Taming+Video+Generation+via+Agentic+Coding%22) | [Paper](https://arxiv.org/abs/2612.07890) · [Code](https://github.com/robingg1/CodeV) |
| 24 | **MeshAxiom** | Extended 3D | 2026.11 | ![Stars](https://img.shields.io/github/stars/AlayaLab/MeshAxiom?style=social) (`43`) | [Scholar](https://scholar.google.com/scholar?q=%22MeshAxiom%3A+An+Agent-Native+3D+Foundation+Stack+for+Programmable+Worlds%22) | [Paper](https://arxiv.org/abs/2611.36484) · [Code](https://github.com/AlayaLab/MeshAxiom) |
| 25 | **AAAWorld** | Benchmark | 2026.11 | ![Stars](https://img.shields.io/github/stars/InfRec-Cardinal/AAAWorld?style=social) (`35`) | [Scholar](https://scholar.google.com/scholar?q=%22AAAWorld%3A+How+Far+Are+We+From+Generating+AAA+Games+With+a+Single+Prompt%3F%22) | [Paper](https://arxiv.org/abs/2611.38800) · [Code](https://github.com/InfRec-Cardinal/AAAWorld) |
| 26 | **State World Models** | Core CWM | 2026.10 | ![Stars](https://img.shields.io/github/stars/Zhangyr2022/StateWorldModel?style=social) (`27`) | [Scholar](https://scholar.google.com/scholar?q=%22State+World+Models%3A+Execute+the+Rules%2C+Generate+the+Pixels%22) | [Paper](https://arxiv.org/abs/2610.26811) · [Code](https://github.com/Zhangyr2022/StateWorldModel) |
| 27 | **SpatialRT** | Extended 3D | 2026.12 | ![Stars](https://img.shields.io/github/stars/xkqin/SpatialRT?style=social) (`25`) | [Scholar](https://scholar.google.com/scholar?q=%22SpatialRT%3A+Over+200x+Acceleration+for+Photorealistic+Embodied+Simulation%22) | [Paper](https://arxiv.org/abs/2612.14607) · [Code](https://github.com/xkqin/SpatialRT) |
| 28 | **GameWM** | Core CWM | 2026.11 | ![Stars](https://img.shields.io/github/stars/hebing-sjtu/GameWM?style=social) (`24`) | [Scholar](https://scholar.google.com/scholar?q=%22GameWM%3A+Toward+Next-Generation+Video+Games+with+Interaction-Centric+World+Models%22) | [Paper](https://arxiv.org/abs/2611.19247) · [Code](https://github.com/hebing-sjtu/GameWM) |
| 29 | **VibePrevisBench** | Benchmark | 2026.11 | ![Stars](https://img.shields.io/github/stars/vibeprevisbench/vibeprevisbench?style=social) (`23`) | [Scholar](https://scholar.google.com/scholar?q=%22VibePrevisBench%3A+Evaluating+Agentic+Coding+for+4D+Scene+Generation+in+Blender%22) | [Paper](https://arxiv.org/abs/2611.15789) · [Code](https://github.com/vibeprevisbench/vibeprevisbench) |
| 30 | **WorldDraft** | Benchmark | 2026.11 | ![Stars](https://img.shields.io/github/stars/KevinHuge/WorldDraft?style=social) (`21`) | [Scholar](https://scholar.google.com/scholar?q=%22WorldDraft%3A+If+Code+Builds+the+World%2C+Can+Video+Models+Just+Render+It%3F%22) | [Paper](https://arxiv.org/abs/2611.16217) · [Code](https://github.com/KevinHuge/WorldDraft) |

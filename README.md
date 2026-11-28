# AI Media Skills

一套面向 **AI 自媒体全流程** 的私有 Agent Skills 仓库，覆盖从 **选题策划 → 内容创作 → 视觉封面 → 多平台分发 → 数据复盘** 的标准化工作流。

## 目录结构

```text
ai-media-skills/
├── README.md
├── docs/
│   ├── skill-spec.md                # Skill 编写与维护规范
│   └── awesome-skills-catalog.md    # GitHub 高星自媒体 Skills 参考清单
└── skills/
    ├── topic-research/              # 01. 热点追踪与选题策划
    │   └── SKILL.md
    ├── content-writing/             # 02. 多平台文案与脚本创作
    │   └── SKILL.md
    ├── visual-cover/                # 03. 封面与配图提示词设计
    │   └── SKILL.md
    ├── distribution-adapt/          # 04. 一鱼多吃与多平台分发适配
    │   └── SKILL.md
    ├── analytics-review/            # 05. 数据复盘与爆款迭代
    │   └── SKILL.md
    └── baoyu-*/                     # 来自 JimLiu/baoyu-skills 的 22 个扩展 Skill（MIT）
```

## 全流程协作链

```mermaid
flowchart LR
    A[topic-research<br/>选题策划] --> B[content-writing<br/>文案与脚本]
    B --> C[visual-cover<br/>封面与配图]
    B --> D[distribution-adapt<br/>多平台分发]
    C --> D
    D --> E[analytics-review<br/>数据复盘]
    E -.-> A
```

## 快速使用

### 1. 克隆到本地

```bash
git clone https://github.com/KeepHot/ai-media-skills.git
```

### 2. 接入 AI Agent / CLI

将 `skills/` 目录下的单个或多个 Skill 软链接或复制到你的 Agent Skills 目录（例如 Claude Code、Cursor、Antigravity 等）：

```bash
# 示例：链接到自定义 skills 目录
ln -s "$(pwd)/skills/topic-research" ~/.agents/skills/topic-research
```

### 3. 新增自定义 Skill

参考 [docs/skill-spec.md](docs/skill-spec.md)，在 `skills/<skill-name>/` 下创建 `SKILL.md`，按需补充 `templates/`、`references/` 或 `scripts/`。

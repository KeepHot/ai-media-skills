# Skill 编写规范

本仓库中的每个 Skill 均遵循通用的 `SKILL.md` 目录规范，便于在各类 AI Agent 环境中直接加载和复用。

## 目录约定

```text
skills/<skill-name>/
├── SKILL.md          # 必填：YAML frontmatter + 执行指令
├── references/       # 可选：账号定位、人设卡、违禁词表、爆款案例库
├── templates/        # 可选：输出模板（Markdown / JSON）
└── scripts/          # 可选：自动化脚本（抓取、排版、导出等）
```

## Frontmatter 规范

每个 `SKILL.md` 顶部必须包含 YAML frontmatter：

```yaml
---
name: skill-name
description: 一句话说明该 Skill 的能力、触发场景和边界。
---
```

- `name`：小写字母 + 连字符（kebab-case），与目录名一致。
- `description`：清晰描述何时触发、输入输出是什么，避免过于宽泛。

## 内容结构建议

1. **目标与适用场景**：明确解决自媒体流程中的哪一环。
2. **输入信息**：列明需要向用户确认或读取的上下文（赛道、平台、人设、目标受众）。
3. **执行步骤**：分步骤给出可落地的操作指令与判断标准。
4. **输出格式**：给出固定模板，保证交付物可直接发布或进入下一环节。
5. **质量检查清单**：发布前自检项（去 AI 味、合规、钩子强度等）。

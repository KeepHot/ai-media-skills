---
name: ai-agent-engineering
description: AI 开发与 Agent 工程实践。用于设计 Prompt 架构、构建 MCP Server / Tool Calling、设计 Eval 评测集、排查 RAG 检索质量问题以及优化 Token 成本与延迟。
---

# AI Agent Engineering（AI 开发与 Agent 工程）

## 适用场景

- 设计结构化 System Prompt、Few-Shot 与输出 Schema
- 规划 Agent 架构（单 Agent / 多 Agent 编排 / Workflow / Tool Calling）
- 搭建离线与在线 Eval（评测指标、Golden Dataset、回归测试）
- 排查 RAG 召回率低、幻觉、上下文退化与 Token 成本过高问题

## 执行步骤

1. **明确边界与失败模式**：先定义任务输入/输出契约、延迟预算、成本上限及不可接受的失败类型（如幻觉、越权调用）。
2. **最小可行架构优先**：能用单次调用 + 结构化输出解决的，不上多步 Workflow；能用确定性代码解决的，不交给 LLM。
3. **工具与上下文设计**：
   - 工具描述写清触发条件、参数约束与错误返回格式。
   - 控制上下文噪音，采用渐进式披露（Progressive Disclosure）或摘要压缩。
4. **可观测与评测闭环**：给出至少 5 条覆盖正常/边界/对抗场景的测试用例及量化评分标准。

## 输出格式

```markdown
## 1. 架构方案与选型理由
## 2. Prompt / Tool Schema 设计
## 3. Eval 评测集与通过标准
## 4. 成本、延迟与风险控制
```

# 项目正式文档模型

本文件由 `embedded-project-governance` 按具体项目情况应用。模板目录是映射依据，不要求每个项目都创建所有类别。

## 文档类型与最低内容

| 类型 | 最低内容 | 默认归档映射 |
|---|---|---|
| 项目简介/章程 | 目标、范围、非目标、阶段、外部依赖、待确认项 | 产品仓库 `00_Project_Management/` |
| 需求导入/约束 | 原始输入、来源、约束、问题、确认人和状态 | 产品仓库 `00_Project_Management/` |
| MRD/PRD/需求规格 | 目标用户/场景（适用时）、功能与非功能需求、优先级、验收标准、假设 | 产品管理文档目录 |
| 需求追踪矩阵 | 需求 ID、来源、设计项、实现模块、验证项、状态 | CSV/XLSX，随需求版本归档 |
| 功能图谱/流程 | 功能分解、触发、输入输出、状态/异常、依赖 | Markdown + Mermaid；产品仓库 `01_Function_Map/` |
| 风险/DFMEA | 原因、影响、严重性/优先级、措施、责任人、状态 | CSV/XLSX 或 Markdown 表格；项目风险目录 |
| 硬件架构/资源 | 芯片/器件、接口/资源、供电/边界、来源证据、未决项 | Markdown + 原理图/PCB/BOM 原件；产品仓库 `02_Hardware/` |
| 固件/软件架构 | 层次、模块职责、依赖方向、接口、状态归属、并发和验证 | Markdown + Mermaid；固件框架 `00_Docs/` |
| 接口/协议说明 | 参与方、数据/状态、时序、错误处理、兼容性、验证条件 | Markdown；关联需求与设计 ID |
| 验证计划/记录 | 需求 ID、环境、步骤/命令、预期/实际、证据、未验证项 | Markdown + CSV/XLSX；项目测试/DevOps 目录 |
| 构建/烧录/调试手册 | 工具/版本、入口、可复现命令、产物、限制、失败处理 | Markdown + 可执行脚本；固件工程工具目录 |
| 决策记录 | 背景、候选、决定、理由、影响、确认者、替代项 | 每个重大决定一份 Markdown，使用 `DEC-*` ID |
| 变更/发布/交接报告 | 范围、关联需求、验证证据、风险、未完成项、下一步 | Markdown；由 Change Report 或 Intake 生成 |
| AI 协作规则/状态 | 读取顺序、边界、项目状态、Skill 清单、任务/验证记录 | `.ai/` 和 Agent 入口；由 Team Sync/Guardrails 维护 |
| 编码规范 | 格式、命名、注释、例外、工具配置、审查规则 | `.ai/coding-standard.md` 和适用工具配置；由 Coding Standard 维护 |

## Markdown 元数据

正式说明文档使用 YAML frontmatter：

```yaml
---
doc_id: DOC-<type>-<number>
title: <document title>
type: <controlled document type>
status: draft
version: 0.1
source: <user input, repository path, URL, or source revision>
owner: <role or person>
created: YYYY-MM-DD
updated: YYYY-MM-DD
related: []
---
```

`status` 至少使用 `draft`、`in_review`、`active`、`superseded`、`archived`。待确认内容不得标成 `active` 决策。`source` 应能追溯到输入、文件路径、URL 或锁定 revision；AI 推断明确标为假设/待确认。

矩阵使用 CSV/XLSX，机器配置使用 YAML/JSON，图使用 Mermaid 或原始设计工具文件。供应商手册、原理图、CAD 等保留原始文件，不以 AI 摘要替代原件。

## 索引和位置映射

- 产品项目中若有 `00_Project_Management/`，默认在该目录维护 `DOCUMENT_INDEX.md`。
- 独立固件工程默认在 `00_Docs/DOCUMENT_INDEX.md` 维护索引。
- 旧项目不搬迁文档树；若存在多个文档根，索引登记实际权威位置及路径映射，不复制正文。
- 两种默认位置均不存在时，先向用户提出文档根位置建议并取得确认，再创建索引。
- 索引记录文档 ID、标题、类型、状态、版本、来源、owner、路径和关联项；索引本身不替代正文，也不维护任务状态。

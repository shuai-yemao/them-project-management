# 项目正式文档模型

本文件由 `embedded-project-governance` 按具体项目情况应用。模板目录是映射依据，不要求每个项目都创建所有类别。

## 七类正式必需项目文档

每个项目按范围和阶段判定文档是否适用。必需文档在对应阶段完成；阶段尚未到达时不创建空白占位。项目计划、PRD、SRS、适用的软硬件设计和验证计划/用例属于开发阶段基线；测试报告在实际验证执行后形成；版本/交付报告在交付时形成；一份合并用户与运维内容的用户手册在用户交付/运维移交前完成。日常变更过程记录复用 `.ai/TASK_LOG.md`；只有项目流程、合同或合规明确要求正式申请/影响评估/审批时，才记录独立的正式变更材料，并沿用既有责任人与流程。

若 `.ai/` 中已有文档在内容、受众、状态和生命周期上完整满足某项正式文档职责，则登记并链接现有权威来源，不再复制正文；部分满足时记录缺口，只补必要内容。文件名相似本身不足以判定等价。

| 正式文档 | 最低内容/追溯要求 | 正文 owner | 阶段与默认归档映射 |
|---|---|---|---|
| 项目计划 | 目标/成功条件、范围/非目标、里程碑/完成条件、资源/外部依赖、风险/待确认项、阶段状态；链接已有 `.ai/PROJECT_STATUS.md`，不自动创建。 | `embedded-project-plan` | 启动与规划；产品项目管理文档区，旧项目按现有文档根映射。 |
| 产品需求（PRD） | 产品/用户目标、功能与约束、优先级和验收条件。 | `mrd-to-prd` | 需求基线；产品项目管理文档区，旧项目按现有路径。 |
| 软件需求规格（SRS） | 软件范围/接口/约束、可验证功能与适用的非功能需求、假设/待确认项；需求 ID 追溯 PRD、设计和验证项。与 PRD 分开维护和版本化。 | `embedded-software-requirements` | 软件需求基线；产品项目管理文档区或既有需求目录。 |
| 软件/固件设计 | 架构、模块职责、关键接口、约束及必要的异常/安全设计；关联需求和验证项。 | THEM Architecture 的 `embedded-architecture-planner` | 设计阶段；固件工程 `00_Docs/` 或既有设计文档位置。 |
| 硬件设计 | 硬件架构、器件/接口/资源、设计约束及来源证据；关联需求和验证项。与软件/固件设计分别成文。 | them-hardware 对应设计 Skill | 硬件设计阶段；产品既有硬件文档位置。 |
| 验证计划/用例与测试报告 | 计划包含需求覆盖、环境、步骤、预期结果和通过条件；报告记录实际版本/环境、结果/证据、未验证项和遗留风险。未执行不得推断为通过。单元测试沿用现有 owner；系统/集成/产品验收文档由验证插件新增 owner 负责。 | them-verification：`embedded-unit-test-generator`（单元）；`embedded-test-documentation`（系统/集成/产品验收） | 计划/用例在开发验证阶段；报告在实际执行后；产品项目测试区或工程现有验证目录。 |
| 版本/交付报告 | 交付范围、版本/产物、关联需求与变更、验证证据、风险/未完成项和后续安排。 | `embedded-change-report` | 发布/交付阶段；既有发布/交付报告位置。 |
| 用户手册（含运维内容） | 适用版本、用途、前提/安全、用户操作、部署/配置/维护、故障恢复/升级回退、限制/支持；链接工程 Runbook，不另建运维手册。 | `embedded-user-manual` | 用户交付/运维移交前；项目根既有文档位置，不创建专用目录。 |
| 日常变更记录 | 目标、变更文件、验证、结果、风险和下一步；不重复建立台账。 | `embedded-team-sync` 管理既有 `.ai/TASK_LOG.md` | 开发过程；`.ai/TASK_LOG.md`。 |

每个项目根据产品范围与生命周期记录适用、不适用或待确认状态及理由。以上归档映射是默认值；项目根/工程根不一致时由治理映射记录权威位置。新项目在其已选模板目录中按映射创建；旧项目保留原目录、命名和风格。若没有确认的项目/工程文档根，不擅自新建目录，先提出路径并取得确认。README 可作导航；AGENTS 仅承载协作规则。

## 其他文档类型与最低内容

以下类型按项目需要补充，不替代上表正式必需文档；适用性仍由项目阶段和范围决定。

| 类型 | 最低内容 | 默认归档映射 |
|---|---|---|
| 项目简介/章程 | 目标、范围、非目标、阶段、外部依赖、待确认项 | 产品仓库 `00_Project_Management/` |
| 需求导入/约束 | 原始输入、来源、约束、问题、确认人和状态 | 产品仓库 `00_Project_Management/` |
| 需求追踪矩阵 | 需求 ID、来源、设计项、实现模块、验证项、状态 | CSV/XLSX，随需求版本归档 |
| 功能图谱/流程 | 功能分解、触发、输入输出、状态/异常、依赖 | Markdown + Mermaid；产品仓库 `01_Function_Map/` |
| 风险/DFMEA | 原因、影响、严重性/优先级、措施、责任人、状态 | CSV/XLSX 或 Markdown 表格；项目风险目录 |
| 接口/协议说明 | 参与方、数据/状态、时序、错误处理、兼容性、验证条件 | Markdown；关联需求与设计 ID |
| 构建/烧录/调试手册 | 工具/版本、入口、可复现命令、产物、限制、失败处理 | Markdown + 可执行脚本；固件工程工具目录 |
| 决策记录 | 背景、候选、决定、理由、影响、确认者、替代项 | 每个重大决定一份 Markdown，使用 `DEC-*` ID |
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
applicability: applicable
applicability_reason: <required when not applicable or pending>
---
```

`status` 至少使用 `draft`、`in_review`、`active`、`superseded`、`archived`。`applicability` 使用 `applicable`、`not_applicable` 或 `pending`；后两种状态必须给出理由，并记录在 `DOCUMENT_INDEX.md` 或既有同类项目索引/状态表中。待确认内容不得标成 `active` 决策。`source` 应能追溯到输入、文件路径、URL 或锁定 revision；AI 推断明确标为假设/待确认。

矩阵使用 CSV/XLSX，机器配置使用 YAML/JSON，图使用 Mermaid 或原始设计工具文件。供应商手册、原理图、CAD 等保留原始文件，不以 AI 摘要替代原件。

## 索引和位置映射

- 产品项目中若有 `00_Project_Management/`，默认在该目录维护 `DOCUMENT_INDEX.md`。
- 独立固件工程默认在 `00_Docs/DOCUMENT_INDEX.md` 维护索引。
- 旧项目不搬迁文档树；若存在多个文档根，索引登记实际权威位置及路径映射，不复制正文。
- 两种默认位置均不存在时，先向用户提出文档根位置建议并取得确认，再创建索引。
- 索引记录文档 ID、标题、类型、适用状态及理由、阶段、状态、版本、来源、owner、路径和关联项；不适用类别也留一条索引记录说明理由。索引本身不替代正文，也不维护任务状态。

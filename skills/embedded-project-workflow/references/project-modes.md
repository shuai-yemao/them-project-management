# 新旧项目模式阶段与交接

本表是流程路由契约。具体文档、代码和工具规则由表内负责 Skill 持有；实际调用前需读取该 Skill 的当前说明和项目证据。

## 新项目开发

| 阶段 | 负责 Skill | 输入 | 交付物/完成条件 | 后续交接 |
|---|---|---|---|---|
| 统一路由 | `embedded-project-workflow` | 用户目标、项目路径、是否已有代码、资料来源 | 记录新项目模式、阶段顺序和关键门禁 | 需求阶段 |
| 机会/需求 | `market-mrd-analyst`（仅需要市场机会分析时）；`mrd-to-prd`；`embedded-prd-to-logic` | 产品构想、业务/客户输入 | 适用时形成 MRD；形成 PRD、应用逻辑和待确认项 | 架构阶段 |
| 软硬件架构 | `embedded-architecture-planner`（固件）；外部 `them-hardware:prd-to-hardware-solution`（硬件，若可用） | 已确认需求、硬件资料、工程约束 | 固件层次/模块接口；硬件组成/资源方案；风险和验证建议。证据不足明确标记未知 | Governance/Builder/Scaffold |
| 文档规则映射 | `embedded-project-governance` | 已选产品/固件模板、正式文档类型与来源 | 文档类型/位置映射、frontmatter 和索引约定 | 产品仓库和固件工程 |
| 产品仓库 | `embedded-minimal-project-builder` | `embedded-product-project` 默认 URL 或 local path、产品资料、已确认目标路径 | 产品级仓库和资料归档；不混入固件内部层次 | 固件工程 |
| 最小固件工程 | `embedded-project-scaffold` | `embedded_framework` 默认 URL 或 local path、确认过的芯片/板卡资料、工具链 | 框架映射下的最小可构建工程或明确构建阻塞、来源映射和验证状态 | 公共规则初始化 |
| 公共规则 | `embedded-team-sync`、`embedded-coding-standard`、`embedded-llm-guardrails`；规则映射由 Governance 协调 | 仓库结构、语言、工具链、团队偏好 | `.ai/` 团队规则/状态、代码格式与注释规范、AI 边界文件各归其 owner，互相引用不复制 | 验证与交接 |
| 验证/交接 | `embedded-project-workflow` 路由验证能力；`embedded-team-sync`、`embedded-change-report` 记录 | 最小工程、构建环境、验证目标 | 验证证据、未验证项、风险、下一步及项目状态/变更报告 | 后续项目开发 |

## 旧项目接手

| 阶段 | 负责 Skill | 输入 | 交付物/完成条件 | 后续交接 |
|---|---|---|---|---|
| 统一路由 | `embedded-project-workflow` | 已有仓库/项目路径、用户接手目标 | 确认旧项目模式；不触发模板重建 | Intake |
| 工程接手 | `embedded-project-intake` | 源码、配置、硬件和构建资料 | 有证据的工程画像、模块/调用关系、关键路径、风险/未知项和接手报告 | 文档/规范审计 |
| 文档审计 | `embedded-project-governance` | 现有文档、README、AI 规则、索引 | 将现有文件映射到文档类型，标记存在/缺失/冲突/过期；保留目录结构并提出渐进建议 | 团队状态/规范 |
| 团队状态 | `embedded-team-sync` | 现有 `.ai/` 文件和交接记录 | 维护共享规则/状态/任务日志/快照；不覆盖已有文件，不改写旧任务记录 | 代码规范/边界 |
| 编码与 AI 边界 | `embedded-coding-standard`、`embedded-llm-guardrails` | 源码风格、构建工具、受保护区域 | 记录现有格式/注释基线和编辑边界；建议缺口，不执行全仓格式化 | 架构演进 |
| 架构演进 | `embedded-architecture-planner` | Intake 证据和用户选定目标 | 提出渐进式架构方案；尊重既有代码、生成文件和已验证行为 | 指定实现任务 |
| 变更交接 | `embedded-change-report`、`embedded-team-sync` | 实际 diff、验证记录 | 变更报告与更新后的当前项目状态；未做的验证明确标记 | 下一工作项 |

## 公共规则

- 两模式共享 Governance、Team Sync、Coding Standard 和 Guardrails，但各自职责不可互相取代。
- 需求或验收基线未确认时不进入正式架构/工程实现交接。
- 新项目模板和旧项目现有结构必须区分；旧项目只在用户明确选定的新子工程中应用模板。
- 阶段交接只传递可核验的产物、来源、状态和未决项；不得把建议当成已批准决定。

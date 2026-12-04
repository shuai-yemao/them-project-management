# THEM Project Management 插件优化 Spec

## 元数据

| 字段 | 值 |
|---|---|
| Request ID | REQ-PM-OPT-001 |
| Spec 状态 | 已确认（用户指示进入 Plan 阶段） |
| Spec 力度 | `full` |
| Spec 版本 | v0.3（用户确认名称代理链接范围及单写者运行假设，2026-12-03） |
| Spec 叠加门禁 | `versioned` |
| 项目路径与基线 | `C:\Users\shuaitan2\Desktop\mcu-workbench-host_ai\codex\plugin-split\artifacts\public-repositories\staging\them-project-management` @ `develop` / `138ab91610a881dba093f846923bc629f6774991` |
| 目标交付 | 本 Spec；不包含本 Spec 后续的 `plan.md`、`task.md` 或实现改动 |
| 输入 | 用户确认的 THEM Project Management 两模式优化计划及本仓库基线 |
| 模板来源 | `https://github.com/shuai-yemao/embedded-product-project`；`https://github.com/shuai-yemao/embedded_framework` |
| 模板版本策略 | 默认使用仓库 URL；允许本地 checkout 覆盖；项目初始化时记录实际分支或提交 |
| 可信等级 | `confirmed`：用户明确决定或仓库/模板可直接证明；`inferred`：由现有结构推导；`unverified`：需后续核验 |

> 本文是供用户审查的 Spec，不是实施授权。只有用户审查通过后，才能进入后续方案和任务阶段。

## 目录

- [1. 工程现状表](#1-工程现状表)
- [2. 文件施工清单](#2-文件施工清单)
- [3. 代码生成约束清单](#3-代码生成约束清单)
- [4. 验收测试清单](#4-验收测试清单)
- [5. 目标与范围](#5-目标与范围)
- [6. 两种项目开发模式](#6-两种项目开发模式)
- [7. 公共项目规范层](#7-公共项目规范层)
- [8. 旧 Doc Context 退役与数据清理](#8-旧-doc-context-退役与数据清理)
- [9. 风险、依赖与未决项](#9-风险依赖与未决项)

## 1. 工程现状表

| ID | 事实 | 证据 | 可信等级 | 影响 |
|---|---|---|---|---|
| F-01 | 插件目前注册 12 个 Skills；其中包含 `workflow-document-context`。 | `skill-map.json:5-74`；`tests/project-management-catalog.test.js:5-18` | confirmed | 新增两个 Skills、退役旧 Skill 时须同步清单、投影及测试。 |
| F-02 | 插件当前有独立 Doc Context runtime/CLI，支持 README 扫描/同步/校验、文档/对话/决策登记、handoff、提升、上下文选择和归档。 | `scripts/document-context-api.js:11`；`lib/document-context.js`；`lib/document-context-context-selector.js` | confirmed | 退役范围包括公开命令、底层模块、文档和专用测试。 |
| F-03 | `package.json` 暴露 8 个 `document-context:*` aliases；README 记录 CLI 命令和数据行为。 | `package.json:22-29`；`README.md:40-53,74` | confirmed | 更新包脚本与用户文档；不能留下失效用法。 |
| F-04 | Doc Context 项目状态保存在 `.mcu-workbench/document-context/`；README 配置位于相邻 `.mcu-workbench/document-context.json`。 | `lib/document-context-store.js:5-6`；`lib/document-context-readme.js:5-6` | confirmed | 需要逐项目清理工具；当前插件 checkout 本身不含该项目状态目录。 |
| F-05 | Team Sync 负责 `.ai/TEAM_RULES.md`、`PROJECT_STATUS.md`、`SKILL_REGISTRY.md`、追加式 `TASK_LOG.md` 和快照，不拥有正式文档索引生命周期。 | `skills/embedded-team-sync/SKILL.md:12-50`；`skills/embedded-team-sync/references/workflow.md` | confirmed | 保留 Team Sync 主责，避免与新治理 Skill 重叠。 |
| F-06 | Project Intake 生成旧工程的证据化接手报告；Change Report 生成正式工程变更报告。 | `skills/embedded-project-intake/SKILL.md:15-23,37-45`；`skills/embedded-change-report/SKILL.md:11-48` | confirmed | 两者不取代持续的项目文档治理。 |
| F-07 | Coding Standard 管理 `.ai/coding-standard.md` 和第三方编码规范审查；Guardrails 管 AI 修改边界。 | `skills/embedded-coding-standard/SKILL.md:15-44`；`skills/embedded-llm-guardrails/SKILL.md:8-29` | confirmed | 新治理 Skill 应引用并联动，不复制其权威内容。 |
| F-08 | Minimal Project Builder 当前使用自有仓库骨架和逐步确认；Scaffold 当前给出通用 `src/include/startup/linker` 工程布局。 | `skills/embedded-minimal-project-builder/SKILL.md:66-122`；`skills/embedded-project-scaffold/SKILL.md:21-50,68-78` | confirmed | 必须适配用户指定的产品仓库模板和固件框架。 |
| F-09 | 产品仓库模板包含项目管理、功能图谱、硬件、固件、软件、机械、FCT 和工具目录。 | 用户提供仓库及其 README；[embedded-product-project README](https://github.com/shuai-yemao/embedded-product-project) | confirmed | 产品项目文档以该模板为默认归档基线。 |
| F-10 | `embedded_framework` README 描述 `00_Config`、`00_Docs`、`01_App` 至 `05_Vendor`、`06_Toolchain`、`99_Utils` 分层及 MCU-Workbench 五层契约。 | [embedded_framework README](https://github.com/shuai-yemao/embedded_framework) | confirmed | 固件最小工程必须以该框架为默认基础，不得继续假设通用源码树就是目标结构。 |
| F-11 | README 曾声明根仓库兼容命令未来会切换到本仓库 Doc Context runtime；用户已确认没有其他调用者。 | 旧 `README.md:5,81`；用户本轮确认 | user-confirmed | 删除过时兼容承诺；退役前检查本插件内的 active caller，不再设置外部调用方门禁。 |
| F-12 | 目标 `00_Docs/04_需求文档/` 目录和 `spec.md` 在写入前不存在；工作树基线干净。 | 本次只读目录检查、`git status --short`、基线提交 `138ab916…` | confirmed | 本次仅新建 Spec 文件，不覆盖旧文件。 |

## 2. 文件施工清单

| ID | 动作 | 文件/目录范围 | 内容与理由 | 状态 |
|---|---|---|---|---|
| W-01 | 新增 | `skills/embedded-project-workflow/` | 新旧项目两模式统一入口；负责模式识别、阶段编排、交接检查和关键门禁，不取代 them-workflow 的全局需求 Router/Review Gate。 | 可施工（Spec 放行后） |
| W-02 | 新增 | `skills/embedded-project-governance/` | 取代旧 Context Skill，定义项目文档分类、格式、索引、状态、来源，以及 README 快速概览规范和项目级文档审计流程。 | 可施工（Spec 放行后） |
| W-03 | 修改 | `skills/embedded-minimal-project-builder/`、`skills/embedded-project-scaffold/` | 分别接入产品仓库模板和 `embedded_framework`；支持 URL 默认/local path override，记录实际模板版本。采用关键阶段门禁，取消无必要的逐小步暂停。 | 可施工（Spec 放行后） |
| W-04 | 修改 | `skills/embedded-team-sync/`、`skills/embedded-coding-standard/`、`skills/embedded-llm-guardrails/`、`skills/embedded-project-intake/`、`skills/embedded-change-report/` 及需求相关 Skills | 明确权威产物和调用边界；新旧模式共享治理、AI 协作边界、代码规范、任务同步与变更报告。 | 可施工（Spec 放行后） |
| W-05 | 新增 | 新治理 Skill 下的按项目清理工具及说明 | 对单个显式项目根目录提供 dry-run 与显式 apply 清理，删除 Doc Context 专属项目状态；不提供全盘扫描或自动清理。 | 可施工（Spec 放行后） |
| W-06 | 删除/调整 | `skills/workflow-document-context/`、`lib/document-context*.js`、`scripts/document-context-api.js`、对应 npm aliases 和 Doc Context 专用测试 | 新治理 Skill/Team Sync 承接明确职责后，退役旧 Skill 与 runtime/CLI。`lib/contracts.js` 仅删除经依赖检查确认的 Doc Context 专用代码，不得整体删除通用契约能力。 | 待下游依赖核验 |
| W-07 | 修改 | `skill-map.json`、`plugin.json`、Codex/Cursor manifests、marketplace 描述、README、测试目录和校验脚本 | 注册两个新 Skills，移除旧 Skill/CLI 描述和测试契约，修正 T-010 兼容性陈述；所有宿主投影保持一致。 | 可施工（Spec 放行后） |
| W-08 | 本次不修改 | 两个模板仓库、them-workflow 插件、其他外部仓库和用户业务代码 | 用户明确本次优化仅针对 Project Management 插件；外部仓库只作为模板或调用方证据。 | 明确排除 |

**文件范围与依赖门禁：** W-06 实施前必须盘点本插件内的 active caller、命令入口和宿主投影。用户已确认没有其他调用者，因此不要求检查或修改根仓库及其他外部仓库；插件内仍有 active caller 时，先在本仓库移除/替换后再退役。历史 Spec、plan 和变更记录中可保留旧名称作为审计证据。

## 3. 代码生成约束清单

| ID | 约束类别 | 必须满足 | 禁止事项 | 状态 |
|---|---|---|---|---|
| G-01 | 职责边界 | `embedded-project-workflow` 只路由与设门禁；`embedded-project-governance` 管正式项目文档规则；Team Sync、Coding Standard、Guardrails、Intake、Change Report 各自保留本 Spec 指定的权威产物。 | 同一状态或规范被两个 Skills 同时作为权威维护。 | 已确认 |
| G-02 | 全局工作流边界 | 两模式入口与治理 Skill 不得替代 `workflow-requirements-router`、Challenge、Review Gate，也不得绕过正式 Spec 门禁。 | 以 PM 工作流直接批准需求、改变 them-workflow 的 Review Gate 或跳过 Spec。 | confirmed |
| G-03 | 新项目模板 | 产品资料模板为 `embedded-product-project`；固件工程模板为 `embedded_framework`。默认 URL，可覆盖为本地路径；记录实际 branch/commit。路径、来源不可确认时标注待确认。 | 把产品归档目录与固件源码层混成一个模板；静默下载/覆盖模板或厂商源码。 | 已确认 |
| G-04 | 项目文档规范 | 正式文档按项目模板映射存放；Markdown 说明文档使用统一元数据：`doc_id`、`title`、`type`、`status`、`version`、`source`、`owner`、`created`、`updated`、`related`。矩阵用 CSV/XLSX，配置用 YAML/JSON，图用 Mermaid 或保留原始设计格式。 | 把 AI 推断写成项目批准的事实；复制维护同一事实的多个主文档。 | 已确认的需求类别；字段格式为 Spec 约束 |
| G-05 | AI 文档规则 | AI 入口文档说明读取顺序、可改范围、禁改区和验证入口，并链接正式项目文档；Team Sync/Guardrails 维护各自 `.ai/` 文件。 | 用 AI 指令文件替代需求、架构、测试或决策文档；在入口文件重复复制完整规范。 | 已确认 |
| G-06 | 编码与注释规范 | `embedded-coding-standard` 是代码格式、命名、注释、格式化/静态检查配置的唯一权威；初始化时读取工程和框架约定，能自动执行的规则写入工具配置。 | 没有证据时硬编码 C/C++ 风格或宣称符合 MISRA/CERT 等外部标准。 | 已确认 |
| G-07 | 源码结构 | 新工程和插件脚本应保持单一职责、明确接口、可测试边界；C/C++ 的 SOLID 约束按项目语言和 Review Gate 审核要求执行。 | 在 Spec 阶段生成生产代码；把未验证脚手架或外部模板修改声称为已验证。 | 已确认 |
| G-08 | 清理工具安全边界 | 必须要求单一绝对 `--project-root`；默认仅预览；实际删除须显式 `--apply`；规范化目标路径并保证目标位于该项目根下；仅删除 `.mcu-workbench/document-context/` 和其专属配置 `.mcu-workbench/document-context.json`；报告每个目标的结果。沿根、祖先和目标路径拒绝 Node `lstat().isSymbolicLink()` 可证明的名称代理链接（符号链接/junction），并校验规范化路径不发生重定向且目标严格包含于根内。 | 全盘搜索、批量清理多个项目、跟随已检测链接到根目录外、删除 `.mcu-workbench` 其他内容、自动随插件升级删除项目数据。任意非名称代理 reparse tag 检测不属于本工具承诺范围。`--apply` 的操作前提是单写者：运行期间没有其他进程修改、重命名、替换或创建目标根及路径组件；不能确保时不得执行 `--apply`。不承诺抵御并发/恶意文件系统替换。 | user-confirmed |
| G-09 | README 定位 | README 面向首次阅读项目的人，提供精简项目画像、主要组成/架构、重要入口和详细资料链接。详细文件清单、需求索引、任务历史、完整设计和验证矩阵放到各自正式文档。 | 自动生成冗长的逐目录/逐文件 README 内容；把 README 当文档注册表或项目状态库；未经确认改写现有 README。 | user-confirmed |
| G-10 | 数据退役 | 不迁移旧 Doc Context 索引、事件、handoff 或 README 状态；用户明确选择删除。清理仅逐项目显式执行，且清理范围可审计。 | 自动迁移或自动删除；将旧事件/会话数据复制进新 Team Sync 日志。 | user-confirmed |

**适用 SOLID 原则：** runtime 退役及清理脚本实施时，单一职责（清理工具只做限定范围的预览/清理）、开放封闭（路径规则集中且可校验）、依赖倒置/接口隔离（文件删除逻辑与 CLI 参数解析分离）适用；不适用项由实施方案引用证据说明。实现后的质量检查按项目现有质量门禁与适用 `tools-quality` 规则执行，不在本 Spec 中声称检查已通过。

## 4. 验收测试清单

| ID | 证据等级 | 验收项 | 命令/条件 | 预期结果 | 状态 |
|---|---|---|---|---|---|
| V-01 | 静态/人工评审 | 两模式入口与阶段职责完整 | 对照本 Spec 第 6 节和 Skill 文档 | 新项目/旧项目路由、阶段输入输出和负责 Skill 一一对应；无循环路由或职责空档。 | 待实施 |
| V-02 | 静态/人工评审 | 新旧项目模板映射正确 | 检查 builder/scaffold 文档、默认 URL 和 local override | 产品资料仓库与固件工程框架分开；模板版本记录；不修改模板仓库。 | 待实施 |
| V-03 | 静态/人工评审 | 文档、AI 文件及代码规范权威归属唯一 | 对照治理、Team Sync、Coding Standard、Guardrails 文档 | 正式文档规则、团队状态、AI 修改边界、代码格式/注释规范各有唯一 owner。 | 待实施 |
| V-04 | 主机/临时目录 | 清理工具默认 dry-run | 创建临时工程，放置目标目录、配置文件和 `.mcu-workbench` 其他文件；不传 `--apply` | 仅报告两个目标，不删除文件。 | 待实施 |
| V-05 | 主机/临时目录 | 显式清理只删除 Doc Context 数据 | 对临时工程使用单一绝对 root 并传 `--apply` | 删除 `.mcu-workbench/document-context/` 与其专属配置；保留 `.mcu-workbench` 其他内容、README 及源工程。报告精确结果。 | 待实施 |
| V-06 | 主机/安全 | 清理拒绝越界和多工程目标 | 相对路径、缺失 root、目标路径逃逸、根/祖先/目标上的 Node 可证明名称代理链接（symlink/junction）；按 G-08 单写者假设运行 | 返回非成功结果，不触碰 root 外文件，不进行递归全盘扫描；不声称检测非名称代理 reparse tag 或抵御违反单写者假设的并发替换。 | 待实施 |
| V-07 | 插件集成 | 新 Skill manifests、映射和投影一致；旧入口退役完整 | 执行项目现有 manifest/link/projection 校验和测试 | 两个新 Skills 在所有宿主 catalog 一致；旧 Skill、CLI aliases 和 README 用法不再呈现；保留的兼容能力有明确说明。 | 待实施 |
| V-08 | 静态/发布 | 插件内旧入口和调用关系处理完成 | 搜索当前可执行入口、活跃 manifests/catalog/projections、README 使用说明及插件内部 active callers | 插件内无指向已删除 CLI/runtime/Skill 的 active caller；README 中无未证实的 T-010 委托承诺；历史 Spec/plan 可保留退役记录。 | 待实施 |
| V-09 | 范围 | 本 Spec 阶段只写 Spec | 检查本次变更集 | 仅有本 Spec 新文件；无 `plan.md`、`task.md`、代码、模板仓库或用户项目数据改动。 | 本次已满足 |

## 5. 目标与范围

### 5.1 目标

1. 为 THEM Project Management 建立新项目开发和旧项目接手两种清晰、可交接的流程。
2. 让新项目从需求转化、软硬件架构、产品仓库初始化推进到基于用户工程框架的最小可用工程与验证计划。
3. 建立项目文档、AI 协作文档、代码格式和注释规范的明确分工与产物契约。
4. 移除不完整的 `workflow-document-context` Skill 与 Doc Context runtime/CLI，由新治理 Skill 承接仍需要的项目文档规范/索引职责，并提供逐项目旧数据清理能力。

### 5.2 范围

- 仅修改当前 `them-project-management` 插件仓库。
- 新增 `embedded-project-workflow`、`embedded-project-governance` 两个 Skills；其余现有 Skill ID 保持不变。
- 更新产品仓库和固件工程模板的消费规则；模板源仓库仍在外部维护。
- 旧 Context 数据不迁移；对每个指定项目提供显式清理步骤/工具。

### 5.3 非目标

- 本次 Spec 不实现插件代码，不生成 `plan.md`/`task.md`。
- 不直接修改 `embedded-product-project`、`embedded_framework`、`them-workflow`、根仓库或任何用户固件项目。
- 不替代需求分析、硬件设计、代码规范审查、构建/烧录/目标板验证等专用 Skills。
- 不自动初始化、覆盖或删除用户工程文件。

## 6. 两种项目开发模式

### 6.1 新项目开发

| 阶段 | 负责 Skill | 输入 | 交付物/完成条件 |
|---|---|---|---|
| 统一路由 | `embedded-project-workflow` | 用户目标、是否已有代码、资料来源 | 确认新项目模式、阶段顺序、关键门禁。 |
| 机会与需求 | `market-mrd-analyst`（需要市场机会分析时）；`mrd-to-prd`；`embedded-prd-to-logic` | 产品构想、业务/客户输入 | MRD（适用时）、PRD、应用逻辑及待确认项。 |
| 软硬件架构 | `embedded-architecture-planner` 负责固件架构；硬件架构交接给外部 `them-hardware:prd-to-hardware-solution`（可用时） | 已确认需求、硬件资料、工程约束 | 硬件组成/资源方案、固件分层/模块接口、风险和验证建议；证据不足标记未确认。 |
| 项目文档规范 | `embedded-project-governance` | 已选产品模板、正式文档分类和来源 | 初始化项目文档类型、格式、位置映射、索引/元数据规则。 |
| 产品仓库建立 | `embedded-minimal-project-builder` | `embedded-product-project` URL 或本地副本、产品资料 | 产品级项目仓库和资料归档；不把固件内部层次混进产品管理目录。 |
| 最小固件工程 | `embedded-project-scaffold` | `embedded_framework` URL 或本地副本、已确认芯片/板卡资料 | 基于框架产生最小、可构建目标和来源映射；工具环境缺失时说明阻塞，不猜测硬件参数。 |
| 公共规则初始化 | Governance 调度；`embedded-team-sync`、`embedded-coding-standard`、`embedded-llm-guardrails` 各自写入所属规范 | 仓库结构、语言、工具链、团队偏好 | AI 协作文件、代码格式/注释规范和边界文件建立且互相引用、不互相复制。 |
| 验证与交接 | `embedded-project-workflow` 调用项目验证能力；`embedded-team-sync`、`embedded-change-report` 记录 | 最小工程、构建环境、验证目标 | 验证证据/未验证项、风险、下一步和项目状态记录。 |

### 6.2 旧项目接手

| 阶段 | 负责 Skill | 输入 | 交付物/完成条件 |
|---|---|---|---|
| 统一路由 | `embedded-project-workflow` | 已有仓库/项目路径 | 确认旧项目模式；不触发模板重建。 |
| 工程接手 | `embedded-project-intake` | 源码、配置、硬件和构建资料 | 有源码证据的工程画像、模块/调用关系、关键路径、风险、未知项及接手报告。 |
| 文档与规范审计 | `embedded-project-governance` | 现有项目文档、README、AI 规则 | 按文档类型映射已有文件，识别缺失/冲突/过期项；保留现有结构，列出渐进补齐建议。 |
| 团队状态 | `embedded-team-sync` | 现有 `.ai/` 文件和交接记录 | 读取/维护团队规则、状态、任务日志和快照，不覆盖已有文件或改写旧任务记录。 |
| 编码规范/边界 | `embedded-coding-standard`、`embedded-llm-guardrails` | 源码风格、构建工具和受保护区域 | 记录现有格式/注释基线；仅建议缺口，不执行全仓库格式化；逐任务定义允许修改区域。 |
| 架构演进 | `embedded-architecture-planner` | Intake 证据、用户选定目标 | 提供渐进式架构方案；尊重已有代码、生成文件和已验证行为。 |
| 变更交接 | `embedded-change-report`、`embedded-team-sync` | 实际 diff、验证记录 | 生成正式变更报告并更新当前状态；未执行的构建/测试/烧录明确标为未验证。 |

### 6.3 阶段门禁

- 需求基线和验收标准未确认时，不进入正式架构/工程实现交接。
- 架构决策需要改变硬件资源、层次边界、公共接口或验证方式时，确认后再进入项目生成阶段。
- 复制/写入项目文件前，确认目标路径与覆盖范围；Git 初始化前，确认仓库路径和初始化操作；执行硬件操作前，确认目标设备和操作范围。
- 其他只读扫描、资料整理和可逆规范草案可连续推进；任何现有数据覆盖或项目级清理都需要显式逐项目操作。

## 7. 公共项目规范层

### 7.1 Skills 权威边界

| Skill | 权威职责/产物 |
|---|---|
| `embedded-project-workflow` | 模式识别、阶段编排、阶段门禁与 Skill 交接契约；不持有需求、文档或代码规范的重复副本。 |
| `embedded-project-governance` | 正式项目文档 taxonomy、命名/格式/位置映射、元数据、状态、来源、索引和 README 快速概览规范。 |
| `embedded-team-sync` | `.ai/TEAM_RULES.md`、`.ai/PROJECT_STATUS.md`、`.ai/SKILL_REGISTRY.md`、追加式 `.ai/TASK_LOG.md`、项目快照。 |
| `embedded-coding-standard` | `.ai/coding-standard.md`、代码格式/命名/注释规范、格式化与静态检查配置及第三方标准审查选择。 |
| `embedded-llm-guardrails` | `.ai/LLM_RULES.md`、`.ai/LLM_BOUNDARY.md` 和每项任务的代码编辑边界。 |
| `embedded-project-intake` | 旧工程证据化分析及 Markdown/HTML 接手报告。 |
| `embedded-change-report` | 功能、修复、验证、发布/交付变更报告。 |

### 7.2 文档分类与格式

| 文档类型 | 最低内容 | 主格式/归档位置 |
|---|---|---|
| 项目简介/项目章程 | 目标、范围、非目标、产品阶段、外部依赖和待确认项 | Markdown；产品仓库 `00_Project_Management/` |
| 需求导入与约束 | 输入来源、原始要求、约束、问题、确认人/状态 | Markdown；产品仓库 `00_Project_Management/` |
| MRD/PRD/需求规格 | 目标用户/场景（适用时）、功能和非功能需求、优先级、验收标准、假设 | Markdown；产品管理文档目录 |
| 需求追踪矩阵 | 需求 ID、来源、设计项、实现模块、验证项、状态 | CSV/XLSX；和对应需求版本一起归档 |
| 功能图谱/功能流程 | 功能分解、触发、输入输出、状态/异常、依赖 | Markdown + Mermaid；`01_Function_Map/` |
| 风险/DFMEA | 风险原因、影响、严重性/优先级、措施、责任人、状态 | CSV/XLSX 或 Markdown 表格；项目风险管理目录 |
| 硬件架构/资源说明 | 芯片/器件、接口和资源、供电/边界、来源证据、未决项 | Markdown + 原理图/PCB/BOM 原件；`02_Hardware/` |
| 固件/软件架构 | 层次、模块职责、依赖方向、接口、状态归属、并发和验证 | Markdown + Mermaid；固件框架 `00_Docs/` |
| 接口/协议说明 | 参与方、数据/状态、时序、错误处理、兼容性和验证条件 | Markdown；关联需求与设计 ID |
| 验证计划/记录 | 需求 ID、环境、步骤/命令、预期/实际结果、证据、未验证项 | Markdown + CSV/XLSX；测试/DevOps 文档目录 |
| 构建/烧录/调试手册 | 工具/版本、入口、可复现命令、产物、限制和失败处理 | Markdown + 可执行脚本；固件工程工具目录 |
| 决策记录 | 背景、候选项、决定、理由、影响、确认者、替代项 | 每个重大决定一份 Markdown，使用 `DEC-*` ID |
| 变更/发布/交接报告 | 变更范围、关联需求、验证证据、风险、未完成项、后续动作 | Markdown；由 `embedded-change-report` 或 Intake 生成 |
| AI 协作规则/状态 | 读取顺序、边界、项目状态、Skill 清单、任务/验证记录 | Markdown；`.ai/` 和项目 Agent 入口文件，由 Team Sync/Guardrails 维护 |
| 编码规范 | 格式、命名、注释、例外、工具配置和审查规则 | `.ai/coding-standard.md` 加适用配置，由 Coding Standard 维护 |

- Markdown 正式文档使用 YAML frontmatter：`doc_id`、`title`、`type`、`status`、`version`、`source`、`owner`、`created`、`updated`、`related`。`status` 至少区分 `draft`、`in_review`、`active`、`superseded`、`archived`；待确认内容不能标成 `active` 决策。
- 表格矩阵使用 CSV/XLSX；机器配置使用 YAML/JSON；架构/流程图使用 Mermaid 或保留原始设计工具文件；供应商手册、原理图、CAD 等保留原件并登记来源/版本。
- 索引默认放在模板已有文档管理根：存在产品仓库 `00_Project_Management/` 时使用其下 `DOCUMENT_INDEX.md`；独立固件工程使用 `00_Docs/DOCUMENT_INDEX.md`。旧项目不搬迁文档树；若两个位置同时存在，索引登记实际权威位置和映射，不复制正文。两者都不存在时，先由用户确认文档根目录再创建索引。
- README 是面向读者的快速入口，内容限于项目目的/范围、主要系统组成或高层架构、关键目录/工程入口、构建入口（有证据时）和详细文档链接；不自动展开完整文件/目录清单。
- `embedded-project-governance` 将类型映射到 `embedded-product-project` 的既有分类或固件框架的 `00_Docs`；不得强行创建平行、重复的文档树。
- AI 文档只引用正式文档 ID/路径，不复制其完整正文；正式项目文档不能把 AI 推断标为批准决策。

### 7.3 旧项目规范处理

`embedded-coding-standard` 初始化的项目编码规范必须覆盖：文件/类型/函数/变量/宏命名；缩进、换行、include 顺序、头文件保护和文件组织；注释语言、文件说明和公共 API 注释格式；参数/返回值、单位/范围、阻塞/并发/ISR/DMA/硬件时序等必要语义注释；格式化/静态检查工具、命令、版本和例外记录。数值型格式参数、命名样式和 API 注释模板从所选工程框架和项目既有代码确认后写入，不凭空设定。

能自动执行的规则写入项目适用的 `.clang-format`、`.editorconfig`、静态检查或同类配置；不适用的语言/工具不创建空配置。编码规范的本地权威文件为 `.ai/coding-standard.md`；AI 入口只链接该文件。第三方 MISRA/CERT 等合规声明必须有明确标准版本、适用范围和审查证据。

旧项目先扫描实际格式和注释风格，标记“已存在/缺失/冲突/未知”。不得因初始化规范而全仓库重排；对既有规范的更改按单独需求评审。

## 8. 旧 Doc Context 退役与数据清理

1. 新 `embedded-project-governance` 接管正式项目文档类型/格式/索引、文档来源与生命周期，以及 README 快速概览规范；`embedded-team-sync` 接管任务/会话状态和团队快照；`embedded-project-intake` 负责一次性旧项目现状报告。
2. Doc Context 的文档/决策注册和正式文档状态在新治理规范中以项目文档索引与 frontmatter 表达；对话级 handoff 不再保留为独立 Doc Context 数据系统，而由 Team Sync 的快照/任务记录承载必要任务状态。
3. 不迁移旧 `.mcu-workbench/document-context` 数据。用户选择按项目清理；旧文档/决策索引、事件、对话 handoff 和 README 状态数据被视为退役数据。
4. 新治理 Skill 附带一次性清理工具，必须接受一个绝对项目根目录。默认 dry-run，输出即将删除的精确路径；仅显式 `--apply` 时删除该项目的 `.mcu-workbench/document-context/` 和 `.mcu-workbench/document-context.json`。逐组件拒绝 Node 可证明的名称代理链接并验证 canonical containment；非名称代理 reparse tag 不在防护承诺内。`--apply` 假设单写者，运行时没有其他进程修改、重命名、替换或创建目标根及路径组件；无法保证时不得 apply。不得遍历多个项目、不得触碰 `.mcu-workbench` 其他文件或 README 内容。
5. 清理工具输出目标项目根、apply 前提、命中项、删除结果和未处理错误；用户逐项目运行。安装/升级插件、加载 Skill、切换项目状态时绝不自动清理。
6. 清理工具不触碰 README。README 是给用户/其他读者快速了解项目内容的入口。Governance Skill 负责规范和审计，不自动改写 README；需要精简或更新时先给出建议并经用户确认，保留有用的手写内容。
7. 删除旧 Skill、CLI、runtime 和兼容 aliases 前，完成插件仓库内 active caller 与可执行入口盘点。用户确认没有其他调用者；不设置外部仓库核查门禁。README 中对 T-010 的陈述应移除或改写为已核实事实。

## 9. 风险、依赖与未决项

| ID | 风险/依赖 | 处理要求 |
|---|---|---|
| R-01 | 用户项目中的旧状态分布在不同工程，插件仓库测试无法证明全部清理完成。 | 在新治理 Skill 提供可重复的单项目 dry-run/apply 工具和逐项目结果；不宣称全局完成。 |
| R-02 | README 当前含有过时的 T-010 外部兼容委托承诺。 | 删除该承诺；按用户确认不存在其他调用者，不设置外部调用核验门禁；退役前检查插件内部 active callers。 |
| R-03 | `embedded_framework` 其他目录/接口事实不能仅依 README 推断。 | 初始化时读取实际模板版本的文件树和文档；Spec 只固定已由 README 证明的层次。 |
| R-04 | 外部硬件架构 Skill 不是本插件 catalog 的一部分。 | 将其标记为外部/可选依赖；若不可用，输出硬件架构输入缺口并阻塞具体硬件结论。 |
| R-05 | 规范目录或模板路径与现有用户项目可能冲突。 | 新项目映射模板目录；旧项目只盘点和建议，写入前确认。 |
| R-06 | Windows `Node fs/path` 无法提供任意 reparse tag 的通用判定。 | 按用户确认将清理防护收窄到可由 `lstat` 与 canonical path 证明的名称代理链接（symlink/junction）；实现对未识别/错误路径 fail-closed，不宣称覆盖其他 reparse tag。 |
| R-07 | 路径预检与递归删除之间存在 TOCTOU 窗口，Node 路径 API 无法将二者原子绑定。 | 用户接受单写者运行假设；工具只适用于 apply 期间无并发项目树修改的操作。已复现的并发祖先替换风险作为明确限制记录；无法保证该前提时不运行 apply。 |

**需求质疑结论：** 目标清晰，解决的是新旧项目流程分散、模板未接入、公共规范责任不明确和 Doc Context 职责/实现不完善的问题。删除旧数据的决定已由用户明确确认，限定为逐项目显式清理。现有项目资料与宿主元数据提供实现基线；用户已确认没有其他调用者，`embedded_framework` README 之外的模板细节仍需初始化时按锁定版本核实。

**代码阶段判定：** 本 Spec 已形成范围和验收契约。用户已指示进入 Plan 阶段；实施仍须经后续 Plan 审查与任务拆解，按确认后的顺序执行。旧 CLI 退役前检查插件仓库内 active caller，不设置外部调用方门禁。

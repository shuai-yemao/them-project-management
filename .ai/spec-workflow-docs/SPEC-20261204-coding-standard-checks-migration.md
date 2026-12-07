# 将必要注释、公开 API Doxygen 与格式检查迁入编码规范 Skill 的 Spec

## 快速审查摘要

| 项目 | 内容 |
|---|---|
| 目标 | 将必要注释、公开 API Doxygen 与格式检查的规范和执行流程迁入 Project Management `embedded-coding-standard`；完成审查与实施计划后，再退役 Verification `tools-quality`，并保证 Workflow 最终审查和现有专职分析/审查能力不断档。 |
| 用户确认 | 2026-12-04 用户确认：迁移规则与检查流程。 |
| 范围 | 规范已在 PM `embedded-coding-standard` 流程与模板中补入；待 H-02/Plan 放行后，再从 Verification 移除 `tools-quality` 的 Skill/命令/注册，并切换 Workflow 最终审查、路由、能力索引及受影响的 Delivery handoff。当前保留 `tools-quality` 和 Workflow 对它的活动调用。 |
| 非目标 | 不迁移或重复实现 Cppcheck/MISRA（`static-analysis` 已负责）、一般缺陷审查（`embedded-bug-hunter` 已负责）、Map/内存分析、单元测试或目标板验证；不全仓格式化；不擅自生成或覆盖项目格式配置。 |
| 验收 | 三项规范检查由 `embedded-coding-standard` 按工程本地规范执行并提供可复核证据；Cppcheck/MISRA 和一般缺陷审查继续由现有 Skills 负责；退役后 Workflow 不再调用已删除的 final-gate，并由 `workflow-final-review` 汇总专职检查和验证证据作最终判定；活动路由、注册、命令、索引一致，校验通过。 |
| Spec 状态 | `approved`；H-02 于 2026-12-07 按用户“开始生成 task 执行”的指示放行。 |
| Spec 力度 | `full`：跨四仓库、多职责边界和 Workflow 门禁迁移；虽不改固件运行时，仍需拆分独立实施结果并逐项验收。 |

> 本 Spec 描述目标需求和验收边界。用户要求先修订并审查本 Spec；在正式闸门完成前，保留 `tools-quality` 及其现有入口。

## 元数据

| 字段 | 值 |
|---|---|
| Request ID | `REQ-PM-CODING-STANDARD-CHECKS-001` |
| Spec 版本 | v0.4（2026-12-07；按跨仓库、多独立结果升级 full rigor 并记录用户放行） |
| 审查状态 | approved (H-02) |
| 创建时间 | 2026-12-04 Asia/Shanghai |
| 目标插件 | `them-project-management` 与 `them-verification`；按引用影响同步 `them-workflow` |
| 可信等级 | `confirmed` 为仓库文件可证；`user-confirmed` 为用户明确决定；`inferred` 为本 Spec 的默认实现约束 |

## 1. 背景与证据

1. Verification `tools-quality` 当前仍注册，并聚合必要注释、公开 API Doxygen、格式、一般代码审查、Cppcheck 和 MISRA；Workflow `workflow-final-review` 仍调用其 `final-gate`。本 Spec 提议先迁移/确认责任，再在批准的 Plan 中退役该入口。
2. 这三项能力的执行细节集中在 `tools-quality` 的 `references/capabilities/quality-format-check/GUIDE.md`、`references/style-profile.md` 和 `references/review-gates.md`；其中包含 clang-format 执行、注释/Doxygen 核对和格式整改边界。
3. Project Management `embedded-coding-standard` 原已负责工程 `.ai/coding-standard.md` 初始化、查阅和第三方标准审查；本工作区已补充必要注释、公开 API Doxygen 与格式检查流程及模板规则，但跨插件路由切换尚未实施，须在 H-02/Plan 后核对并落地。
4. 用户明确确认本次迁移同时覆盖规范规则与检查流程，不只迁移规则文本。可信等级：`user-confirmed`。
5. Verification 的 `tools-verification` Skill 已从其注册表、命令入口和目录移除；本 Spec 不恢复该入口，也不依赖它承担剩余验证职责。

## 2. 需求与目标行为

### REQ-01：编码规范作为规则来源

Project Management 的 `embedded-coding-standard` 和其模板应明确维护以下项目规则：

- **必要注释**：说明模块/文件职责及非显然的所有权、生命周期、阻塞、ISR/DMA、并发、硬件限制、错误恢复等约束；禁止逐行翻译实现、重复自解释代码或写入未经证实的硬件事实。
- **公开 API Doxygen**：明确适用范围、必需标签和内容核对规则，使 brief、参数方向/含义、返回值、所有权、调用上下文、阻塞与 ISR 安全约束和实现保持一致；内部简单且自解释的函数不机械要求完整 Doxygen。
- **格式规则**：优先使用项目已存在且获准的 `.editorconfig`、`.clang-format` 和相邻代码基线；记录工具、版本、检查范围、例外和证据。现有工程未配置时，先报告并提出配置建议，不擅自创建或覆盖配置。

### REQ-02：检查工作流

`embedded-coding-standard` 应提供可复现的检查步骤和报告字段，至少覆盖：读取项目本地规范和格式配置、确定变更范围与基线、检查必要注释与 Doxygen 内容、对适用文件运行配置对应的格式检查，以及记录命令/工具版本/退出码/发现/例外/复检状态。人工语义审查与 clang-format 等机械检查必须分开标注。

检查默认只读。格式整改必须由用户明确要求或由适用流程明确授权；整改前后审阅精确 diff，确保不改变行为。旧工程仅检查本次范围，不对全仓运行格式化。

### REQ-03：退役 tools-quality 且不丢失现有职责

用户已指出 Cppcheck、MISRA 和一般代码审查已有 Skills 承担，本次不重复实现：`static-analysis` 继续执行 Cppcheck/MISRA 等静态分析；一般缺陷/风险审查交给 `embedded-bug-hunter`。`tools-quality` 退役必须与 Workflow 切换同一实施批次：`workflow-final-review` 不再调用其 `final-gate`，而是自行完成 Spec 追踪、证据汇总和最终通过/阻塞结论；分别消费 `embedded-coding-standard`、`static-analysis`、`embedded-bug-hunter` 和构建/测试/内存/目标运行流程的证据。退役前保留当前 Skill 与路由，避免门禁断链。

完成切换后，`tools-quality` 不再注册或作为活动路由目标；任何保留的历史资料只能是明确标记的只读快照，不得作为 Skill 注册、命令入口或活动调用指引。Spec 审查和 Plan 放行前不得删除目录、命令、注册项或 Workflow final-gate 调用。Workflow 汇总各专职 Skill 证据，不能声称自己运行了未执行的分析或板级验证。

### REQ-04：配置与异常可追溯

`.ai/coding-standard.md` 是目标工程的运行时规范依据；插件模板只提供初始化内容。规则优先级、既有基线、例外审批、配置来源和未验证项必须有记录。规范缺项不能自动升级为全仓整改要求。

### REQ-05：跨插件路由同步

Workflow、Verification 及被影响的 Delivery 路由需指向新的规范检查责任方和现存的 Map/测试等专用能力；不得继续路由到已删除的 `tools-verification`。显式命令、Skill map、能力索引和本地链接保持一致。

| 职责 | 当前/迁移前 | 迁移后目标 | 变更条件 |
|---|---|---|---|
| 必要注释、公开 API Doxygen、格式检查 | `tools-quality` | `embedded-coding-standard` | PM 规则和检查流程确认后切换 |
| Cppcheck、MISRA、clang-tidy 等静态分析 | `static-analysis` | `static-analysis` | 不变，不重复实现或扫描 |
| 一般缺陷/风险审查 | `embedded-bug-hunter` 与 Workflow 审查流程 | 同现有职责 | 不迁移、不删除 |
| 最终 Spec 追踪与交付结论 | `workflow-final-review` + `tools-quality final-gate` | `workflow-final-review` 汇总专职检查并给出最终结论 | 与 `tools-quality` 退役在同一实施批次切换 |
| Map/ELF、单元测试 | `memory-analysis`、`embedded-unit-test-generator` | 同现有职责 | 不变 |

## 3. 范围和非目标

**实施范围：**

- `them-project-management/skills/embedded-coding-standard/SKILL.md`、`references/coding-standard.md`，以及执行检查所需的流程、示例和证据字段。
- Spec/Plan 放行后，删除 `them-verification/skills/tools-quality/`、`commands/use-verify-tools-quality.md`、注册映射/别名和对应投影配置；保留 `static-analysis`、`embedded-bug-hunter`、`memory-analysis`、`embedded-unit-test-generator` 等独立 Skills。
- Workflow 的 `workflow-final-review`、requirements router、review gate、跨插件能力索引及活动引用；Verification README/命令/map/validator/测试断言；受影响的 Delivery 故障分流和交接文档。

**明确不做：**

- 不迁移 `static-analysis` 负责的 Cppcheck/MISRA，也不重新实现 `embedded-bug-hunter` 负责的一般缺陷/风险审查。
- 不改写第三方编码标准的条文，不声称认证或合规结论。
- 不修改项目固件源文件，不自动格式化历史代码，不生成未经项目确认的格式配置。
- 不把静态/主机检查描述成构建、目标板运行或硬件测量通过。
- 不扩展到 Project Management 的其他 Skills 或 Verification 其他验证能力。

## 4. 接口、证据与交接

每次检查至少记录：工程根与分支/提交、项目本地规范路径和版本、文件范围、格式配置来源、使用的人工/自动检查、命令及工具版本/退出码、发现定位、基线问题、例外依据、整改前后复检状态和未验证项。

交接边界：

- 注释/Doxygen/格式规范及三项检查 → `them-project-management:embedded-coding-standard`。
- Cppcheck、MISRA、clang-tidy 等静态分析 → `them-verification:static-analysis`。
- 一般缺陷/风险审查 → `them-verification:embedded-bug-hunter`；退役完成后，最终 Spec 追踪与门禁结论 → `them-workflow:workflow-final-review`。退役前 Workflow 仍按当前合同调用 `tools-quality final-gate`。
- Map/ELF 内存占用 → `them-verification:memory-analysis`。
- 单元测试用例生成/适用的主机测试 → `them-verification:embedded-unit-test-generator`。
- 构建、烧录、调试、运行观测 → 依据工程证据选择 Delivery/Observability 对应专用 Skills。

## 5. 验收标准

| ID | 验收条件 | 证据 |
|---|---|---|
| A-01 | 编码规范模板分别包含必要注释、公开 API Doxygen、格式配置/检查和例外约定，规则可被工程用户理解并配置。 | 模板内容审查 |
| A-02 | `embedded-coding-standard` 有明确入口说明和端到端检查流程，可产生独立于第三方规则审查的三项检查报告。 | Skill 流程审查、示例/脚本输出 |
| A-03 | 格式检查读取目标工程现有配置；未配置时报告待决，不自行写入配置；默认不运行格式写回。 | 定向脚本/流程检查和 diff |
| A-04 | 注释及 Doxygen 检查流程能识别缺项、内容与接口不一致及无必要的机械性注释，并提供文件行号和修正建议。 | 代表性变更审阅与报告示例 |
| A-05 | `embedded-coding-standard` 执行三项本地规范检查并形成独立报告；`static-analysis` 执行 Cppcheck/MISRA；`embedded-bug-hunter` 承担一般缺陷/风险审查；不发生重复工具扫描。 | 职责描述、报告样例/命令及路由审查 |
| A-06 | 切换后 Workflow 最终审查消费各专职报告、自行完成 Spec 追踪和最终结论，不再调用 `tools-quality final-gate`；切换前当前门禁仍可工作。 | 前后路由矩阵、final-review 输入/输出契约审查 |
| A-07 | Workflow/Verification/Delivery 活动路由、Skill map、命令、索引和本地链接一致；删除后无活动引用指向 `tools-quality`，历史快照被标记为只读参考。 | validate、manifest、link、引用检查及变更清单 |
| A-08 | 适用的仓库静态校验通过；未要求时不以 Jest 或固件测试作为本次文档/路由变更的隐含前置。 | 校验命令、退出码、变更清单 |

## 6. 风险与控制

| 风险 | 控制 |
|---|---|
| 规则与执行器重复，未来出现双重门禁或不同解释 | 以 Project Management 本地编码规范为规则来源；Workflow 只调用专职检查并消费证据，不复制检查器。 |
| 不同项目格式配置和历史风格不一致 | 先读目标工程配置与邻近基线；新配置需要用户确认，不对旧工程全仓整改。 |
| AI 语义检查被误认为确定性静态工具结果 | 报告中区分人工语义审查、自动格式工具及未验证判断。 |
| 格式整改引入行为差异 | 检查与写回分离；默认只读；授权整改时审阅 diff 并复检。 |
| 三项职责迁移后旧路由仍留在其他插件 | 将跨插件路由、map、命令、索引和回归断言纳入验收 A-05/A-06。 |

## 7. 实施前置与用户闸门

- 需求目标、三项检查范围、接收 Skill 和“规则与检查流程一起迁移”已确认；无固件运行时或板级约束变化。
- 本 Spec v0.4 于 2026-12-07 按跨仓库、多独立结果升级为 full rigor；用户随后明确要求开始生成 Task 并执行，作为 H-02 放行依据。
- `tools-quality` 删除及 Workflow 路由切换已回滚；实施仅按已批准的 Spec/Plan/Task 顺序执行。
- Project Management 的规范流程/模板更新已在工作区完成；`tools-quality` Skill、注册和 Workflow final-gate 调用当前保留。

## 8. 未决事项

- H-02：`approved`，放行依据为用户 2026-12-07 明确指示“开始生成 task 执行”。
- 目标工程运行时仍需按各项目实际情况确认 clang-format 是否安装、配置文件存在性和命令兼容性；不假定所有项目共用统一格式。

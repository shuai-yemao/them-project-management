# 编码规范检查迁移与 tools-quality 退役计划

## 1. 元数据与状态

| 字段 | 内容 |
|---|---|
| request_id | `REQ-PM-CODING-STANDARD-CHECKS-001` |
| 生成时间 | `2026-12-07 Asia/Shanghai` |
| 计划版本 | `v0.1` |
| 计划状态 | `approved`；用户 2026-12-07 指示开始生成 Task 并执行，作为 H-03 放行依据 |
| 计划路径 | `them-project-management/.ai/spec-workflow-docs/PLAN-20261207-coding-standard-checks-migration.md` |
| 输入 Spec | `C:\Users\shuaitan2\Desktop\mcu-workbench-host_ai\codex\plugin-split\artifacts\public-repositories\staging\them-project-management\.ai\spec-workflow-docs\SPEC-20261204-coding-standard-checks-migration.md`，v0.4，`approved (H-02)` |
| 涉及仓库 | staging 下的 `them-project-management`、`them-verification`、`them-workflow`、`them-delivery` |
| Spec 力度 | `full`：跨四仓库并有多个独立实施结果，需拆分任务并按依赖逐项执行。 |
| 风险叠加门禁 | `human_review`：H-02/H-03 已由用户 2026-12-07 指示放行 |
| 用户初始方案 | 删除 Verification `tools-quality`，并保持 Workflow 功能；必要注释、公开 API Doxygen、格式规范与检查流程迁入 Project Management 编码规范 |
| 优化后方案 | 先确认 Spec 和责任映射，再依序复核 PM 规范、切换 Workflow 最终门禁、退役 Verification Skill、同步 Delivery 路由并验收 |
| 备选方案 | `none`；Spec 目标明确，暂未发现值得比较的真实架构取舍 |
| 用户审查状态 | `approved`，依据：用户 2026-12-07 指示开始生成 Task 并执行 |
| 方案审查结论 | `通过`，放行进入 Task Breakdown 与 Task Execution |
| 时限目标 | 本文档规划不承诺实现时限 |

> 本 Plan 已按用户 2026-12-07 的指示放行进入 Task Breakdown/Execution；仍受 Plan 文件范围、任务依赖和验证边界约束。

## 2. 一句话说明

- 要解决的问题：`tools-quality` 承担了应归属项目编码规范的注释、Doxygen 与格式检查，且 Workflow 最终门禁依赖该 Skill。
- 计划做什么：把三项本地规范职责归到 `embedded-coding-standard`；保留 Cppcheck/MISRA 和一般缺陷审查的现有专职路由；Workflow 在退役批次中改为自行汇总并给出最终 Spec 审查结论。
- 明确不做什么：不重写 Cppcheck/MISRA 或一般代码审查，不改固件源代码，不自动格式化项目文件，不创建格式配置，不发布或推送仓库。
- 预期结果：三项规范检查有唯一责任方；`tools-quality` 的 Skill、命令和注册可安全移除；Workflow 最终审查仍可覆盖 Spec、静态分析、一般审查和项目验证证据。

## 3. 输入依据与工程事实

| ID | 事实或约束 | 证据 | 可信等级 | 对计划的影响 |
|---|---|---|---|---|
| E-01 | 用户确认迁移同时覆盖规则和检查流程。 | 本对话 2026-12-04 用户答复 | `user-confirmed` | PM Skill 与模板是三项职责的目标权威来源。 |
| E-02 | 当前 PM `embedded-coding-standard` 和模板已补入必要注释、公开 API Doxygen、格式检查流程；变更仍在工作区。 | `skills/embedded-coding-standard/SKILL.md`；`skills/embedded-coding-standard/references/coding-standard.md` | `confirmed` | P-02 需复核其与 Spec v0.4 一致，不重复添加同一规则。 |
| E-03 | 当前 Verification 注册仍含六个 Skills，`tools-quality` Skill 与命令已恢复。 | `them-verification/skill-map.json`；`skills/tools-quality/SKILL.md`；`commands/use-verify-tools-quality.md` | `confirmed` | 删除动作必须等 H-02/H-03 后执行，并同步目录、入口和映射。 |
| E-04 | Workflow 当前 `workflow-final-review` 调用 `tools-quality(mode: final-gate)`；路由和能力索引仍列出它。 | `them-workflow/skills/workflow-final-review/SKILL.md`；`workflow-requirements-router/SKILL.md`；`workflow-review-gate/SKILL.md`；`workflow-integration-plan/references/cross-plugin-capability-index.md` | `confirmed` | 退役时必须同步切换，不得先删除 Skill 再补门禁。 |
| E-05 | `static-analysis`、`embedded-bug-hunter`、`memory-analysis`、`embedded-unit-test-generator` 为独立可用 Skills。 | `them-verification/skill-map.json` 与各 Skill `SKILL.md` | `confirmed` | Cppcheck/MISRA、一般缺陷审查、Map/ELF、单测职责继续使用现有入口。 |
| E-06 | Delivery 中仍有 `tools-quality` 分流引用；Workflow 包含 `tools-quality` 历史共享参考快照。 | `them-delivery/skills/build-failure-diagnosis/SKILL.md`、`debug-triage/`；`them-workflow/references/shared/skills/tools/tools-quality/` | `confirmed` | 更新活动分流；历史快照需明确为只读参考，或按实际依赖清理并校验链接。 |
| E-07 | 四个 staging 仓库均存在既有工作区改动；不能用仓库重置或全量清理解决计划实施。 | `git status --short`（PM、Verification、Workflow、Delivery） | `confirmed` | 所有实施操作限定在本 Plan 列明文件；保留既有 Task、Spec 和其他改动。 |

## 4. 用户方案与备选取舍

### 优化后的单一方案

把切换按以下次序放在一个受控实施批次：先复核 PM 三项规范检查流程；再调整 Workflow 最终门禁合同并迁移活动路由；随后删除 Verification `tools-quality` 的目录、命令、注册映射与投影；最后更新 Delivery 分流及索引并运行仓库校验。若任何阶段发现职责缺口，停止在删除前并退回 Spec/Plan 修订。

- 适用场景：H-02 放行当前 Spec、H-03 批准本 Plan 后。
- 主要改动：四个插件仓库中的 Skill 文档、命令/map/README/校验逻辑、路由索引及证据契约。
- 优点：删除与最终门禁切换保持原子顺序，降低 Workflow 断链风险；Cppcheck/MISRA 与一般缺陷审查不重复实现。
- 缺点：跨四个仓库同步，需检查活跃引用和共享快照来源。
- 成本：文档/配置/API 路由修改和四仓库静态校验；不包含固件构建、烧录或板级验证。
- 风险：Workflow 自身最终结论契约可能遗漏 `tools-quality final-gate` 原先汇总的证据字段。
- 验收：逐项映射 Spec 要求；PM 报告包含三项检查证据；静态分析/一般审查仍有唯一调用方；Workflow final review 无已删除入口依赖；四仓库校验通过。
- 回滚：在提交/发布前恢复 Verification Skill、命令及注册映射，同时恢复 Workflow 的原 `final-gate` 输入、输出和活动路由；保留独立的 PM 规范文档内容。

### 用户选择

```text
selected_option: optimized-user-plan
decision_owner: user
decision_rationale: 用户 2026-12-07 明确要求开始生成 Task 并执行
rejected_option: none
new_constraints: 严格按 P-02 至 P-06 顺序执行；Workflow 替代门禁先完成，再删除 Verification Skill
```

## 5. 选定方案概览

- 选定方案：`optimized-user-plan`（待用户审查）
- 与 Spec 的一致性：只迁移必要注释、公开 API Doxygen、格式规则与检查流程；Cppcheck/MISRA、一般缺陷审查、Map/内存、单元测试和板级验证按 Spec 维持原职责。
- 施工边界：Spec §3、§4 和 §5 所列插件文档、注册、命令、索引、路由与校验元数据。
- 非目标：固件源文件、项目格式配置、全仓格式化、推送/发布、未授权测试。
- 主要风险：删除 `tools-quality` 与 Workflow final-review 切换错序造成最终门禁缺口。

## 6. 调用链与职责边界

```text
Workflow requirements/review routing
  ├─ 本地注释、Doxygen、格式 → Project Management embedded-coding-standard
  ├─ Cppcheck、MISRA、clang-tidy 等 → Verification static-analysis
  ├─ 一般缺陷/风险审查 → Verification embedded-bug-hunter
  ├─ Map/ELF → Verification memory-analysis
  ├─ 单元测试 → Verification embedded-unit-test-generator
  └─ 最终 Spec 追踪与放行结论 → Workflow workflow-final-review
```

- 退役前 Workflow 继续调用 `tools-quality final-gate`；其入口保留至 Workflow 新合同完成并校验后。
- 退役批次中，`workflow-final-review` 消费各专职报告，并直接形成最终 `通过/阻塞` 结论。
- `embedded-coding-standard` 以目标工程 `.ai/coding-standard.md` 和项目现存格式配置为规范依据；不管理 Cppcheck/MISRA 或一般代码审查规则。
- `static-analysis` 与 `embedded-bug-hunter` 不重复扫描同一职责；发现分别交实现流程处理。
- 仓库无固件运行时接口或资源生命周期改动；线程、ISR、DMA、内存、硬件时序均不适用。

## 7. 文件施工顺序

| ID | 阶段 | 动作 | 文件或目录 | 施工内容与理由 | 主 Skill | 前置条件 | 边界 | 状态 |
|---|---|---|---|---|---|---|---|---|
| P-01 | 闸门 | 不修改 | PM Spec / 本 Plan | H-02/H-03 已按用户 2026-12-07 指示放行；记录当前基线并允许任务分发。 | `workflow-review-gate` / `workflow-integration-plan` | 用户审查 | 仅记录状态，不改实现 | `pass` |
| P-02 | PM 规范复核 | 修改（如审查发现差异） | `them-project-management/skills/embedded-coding-standard/SKILL.md`、`references/coding-standard.md` | 确认人工注释/Doxygen 语义核查、格式机械检查、报告字段、只读边界和例外管理与 Spec 一致。 | `embedded-coding-standard` | P-01 通过 | 不生成格式配置，不全仓格式化；现有实现优先复核、最小修订 | `pass` |
| P-03 | Verification 退役 | 删除/修改 | `them-verification/skills/tools-quality/`、`commands/use-verify-tools-quality.md`、`skill-map.json`、`index.js`、`scripts/sync-skills.js`、`scripts/validate.js`、`README.md`、相关 `tests/` | 移除 Skill 的源目录、命令、注册、别名和投影；调整计数/测试契约。 | `workflow-task-execution` | P-01、P-02 通过；P-04 的 Workflow 替代门禁已实现 | 保留其他现有 Skills 与此前 `tools-verification` 删除状态；不做全仓清理 | `pass` |
| P-04 | Workflow 最终门禁 | 修改 | `them-workflow/skills/workflow-final-review/`、`workflow-requirements-router/SKILL.md`、`workflow-review-gate/SKILL.md`、`workflow-integration-plan/references/cross-plugin-capability-index.md`、相关引用/索引 | 替换 `final-gate` 调用；说明专职证据来源、缺失/失败阻塞行为和最终结论责任；移除活动路由。 | `workflow-final-review` | P-01、P-02 通过 | 必须完成并校验，再执行 P-03；共享快照只作历史参考且不得误导主动路由 | `pass` |
| P-05 | Delivery 路由 | 修改 | `them-delivery/skills/build-failure-diagnosis/`、`debug-triage/`、相关 git handoff | 将编码规范、静态分析和一般缺陷路由分别指向新责任方；保留 Map/单测既有分流。 | Delivery 对应路由 Skill | P-01 至 P-04 通过 | 只改活动路由，保留与本任务无关工作区改动 | `pass` |
| P-06 | 汇总校验 | 修改/校验 | 四仓库 Skill map、索引、文档链接、validator 与既有测试断言 | 检查注册/路由一致性、无失效活动 `tools-quality` 路由；记录退出码及未执行检查。 | `workflow-final-review` | P-02 至 P-05 完成 | 不新增/运行测试；运行现有 validate、manifest、link 和 diff 校验 | `pass` |

## 8. 阶段计划与交接

| 阶段 | 目标 | 输入 | 输出 | 完成条件 | 交接 |
|---|---|---|---|---|---|
| 0. 用户审查 | 放行 Spec H-02 与 Plan H-03 | v0.4 Spec、本 Plan | approved Spec/Plan | 用户 2026-12-07 指示开始生成 Task 并执行，状态已记录 | `workflow-task-breakdown`；已放行 |
| 1. 规范与 Workflow 合同 | 校准 PM 检查职责并实现 Workflow 替代门禁 | approved Spec/Plan、实际路由文件 | PM 规范流程；Workflow final-review 与路由更新 | 专项证据、阻塞条件、最终结论责任完整 | Task Breakdown |
| 2. Verification 退役 | 删除 `tools-quality` 及注册入口 | 已通过的 Workflow 替代门禁、目标文件 | Verification map/README/命令/同步器/校验更新 | 其他 Skills 正常注册且无旧入口 | Task Breakdown |
| 3. Delivery 与跨仓库一致性 | 刷新分流和 handoff | 阶段 1-2 变更 | Delivery 与能力索引更新 | 活跃路由唯一、路径可解析 | Task Breakdown |
| 4. 验收 | 运行适用静态校验并汇总证据 | 全部变更集 | 四仓库校验记录 | Spec 各验收项有证据或明确未验证 | 最终 Verify、`workflow-final-review` |

## 8A. 下游执行 Agent 与 Skill 基线

| 阶段/ID | 主 Agent | 协作 Agent | 主实现 Skill | 辅助 Skill | 分配理由 | 状态 |
|---|---|---|---|---|---|---|
| P-02 | `embedded-lead`（规划角色） | none | `embedded-coding-standard` | `embedded-project-governance` | PM 规范和检查契约；实际按工作流单任务顺序执行 | `pass` |
| P-03 | `embedded-lead`（规划角色） | none | `workflow-task-execution` | `workflow-integration-plan` | Skill 删除和注册映射为 Verification 包内变更 | `pass` |
| P-04 | `embedded-lead`（规划角色） | none | `workflow-task-execution` | `workflow-final-review` | 最终门禁必须先于被删除 Skill 的入口切换 | `pass` |
| P-05 | `embedded-lead`（规划角色） | none | `workflow-task-execution` | Delivery 分流 Skills | 按受影响路由逐项修订 | `pass` |

来源核验：`them-project-management`、`them-verification`、`them-workflow`、`them-delivery` 能力索引路径均已读取；插件版本 `1.0.0`；当前仅生成 Plan，未向 Task Breakdown 分发。

## 8B. 本地里程碑提交点

`none`。本 Plan 草案不预授权本地提交、推送、合并、变基或发布。

## 9. 资源、并发与生命周期约束

- 固件运行时、RTOS 任务、ISR、DMA、内存分配和硬件接口：不适用，本计划只涉及插件 Skills/文档/配置。
- 文件并发：各阶段串行；同一 Skill/map/manifest 由当前单一执行任务修改。
- 失败恢复：按 P-03/P-04 的先后顺序保持可回滚，发现职责或验收缺口时暂停删除。

## 10. 代码生成与文档约束

| ID | 约束 | 必须遵守 | 禁止事项 | 证据 | 状态 |
|---|---|---|---|---|---|
| G-01 | Spec 边界 | 只实施 Spec v0.4 列明职责与路径 | 增加固件规则、额外 Skill 删除或新运行时行为 | Spec §2-5 | `ready` |
| G-02 | 门禁顺序 | H-02 → H-03 → Task Breakdown → 实施 → 静态校验 → Final Review | 以未批准文档代替任一批准 | Spec §7、Workflow integration-plan | `ready` |
| G-03 | 证据完整 | 报告区分规范人工检查、静态分析、一般审查、构建/目标证据 | 将未运行工具记为通过 | Spec §2、§5 | `ready` |
| G-04 | 用户工作区 | 保留既有未提交文件，只编辑本 Plan 明确列出的目标 | reset、清理或全量覆盖其他用户改动 | 各仓库 `git status` | `ready` |

## 11. 验收与验证计划

| ID | 证据等级 | 验收项 | 命令/条件 | 责任 Skill | 状态 |
|---|---|---|---|---|---|
| V-01 | 文档审查 | PM 三项规则和执行流程与 Spec 一致，默认只读，格式配置不被擅改 | 对照 Spec REQ-01/02；PM validate/links | `embedded-coding-standard` | `pass` |
| V-02 | 静态/配置 | Verification 无 `tools-quality` Skill/命令/注册，保留其余 Skills | Verification validate/manifests/links | Verification | `pass` |
| V-03 | 静态/配置 | Workflow 最终审查不调用 `tools-quality final-gate`，各专职报告能汇总 | Workflow validate/manifests/links 与活动路由搜索 | Workflow | `pass` |
| V-04 | 静态/配置 | Delivery 不留指向被删除入口的活动分流 | Delivery validate/manifests/links 与活动路由搜索 | Delivery | `pass` |
| V-05 | 静态/配置 | PM、Verification、Workflow、Delivery 的 links/manifests/差异检查通过 | 四仓库适用校验及 `git diff --check` | `workflow-final-review` | `pass` |

当前不运行 Jest、固件构建或板级测试；本 Plan 的静态验收不要求这些证据。

## 12. 方案审查记录

| 审查项 | 责任方 | 结论 | 证据/后续动作 |
|---|---|---|---|
| Spec 对齐 | `workflow-integration-plan` | 通过 | 输入 Spec v0.4 approved；用户指示开始 Task 与执行，H-02/H-03 均记录放行。 |
| 文件与路由 | `workflow-integration-plan` | 通过 | P-02 至 P-05 路径已按当前工作区逐任务核验，保留既有改动。 |
| 验收证据 | `workflow-integration-plan` | 通过 | V-01 至 V-05 均有文档或静态证据；未执行目标证据已明确标注。 |
| 最终审查门禁 | `workflow-integration-plan` | 通过 | Workflow 替代门禁先实现并校验，再删除 Verification Skill。 |

### 审查结论

- 未关闭阻塞：无。
- 是否改变 Spec：`否`；若用户调整目标或职责边界，先回 Review Gate 更新 Spec。
- 最终结论：`通过，允许 Task Breakdown 与按依赖执行`。

## 13. 回滚与失败处理

- `tools-quality` 删除前若 Workflow 替代门禁或报告合同未完成，停止，不删目录、不改注册和命令。
- 若切换后 Workflow 校验失败且尚未提交/发布，恢复 `workflow-final-review` 对 `tools-quality final-gate` 的调用，再恢复 Verification Skill/命令/map/sync 映射；修正后重新审查完整 diff。
- 保留 PM 的规范模板和检查流程迁移；若其内容不符合 Spec，只做最小文档修订，不回退用户此前确认的目标。
- 任何回滚仅针对本 Plan 声明的文件；先检查实际 diff，禁止 `git reset --hard`、全仓 checkout 或清理其他用户文件。

## 14. 下游交接

- 正式输入 Spec：见 §1 实际绝对路径，v0.4；H-02 已放行。
- 正式实施计划：本文，`approved`；H-03 已放行。
- 目标范围：§7 P-02 至 P-06。
- 禁止扩大：不动固件代码、工具规则实现、未列出的 Skills 或用户已有改动。
- 实施前核对：H-02/H-03 已记录 approved；Skill 来源可用；各仓库当前工作区基线已记录。
- 验收后交接：`workflow-final-review`。
- 未验证项：PM 检查流程实际效果、各项目格式工具兼容性、四仓库实施后的校验结果。
- 回传规则：目标/验收变化回 `workflow-review-gate`；同 Spec 内文件或次序调整回 `workflow-integration-plan`。

## 15. 当前状态与下一步

- 当前状态：`completed`（P-01 至 P-06 完成；Task 清单内各验收项通过）。
- 执行记录：见 PM `.ai/spec-workflow-docs/TASK-20261207-coding-standard-checks-migration.md`。
- 后续交接：`workflow-final-review`；该交接不代表未运行的 Jest、固件构建或板级验证已通过。
- 阻塞项：无。

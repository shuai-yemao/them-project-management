# 实施任务清单：项目文档能力

> 本 Task v0.2 按用户要求同步 Spec v0.2 的五份最小模板内容。用户于 2026-12-15 明确授权继续执行至任务完成，覆盖本清单中既有行为修改项；Plan v0.2 H-03 已通过。
> Spec 定义需求与验收边界；Plan 定义已审查的实施路线；Plan H-03 已通过，本 Task 已转为可交付任务清单。

## 1. 元数据

| 字段 | 内容 |
|---|---|
| request_id | `SPEC-20261214-project-documentation-capability` |
| 任务清单版本 | `v0.2` |
| 状态 | `complete` |
| 项目路径与提交 | `C:\Users\shuaitan2\Desktop\mcu-workbench-host_ai\codex\plugin-split\artifacts\public-repositories\staging\them-project-management` @ `develop` / `d31cff8a8878df62764bec60ea94f70624cda76a` |
| 正式 Task 路径 | `C:\Users\shuaitan2\Desktop\mcu-workbench-host_ai\codex\plugin-split\artifacts\public-repositories\staging\them-project-management\.ai\spec-workflow-docs\TASK-20261214-project-documentation-capability.md` |
| 输入 Spec 与版本 | `C:\Users\shuaitan2\Desktop\mcu-workbench-host_ai\codex\plugin-split\artifacts\public-repositories\staging\them-project-management\.ai\spec-workflow-docs\SPEC-20261214-project-documentation-capability.md` @ `SPEC-20261214-project-documentation-capability` / `v0.2`（模板内容逐份 user-confirmed；用户要求同步下游文档） |
| 输入 Plan | `C:\Users\shuaitan2\Desktop\mcu-workbench-host_ai\codex\plugin-split\artifacts\public-repositories\staging\them-project-management\.ai\spec-workflow-docs\PLAN-20261214-project-documentation-capability.md` v0.2（H-03 passed; execution authorized） |
| Spec 力度 | `full` |
| 风险叠加门禁 | `versioned` |
| 生成时间 | `2026-12-15T16:41:10+08:00` |
| 阶段级 Agent/Skill 基线 | Plan v0.2 §8A；各任务主 Agent 为 `embedded-lead`。执行入口为 `workflow-task-execution`，Plan H-03 已通过。 |
| 需求提出时间/最迟交付 | `2026-12-14 19:51 +08:00` / `2026-12-14 20:31 +08:00`（沿用 Plan 目标） |
| 计划内本地提交授权 | Plan §8B：`C-01`、`C-02`、`C-03` 均仅限各自核准文件范围的本地提交；不授权 push/merge/rebase/tag。 |
| 下游执行 Skill | `workflow-task-execution` |

可信等级使用 `confirmed`、`user-confirmed`、`inferred`、`unverified`。Plan 对既有路由/行为变化另设修改前通知门禁；对应任务已标出。Plan H-03 已通过；仅保留各任务自身的前置依赖和既有行为修改门禁。

## 2. 总体任务图

```text
T-001 → T-002 → T-003 ──────────────────────┐
           ├→ T-004 ─┐                       │
           ├→ T-005A → T-005B ─┐             │
           ├→ T-006 ──────────┤             ├→ T-010 → T-011
           ├→ T-007 ──────────┤             │
           ├→ T-008 ──────────┤             │
           └→ T-009 ──────────┘             │
                                             ┘
```

- 总体目标：在项目管理与验证插件中建立七类正式项目文档的治理、路由、正文 owner、归档边界和可发现入口。
- 非目标：本 Task 不生成任何真实客户/产品项目文档，不迁移既有项目，不实现产品代码，不创建正式变更审批制度，不运行自动化测试。
- 关键串行链：`T-001 → T-002 → T-003 → T-010 → T-011`；新正文 Skills 均依赖治理契约 `T-001/T-002`。
- 可并行任务组：`T-004`、`T-005A`、`T-006`、`T-007`、`T-008`、`T-009` 在治理契约完成后可按文件所有权并行；`T-010` 汇总注册，`T-011` 最终静态审查。
- 不可并行原因：注册/README 汇总需等待新增 Skill ID 和最终路径确定；最终审查需等待所有任务完成。

## 3. 任务索引

| 顺序 | task_id | 任务名称 | 前置任务 | 并行组 | 主 Agent | 主实现 Skill | 辅助 Skill | 验证等级 | 状态 |
|---:|---|---|---|---|---|---|---|---|---|
| 1 | T-001 | 固化七类文档模型与治理元数据 | `none` | `none` | `embedded-lead` | `embedded-project-governance` | `workflow-task-execution` | static | pass |
| 2 | T-002 | 补齐治理审计、映射与索引规则 | `T-001` | `none` | `embedded-lead` | `embedded-project-governance` | `workflow-task-execution` | static | pass |
| 3 | T-003 | 衔接新项目初始化与旧项目接手路由 | `T-001,T-002` | `none` | `embedded-lead` | `embedded-project-workflow` | `embedded-project-governance`,`workflow-task-execution` | static | pass |
| 4 | T-004 | 新建项目计划正文 Skill 与模板 | `T-001,T-002` | A | `embedded-lead` | `skill-creator` | `embedded-project-governance`,`workflow-task-execution` | static | pass |
| 5 | T-005A | 对齐 PRD 与 SRS 追溯契约 | `T-001,T-002` | A | `embedded-lead` | `mrd-to-prd` | `embedded-project-governance`,`workflow-task-execution` | static | pass |
| 6 | T-005B | 新建软件需求规格 SRS Skill 与模板 | `T-005A` | A | `embedded-lead` | `skill-creator` | `mrd-to-prd`,`workflow-task-execution` | static | pass |
| 7 | T-006 | 对齐软件与硬件设计文档边界 | `T-001,T-002,T-005B` | A | `embedded-lead` | `embedded-architecture-planner` | `embedded-project-governance`,`workflow-task-execution` | static | pass |
| 8 | T-007 | 新建合并用户与运维内容的用户手册 Skill 与模板 | `T-001,T-002` | A | `embedded-lead` | `skill-creator` | `embedded-project-governance`,`workflow-task-execution` | static | pass |
| 9 | T-008 | 在验证插件新增系统级测试文档 Skill/模板并接入路由 | `T-001,T-002` | A | `embedded-lead` | `skill-creator` | `embedded-unit-test-generator`,`workflow-task-execution` | static | pass |
| 10 | T-009 | 对齐日常变更记录与交付报告边界 | `T-001,T-002` | A | `embedded-lead` | `embedded-change-report` | `embedded-team-sync`,`embedded-project-governance`,`workflow-task-execution` | static | pass（复用现有能力，无需修改） |
| 11 | T-010 | 更新两插件的 Skill 发现和说明入口 | `T-003,T-004,T-005B,T-007,T-008,T-009` | `none` | `embedded-lead` | `workflow-task-execution` | `skill-creator` | static | pass |
| 12 | T-011 | 对照 Spec 完成跨插件静态验收 | `T-001–T-010` | `none` | `embedded-lead` | `workflow-final-review` | `workflow-task-execution` | static | pass |

## 4. 任务详情

### T-001：固化七类文档模型与治理元数据

| 字段 | 内容 |
|---|---|
| order / parallel_group | `1` / `none` |
| source_plan_ids | `P-01` |
| source_spec_ids | `C-01,C-02,C-03,C-04,C-05,C-06,C-07,C-08,A-10` |
| owner_agent / support_agents | `embedded-lead` / `none` |
| owner_skill / supporting_skills | `embedded-project-governance` / `workflow-task-execution` |
| allocation_evidence | Plan §8A 将 P-01 分配给 Governance；当前仓库 `skills/embedded-project-governance/references/document-model.md` 存在。Governance Skill 可从 PM 1.0.0 checkout 读取。 |
| capability_source_version | `them-project-management@1.0.0`; `C:\Users\shuaitan2\.codex\plugins\cache\them-project-management\them-project-management\1.0.0\skills\embedded-project-governance\SKILL.md`; 已读取；`workflow-task-execution` 来源 `them-workflow@1.0.0`，对应 SKILL 文件存在。 |
| confidence / status | `confirmed` / `pass` |
| planned_commit_id / changes_existing_behavior / pre_change_user_gate | `C-01` / `no，限模型结构` / `not-required` |

#### 目标

让治理 reference 成为七类文档的唯一类型、最低内容和元数据真源。

#### 范围

- 包含：`skills/embedded-project-governance/references/document-model.md`。
- 不包含：工作流路由、正文 Skills、项目实例文档、注册表。
- 文件范围：以上 reference 文件。
- 所属层：治理模型。

#### 前置条件与依赖

- 前置任务：无。
- 外部前提：Spec v0.2 中的模板内容已由用户逐份确认；Plan v0.2 H-03 已于 2026-12-15 通过。
- 依赖证据：Spec §“七类文档 Skills 责任分配”及必需文档条目；Plan P-01。

#### 执行步骤

1. 对照 Spec 和用户已确认决策核对现有模型。
2. 为每类写入最低内容、适用阶段、正文 owner、元数据/追溯字段和权威路径字段。
3. 明确 PRD/SRS、软件/固件设计/硬件设计分别追踪；测试由验证插件负责；用户手册含运维内容；变更审批走既有流程。
4. 保留 `.ai/` 等价复用规则及项目根/工程根区别。

#### 输出物

- 文件：更新后的 `skills/embedded-project-governance/references/document-model.md`。
- 中间产物：单一文档类型/owner/元数据契约。

#### 约束边界

- 不将 Governance 定义为任何正文 owner。
- 不添加独立运维手册或变更管理 Skill。
- 不将测试 owner 从验证插件移入 PM 插件。

#### 验证

| 字段 | 内容 |
|---|---|
| 证据等级 | `static` |
| 命令或条件 | `cwd=C:\Users\shuaitan2\Desktop\mcu-workbench-host_ai\codex\plugin-split\artifacts\public-repositories\staging\them-project-management`；逐条比对 Spec C-01–C-08，确认七类均有唯一 owner 或既有条件流程归属。 |
| 预期结果 | 七类齐全；PRD/SRS、软硬件设计分立；合并用户手册；正式变更审批不新增 Skill。 |
| 产物位置 | 同范围 reference 文件。 |
| 当前状态 | `pass` |

#### 执行记录 / 失败处理与回滚

执行记录：2026-12-15 16:41–16:44 +08:00；主 Agent `embedded-lead`，主 Skill `embedded-project-governance`。实现文件：`skills/embedded-project-governance/references/document-model.md`。实现内容：新增七类必需项目文档基线、owner/阶段/默认归档映射、`.ai/` 等价复用、适用性理由和索引字段；从补充类型表中移除重复类别。静态证据：实施前读取 Spec 与原模型并执行 `rg -n "项目计划|SRS|用户手册|系统级|软件设计|硬件设计|变更审批" skills/embedded-project-governance/references/document-model.md`（未命中，证明模型缺少该基线）；实施后审阅文件并执行 `git diff --check -- skills/embedded-project-governance/references/document-model.md`（通过）。未运行测试。若 Spec 与 Plan 矛盾，停止并回到需求/计划审查；回滚仅还原本任务文件差异。

### T-002：补齐治理审计、映射与索引规则

| 字段 | 内容 |
|---|---|
| order / parallel_group | `2` / `none` |
| source_plan_ids | `P-02` |
| source_spec_ids | `A-03,A-04,A-05,A-07,A-08,A-09` |
| owner_agent / support_agents | `embedded-lead` / `none` |
| owner_skill / supporting_skills | `embedded-project-governance` / `workflow-task-execution` |
| allocation_evidence | Plan §8A；当前 Governance Skill 存在于 PM checkout 与 1.0.0 缓存。 |
| capability_source_version | `them-project-management@1.0.0`; `C:\Users\shuaitan2\.codex\plugins\cache\them-project-management\them-project-management\1.0.0\skills\embedded-project-governance\SKILL.md`; `C:\Users\shuaitan2\.codex\plugins\cache\them-workflow\them-workflow\1.0.0\skills\workflow-task-execution\SKILL.md`; 已核对存在。 |
| confidence / status | `user-confirmed` / `pass` |
| planned_commit_id / changes_existing_behavior / pre_change_user_gate | `C-01` / `yes` / `user-approved` |

#### 目标与范围

- 目标：建立先盘点现有文件、判定 `.ai/` 内容等价性、确认路径、记录索引和冲突的治理流程。
- 包含：`skills/embedded-project-governance/SKILL.md` 及 Plan P-02 指定的必要 reference；主要关联 `references/document-model.md`。
- 不包含：自动迁移旧项目文件、创建项目实例文档、改变 README/AGENTS 的项目侧审批规则。
- 输出：治理入口/必要 reference 更新。

#### 前置条件与步骤

- 依赖：T-001 已通过；开始编辑任何既有治理行为前，先由用户确认本次明确列出的文件和行为边界（Plan C-01 明确的行为变更门禁）。
- 步骤：按项目/工程根盘点 → 分类权威/有限/缺失/冲突/未知 → 仅按内容/受众/状态/来源/生命周期认定 `.ai/` 等价复用 → 映射路径 → 登记链接 → 冲突/新目录需按现有门禁处理。

#### 验证

| 字段 | 内容 |
|---|---|
| 证据等级 | `static` |
| 命令或条件 | `cwd=C:\Users\shuaitan2\Desktop\mcu-workbench-host_ai\codex\plugin-split\artifacts\public-repositories\staging\them-project-management`；审阅新增/修改规则是否明确新旧项目、无文档情形、等价复用、原位保存和写入门禁。 |
| 预期结果 | 满足 Spec A-03/A-04/A-05/A-07/A-08/A-09；不引导迁移或覆盖旧项目资料。 |
| 产物位置 | Governance Skill 和本任务实际涉及的 reference。 |
| 当前状态 | `pass` |

#### 执行记录 / 失败处理与回滚

执行记录：2026-12-15 16:46–16:48 +08:00；主 Agent `embedded-lead`，主 Skill `embedded-project-governance`。用户已批准的唯一实现文件 `skills/embedded-project-governance/SKILL.md` 已更新：补入双根盘点、文档状态分类、`.ai/` 内容等价性、复用而不复制、按项目模式选路径、无确认文档根时先询问、适用性登记及正文生成前复核。实施后审阅差异并执行 `git diff --check -- skills/embedded-project-governance/SKILL.md`（通过）；未运行测试。T-002 已通过。

### T-003：衔接新项目初始化与旧项目接手路由

| 字段 | 内容 |
|---|---|
| order / parallel_group | `3` / `none` |
| source_plan_ids | `P-03` |
| source_spec_ids | `A-03,A-05,A-09` |
| owner_agent / support_agents | `embedded-lead` / `none` |
| owner_skill / supporting_skills | `embedded-project-workflow` / `embedded-project-governance`,`workflow-task-execution` |
| allocation_evidence | Plan §8A；`skills/embedded-project-workflow/SKILL.md` 和 `references/project-modes.md` 均存在；两个现有 Skills 已从 PM 1.0.0 可用缓存核实。 |
| capability_source_version | `them-project-management@1.0.0`; `C:\Users\shuaitan2\.codex\plugins\cache\them-project-management\them-project-management\1.0.0\skills\embedded-project-workflow\SKILL.md`; `C:\Users\shuaitan2\.codex\plugins\cache\them-project-management\them-project-management\1.0.0\skills\embedded-project-governance\SKILL.md`; `C:\Users\shuaitan2\.codex\plugins\cache\them-workflow\them-workflow\1.0.0\skills\workflow-task-execution\SKILL.md`。 |
| confidence / status | `user-confirmed` / `pass` |
| planned_commit_id / changes_existing_behavior / pre_change_user_gate | `C-01` / `yes` / `user-authorized full Task completion on 2026-12-15` |

#### 目标与范围

- 目标：让 Workflow 识别项目模式/阶段并路由到唯一正文 owner，区分初始化新项目与接手既有项目。
- 包含：`skills/embedded-project-workflow/SKILL.md`、`skills/embedded-project-workflow/references/project-modes.md`。
- 不包含：正文生成、项目模板改造、项目目录迁移。
- 输出：流程入口与模式路由更新。

#### 前置条件与步骤

- 依赖：T-001/T-002；修改既有路由前通知用户并等待回复。
- 步骤：确认项目根与工程根 → 判模式和阶段 → 新项目按所选模板、缺路径先确认 → 接手项目保留原结构/风格 → 将适用文档请求交给 owner → 回 Governance 登记索引。

#### 验证

| 字段 | 内容 |
|---|---|
| 证据等级 | `static` |
| 命令或条件 | `cwd=C:\Users\shuaitan2\Desktop\mcu-workbench-host_ai\codex\plugin-split\artifacts\public-repositories\staging\them-project-management`；用 Spec A-03/A-05/A-09 的新项目、无项目级目录的既有项目、必需文档缺失三种情景检查路由文字。 |
| 预期结果 | “没找到项目目录/文档”不会自动判成新项目；新旧项目路径与风格处理无冲突。 |
| 产物位置 | Workflow Skill 与 project-modes reference。 |
| 当前状态 | `pass` |

#### 执行记录 / 失败处理与回滚

执行记录：2026-12-15 16:49–16:51 +08:00；主 Agent `embedded-lead`，主 Skill `embedded-project-workflow`。修改 `skills/embedded-project-workflow/SKILL.md` 与 `references/project-modes.md`，明确新旧项目判定不能由文档缺失推导、项目根/工程根分开映射、旧项目保持原路径和风格、未确认文档根前不创建/写入。实施后静态审阅并执行 `git diff --check`（通过）；未运行测试。用户已授权完成 Task 全部既定范围；保留项目阶段写入门禁。

### T-004：新建项目计划正文 Skill

| 字段 | 内容 |
|---|---|
| order / parallel_group | `4` / `A` |
| source_plan_ids | `P-04` |
| source_spec_ids | `C-01,C-03,C-04,A-04,A-05` |
| owner_agent / support_agents | `embedded-lead` / `none` |
| owner_skill / supporting_skills | `skill-creator` / `embedded-project-governance`,`workflow-task-execution` |
| allocation_evidence | Plan §8A 将项目计划正文分配给新建 `embedded-project-plan`；该 Skill 目前未存在，故采用可用的 Skill Creator 建立定义，Governance 提供路径/元数据契约。 |
| capability_source_version | `openai-bundled skill-creator`（`C:\Users\shuaitan2\.codex\skills\.system\skill-creator\SKILL.md`，已读取）；`them-project-management@1.0.0` Governance Skill；`them-workflow@1.0.0` Task Execution Skill。 |
| confidence / status | `user-confirmed` / `pass` |
| planned_commit_id / changes_existing_behavior / pre_change_user_gate | `C-02` / `no，新增入口` / `not-required` |

#### 目标与范围

- 目标：新增唯一负责全项目计划正文的 `embedded-project-plan`。
- 包含：`skills/embedded-project-plan/SKILL.md`、`skills/embedded-project-plan/assets/project-plan-template.md`；只添加为该 Skill 实际所需的最小资源。
- 不包含：任务级 `.ai/PLAN`、项目实例计划文件、注册表（由 T-010 统一处理）。
- 输出：一份独立可调用的项目计划 Skill 和一份七部分 MVP 模板；路径由 Governance 提供。

#### 前置条件与步骤

- 依赖：T-001/T-002 已完成；Plan P-04 已由用户确认 owner；Plan H-03 已通过。
- 步骤：定义触发语义 → 按 Spec v0.2 创建文档信息、目标/验收、范围、里程碑、资源/依赖、风险/待确认、状态链接七部分模板 → 链接已有 `.ai/PROJECT_STATUS.md`（不存在则不创建）→ 缺资料标 TBD/待确认 → 把实际项目计划写入映射路径 → 交 Governance 登记。

#### 验证

| 字段 | 内容 |
|---|---|
| 证据等级 | `static` |
| 命令或条件 | `cwd=C:\Users\shuaitan2\Desktop\mcu-workbench-host_ai\codex\plugin-split\artifacts\public-repositories\staging\them-project-management`；静态核对 YAML、skill-name、正文 owner、输出边界和不编造事实规则。 |
| 预期结果 | 与现有任务级计划区分清楚；只拥有正式项目计划正文，不取代 Workflow 或 Governance。 |
| 产物位置 | `skills/embedded-project-plan/SKILL.md`、`skills/embedded-project-plan/assets/project-plan-template.md`。 |
| 当前状态 | `pass` |

#### 执行记录 / 失败处理与回滚

执行记录：2026-12-15 16:52–16:54 +08:00；主 Agent `embedded-lead`，主 Skill `skill-creator`，辅助 `embedded-project-governance`。新增 `skills/embedded-project-plan/SKILL.md`、`assets/project-plan-template.md` 和 `agents/openai.yaml`。Skill 明确七段计划正文、TBD 规则、路径交给 Governance、既有 `.ai/PROJECT_STATUS.md` 只链接不创建、避免与动态状态/研发任务计划重复。静态审阅 Skill/template/frontmatter 并执行 `git diff --check -- skills/embedded-project-plan`（通过）；未运行测试。新增 agent metadata 依仓内现有模式。

### T-005A：对齐 PRD 与 SRS 追溯契约

| 字段 | 内容 |
|---|---|
| order / parallel_group | `5` / `A` |
| source_plan_ids | `P-05` |
| source_spec_ids | `C-02,C-03,C-04` |
| owner_agent / support_agents | `embedded-lead` / `none` |
| owner_skill / supporting_skills | `mrd-to-prd` / `embedded-project-governance`,`workflow-task-execution` |
| allocation_evidence | Plan §8A；PM `mrd-to-prd` 当前文件存在并已从 1.0.0 可用缓存核验。 |
| capability_source_version | `them-project-management@1.0.0`; `C:\Users\shuaitan2\.codex\plugins\cache\them-project-management\them-project-management\1.0.0\skills\mrd-to-prd\SKILL.md`; `C:\Users\shuaitan2\.codex\plugins\cache\them-project-management\them-project-management\1.0.0\skills\embedded-project-governance\SKILL.md`; `C:\Users\shuaitan2\.codex\plugins\cache\them-workflow\them-workflow\1.0.0\skills\workflow-task-execution\SKILL.md`。 |
| confidence / status | `user-confirmed` / `pass` |
| planned_commit_id / changes_existing_behavior / pre_change_user_gate | `C-02` / `yes，补充需求追溯输出契约` / `user-authorized full Task completion on 2026-12-15` |

#### 目标与范围

- 目标：保持 PRD 为产品层需求真源，并约定其条目如何被独立 SRS 引用。
- 包含：必要时修改 `skills/mrd-to-prd/SKILL.md`，仅补 PRD ID/版本、Governance 路径映射和指向 SRS 的追溯约定。
- 不包含：重写 MRD/PRD 门禁，不合并 PRD 与 SRS，不改变产品需求字段。
- 输出：现有 PRD owner 的最小交接更新。

#### 前置条件与步骤

- 依赖：T-001/T-002；修改既有正文输出行为时，依 Plan C-02 先通知用户等待回复。
- 步骤：读取现有 PRD 契约 → 找出最小追溯缺口 → 只补可验证的双向引用/ID 语义 → 保持原有门禁和输出结构。

#### 验证

| 字段 | 内容 |
|---|---|
| 证据等级 | `static` |
| 命令或条件 | `cwd=C:\Users\shuaitan2\Desktop\mcu-workbench-host_ai\codex\plugin-split\artifacts\public-repositories\staging\them-project-management`；比对 Spec M-02 和 PRD Skill，确认未将 SRS 合并进 PRD，且门禁无变化。 |
| 预期结果 | PRD/SRS 独立版本和条目追踪边界清晰。 |
| 产物位置 | `skills/mrd-to-prd/SKILL.md`（确有缺口才修改）。 |
| 当前状态 | `pass` |

#### 执行记录 / 失败处理与回滚

执行记录：2026-12-15 16:55 +08:00；主 Agent `embedded-lead`，主 Skill `mrd-to-prd`。检查发现现有 PRD 指令没有稳定需求 ID 或独立 SRS 追溯规则，故仅更新 `skills/mrd-to-prd/SKILL.md` 的写作规则：为可分解到软件的 PRD 需求分配稳定 ID，保持 PRD/SRS 分文档及版本，SRS 回链 PRD ID/版本/条目，不改变 PRD 核心字段和审批门禁。`git diff --check -- skills/mrd-to-prd/SKILL.md` 通过；未修改 PRD 模板、未运行测试。

### T-005B：新建软件需求规格 SRS Skill

| 字段 | 内容 |
|---|---|
| order / parallel_group | `6` / `A` |
| source_plan_ids | `P-05A` |
| source_spec_ids | `C-02,C-03,C-04,A-02,A-04` |
| owner_agent / support_agents | `embedded-lead` / `none` |
| owner_skill / supporting_skills | `skill-creator` / `mrd-to-prd`,`workflow-task-execution` |
| allocation_evidence | Plan §8A 将独立 SRS 正文 owner 定为新建 `embedded-software-requirements`；目前不可用，因此由 Skill Creator 创建，PRD Skill 用于厘清输入边界。 |
| capability_source_version | `openai-bundled skill-creator`；`them-project-management@1.0.0` `mrd-to-prd` cache path；`them-workflow@1.0.0` Task Execution Skill。 |
| confidence / status | `user-confirmed` / `pass` |
| planned_commit_id / changes_existing_behavior / pre_change_user_gate | `C-02` / `no，新增入口` / `not-required` |

#### 目标与范围

- 目标：新增独立维护软件功能/非功能需求、接口约束和可验证验收条件的 SRS owner。
- 包含：`skills/embedded-software-requirements/SKILL.md`、`skills/embedded-software-requirements/assets/srs-template.md` 及其不可或缺的最小 reference。
- 不包含：PRD 正文、应用逻辑转换、设计正文、测试正文（由 `embedded-prd-to-logic`、设计 owner、验证插件分别负责）。
- 输出：拥有 SRS 正文的独立 Skill 和六部分 MVP 模板，支持需求 ID/版本和追溯。

#### 前置条件与步骤

- 依赖：T-001/T-002/T-005A；PRD 条目引用契约须先明确。
- 步骤：按 Spec v0.2 建立文档信息/PRD 版本、范围/接口/约束、功能需求表、适用非功能需求、设计/验证追溯、假设/待确认/依赖六部分 → 每条功能需求赋唯一 ID 和验收条件 → 未知事实标待确认，不复制 PRD 正文。

#### 验证

| 字段 | 内容 |
|---|---|
| 证据等级 | `static` |
| 命令或条件 | `cwd=C:\Users\shuaitan2\Desktop\mcu-workbench-host_ai\codex\plugin-split\artifacts\public-repositories\staging\them-project-management`；静态检查名称、触发范围、SRS ID/version、PRD trace、设计/测试关联、证据不足处理。 |
| 预期结果 | SRS 可独立更新/追踪，与 PRD、应用逻辑、设计、测试 owner 不冲突。 |
| 产物位置 | `skills/embedded-software-requirements/SKILL.md`、`skills/embedded-software-requirements/assets/srs-template.md`。 |
| 当前状态 | `pass` |

#### 执行记录 / 失败处理与回滚

执行记录：2026-12-15 16:56–16:58 +08:00；主 Agent `embedded-lead`，主 Skill `skill-creator`，辅助 `mrd-to-prd`。新增 `skills/embedded-software-requirements/SKILL.md`、`assets/srs-template.md` 与 `agents/openai.yaml`。包含 Spec 确认的六段 SRS、稳定需求 ID、PRD 版本和条目追溯、设计/验证关联、非功能项按适用性填写及 TBD 规则；不复制 PRD 正文。静态审阅并执行 `git diff --check -- skills/embedded-software-requirements`（通过）；未运行测试。

### T-006：对齐软件与硬件设计文档边界

| 字段 | 内容 |
|---|---|
| order / parallel_group | `7` / `A` |
| source_plan_ids | `P-05B` |
| source_spec_ids | `C-03,C-04,A-02` |
| owner_agent / support_agents | `embedded-lead` / `none` |
| owner_skill / supporting_skills | `embedded-architecture-planner` / `embedded-project-governance`,`workflow-task-execution` |
| allocation_evidence | Plan §8A；`embedded-architecture-planner` 与 Governance 文件存在且从 PM 1.0.0 缓存核验；硬件 owner 在 `them-hardware` 由硬件领域 Skill 承担，PM 仅登记链接。 |
| capability_source_version | PM `1.0.0` `C:\Users\shuaitan2\.codex\plugins\cache\them-project-management\them-project-management\1.0.0\skills\embedded-architecture-planner\SKILL.md`; them-hardware `1.0.0`（Plan §8A 证据）；them-workflow `1.0.0` `C:\Users\shuaitan2\.codex\plugins\cache\them-workflow\them-workflow\1.0.0\skills\workflow-task-execution\SKILL.md`。 |
| confidence / status | `user-confirmed` / `pass` |
| planned_commit_id / changes_existing_behavior / pre_change_user_gate | `C-02` / `yes，补充正式设计追溯契约` / `user-authorized full Task completion on 2026-12-15` |

#### 目标与范围

- 目标：软硬件设计分别作为正式文档，各自有正文 owner；Governance 建立跨文档关系。
- 包含：必要时修改 `skills/embedded-architecture-planner/SKILL.md`；不改 them-hardware 技能，除非 Plan 文件范围/用户授权明确扩展。
- 不包含：新增统一总体系统设计正文、不将硬件设计归属到 PM。
- 输出：软件设计引用 SRS 的约定及与硬件设计的索引/关系契约。

#### 前置条件与步骤

- 依赖：T-001/T-002/T-005B；若需要改既有架构规划行为，先按 Plan C-02 通知等待用户。
- 步骤：核对现有架构输出 → 仅在缺少时补文档 ID/版本和 SRS 追踪 → 由硬件 Skill 保持硬件正文 → Governance 登记两个独立权威链接。

#### 验证

| 字段 | 内容 |
|---|---|
| 证据等级 | `static` |
| 命令或条件 | `cwd=C:\Users\shuaitan2\Desktop\mcu-workbench-host_ai\codex\plugin-split\artifacts\public-repositories\staging\them-project-management`；检查变更未把软硬件正文合并、硬件 owner 未迁移、软件设计引用 SRS。 |
| 预期结果 | Spec 设计文档分立约束有对应 owner/链接规则。 |
| 产物位置 | PM `embedded-architecture-planner` 及治理模型（若存在真实缺口）。 |
| 当前状态 | `pass` |

#### 执行记录 / 失败处理与回滚

执行记录：2026-12-15 17:00 +08:00；主 Agent `embedded-lead`，主 Skill `embedded-architecture-planner`。现有 formal architecture template 不包含 PRD/SRS 追溯或独立设计责任说明；仅在 `skills/embedded-architecture-planner/SKILL.md` 补充软件/固件正式设计的 Governance 路径、SRS ID/版本追溯和硬件设计分立要求；未修改 `references/output-templates.md` 或 them-hardware 文件。`git diff --check -- skills/embedded-architecture-planner/SKILL.md` 通过；未运行测试。

### T-007：新建合并用户与运维内容的用户手册 Skill

| 字段 | 内容 |
|---|---|
| order / parallel_group | `8` / `A` |
| source_plan_ids | `P-06,P-07` |
| source_spec_ids | `C-01,C-03,C-04,A-02,A-04` |
| owner_agent / support_agents | `embedded-lead` / `none` |
| owner_skill / supporting_skills | `skill-creator` / `embedded-project-governance`,`workflow-task-execution` |
| allocation_evidence | Plan §8A 用户确认一份用户手册合并操作和运维内容；新 Skill 不存在，Skill Creator 可用。 |
| capability_source_version | `openai-bundled skill-creator`; `them-project-management@1.0.0` Governance Skill; `them-workflow@1.0.0` Task Execution Skill。 |
| confidence / status | `user-confirmed` / `pass` |
| planned_commit_id / changes_existing_behavior / pre_change_user_gate | `C-02` / `no，新增入口` / `not-required` |

#### 目标与范围

- 目标：新建唯一正文 owner `embedded-user-manual`，输出一份分受众章节的用户手册，并涵盖必要运维内容。
- 包含：`skills/embedded-user-manual/SKILL.md`、`skills/embedded-user-manual/assets/user-manual-template.md` 及真正需要的最小 reference。
- 不包含：`embedded-operations-manual`、`OPERATIONS_MANUAL.md`、运维专属目录；不复制构建/烧录/调试 Runbook。
- 输出：七部分 MVP 用户手册模板与正文生成能力；用户操作、部署/配置、日常维护、故障恢复、升级/回退均可在同一手册分受众呈现，工程 Runbook 以链接引用。

#### 前置条件与步骤

- 依赖：T-001/T-002；适用阶段是用户交付/运维移交前，不要求开发初期建空文件。
- 步骤：明确适用版本与受众 → 从项目/工程证据组织操作说明 → 标注未知/待确认 → 链接工程 Runbook → 交 Governance 登记权威路径。

#### 验证

| 字段 | 内容 |
|---|---|
| 证据等级 | `static` |
| 命令或条件 | `cwd=C:\Users\shuaitan2\Desktop\mcu-workbench-host_ai\codex\plugin-split\artifacts\public-repositories\staging\them-project-management`；检查仅有一个手册 owner 和正文类型，所有用户/运维章节覆盖在同一手册，阶段/路径遵守 Spec。 |
| 预期结果 | 不重复生成用户手册与运维手册，不新增专用目录。 |
| 产物位置 | `skills/embedded-user-manual/SKILL.md`、`skills/embedded-user-manual/assets/user-manual-template.md`。 |
| 当前状态 | `pass` |

#### 执行记录 / 失败处理与回滚

执行记录：2026-12-15 17:02–17:04 +08:00；主 Agent `embedded-lead`，主 Skill `skill-creator`。新增 `skills/embedded-user-manual/SKILL.md`、`assets/user-manual-template.md` 与 `agents/openai.yaml`。模板按已确认七段内容合并用户和运维章节，明确交付阶段生成、工程 Runbook 只链接、路径交 Governance、未经验证的操作不写成已验证事实。静态审阅并执行 `git diff --check -- skills/embedded-user-manual`（通过）；未运行测试。

### T-008：在验证插件新增系统级测试文档 Skill 并接入路由

| 字段 | 内容 |
|---|---|
| order / parallel_group | `9` / `A` |
| source_plan_ids | `P-08` |
| source_spec_ids | `C-01,C-02,C-03,C-04,A-01,A-02,A-06` |
| owner_agent / support_agents | `embedded-lead` / `none` |
| owner_skill / supporting_skills | `skill-creator` / `embedded-unit-test-generator`,`workflow-task-execution` |
| allocation_evidence | 用户明确批准验证插件新增 `embedded-test-documentation`；该 Skill 在 them-verification checkout 与 1.0.0 cache 均未发现，故需创建。现有单元测试 Skill 文件存在。 |
| capability_source_version | `openai-bundled skill-creator`; them-verification `1.0.0` `skills/embedded-unit-test-generator/SKILL.md` 已读取；新测试文档 Skill `unavailable`（创建目标）。 |
| confidence / status | `user-confirmed` / `pass` |
| planned_commit_id / changes_existing_behavior / pre_change_user_gate | `C-03` / `no，新增能力` / `not-required` |

#### 目标与范围

- 目标：在 them-verification 增加系统/集成/产品验收层测试计划、用例、执行记录和报告正文 owner；PM 侧只做路由与索引。
- 包含：`..\them-verification\skills\embedded-test-documentation\SKILL.md`、`assets/system-test-plan-template.md`、`assets/system-test-report-template.md`、`agents/openai.yaml`；以及 PM `skills/embedded-project-workflow/SKILL.md` 和 `references/project-modes.md` 的测试路由。
- 不包含：修改/替换单元测试 owner；生产测试工具改造；PM 插件写测试正文；任何产品测试执行。
- 输出：them-verification 新 Skill、测试计划/报告两份模板和 PM 路由更新。

#### 前置条件与步骤

- 依赖：T-001/T-002；具体 Verification 注册入口在当前 checkout 中为 `skill-map.json`，T-010 负责入口登记。
- 步骤：定义系统级与单元测试边界 → 按 Spec v0.2 分别建立七段测试计划与六段测试报告模板 → 计划含用例 ID/需求/前置条件/步骤/预期结果，报告含实际结果/证据/偏差/未验证项 → PM Workflow 路由/索引，不复制正文 → 将新 Skill ID 提交 T-010 注册。

#### 验证

| 字段 | 内容 |
|---|---|
| 证据等级 | `static` |
| 命令或条件 | `cwd=C:\Users\shuaitan2\Desktop\mcu-workbench-host_ai\codex\plugin-split\artifacts\public-repositories\staging\them-verification` 与 PM 根；静态核对两个插件责任边界、单元测试不回归、Skill ID/路径和 Spec A-01/A-02/A-06。 |
| 预期结果 | 系统级正文唯一属于验证插件；PM 不复制测试正文；测试 Skill 入口后续由 T-010 登记。 |
| 产物位置 | Verification 新 Skill 与 `assets/system-test-plan-template.md`、`assets/system-test-report-template.md`；PM Workflow Skill/reference（若缺路由契约）。 |
| 当前状态 | `pass` |

#### 执行记录 / 失败处理与回滚

执行记录：2026-12-15 17:06–17:08 +08:00；主 Agent `embedded-lead`，主 Skill `skill-creator`，辅助 `embedded-unit-test-generator`。在 them-verification 新增 `embedded-test-documentation/SKILL.md`、七段测试计划模板、六段测试报告模板和 `agents/openai.yaml`；PM Workflow 明确单元测试与系统/集成/产品验收文档分流，PM 只路由/索引，报告必须依据真实执行证据。分别在 them-verification 与 PM 仓库执行 `git diff --check`（通过）；未运行产品测试或自动化测试。Skill map/README 注册留给 T-010。

### T-009：对齐日常变更记录与交付报告边界

| 字段 | 内容 |
|---|---|
| order / parallel_group | `10` / `A` |
| source_plan_ids | `P-09` |
| source_spec_ids | `C-02,C-03,A-02` |
| owner_agent / support_agents | `embedded-lead` / `none` |
| owner_skill / supporting_skills | `embedded-change-report` / `embedded-team-sync`,`embedded-project-governance`,`workflow-task-execution` |
| allocation_evidence | Plan §8A；Change Report 与 Team Sync SKILL 文件均存在并从 PM 1.0.0 缓存核实。 |
| capability_source_version | PM `1.0.0` `.../embedded-change-report/SKILL.md`; `.../embedded-team-sync/SKILL.md`; Governance Skill；Workflow Task Execution Skill。 |
| confidence / status | `user-confirmed` / `pass (no change required)` |
| planned_commit_id / changes_existing_behavior / pre_change_user_gate | `C-02` / `可能调整既有报告边界` / `awaiting_user_reply` |

#### 目标与范围

- 目标：明确 `.ai/TASK_LOG.md` 日常记录、`embedded-change-report` 版本/交付报告，以及条件性正式变更审批的边界。
- 包含：必要时调整 `skills/embedded-change-report/SKILL.md`、`skills/embedded-team-sync/SKILL.md`。
- 不包含：新增变更管理 Skill、审批模板或无条件台账；不改变 TASK_LOG append-only 约束。
- 输出：记录复用和既有审批路由说明。

#### 前置条件与步骤

- 依赖：T-001/T-002；如果调整现有输出行为，先通知用户等待 Plan C-02 门禁回复。
- 步骤：验证 TASK_LOG 可承载日常目标/文件/验证/结果/风险/下一步 → 交付摘要归 Change Report → 仅在项目流程、客户合同或合规要求时将正式申请/影响/批准记录交既有项目责任人/模板 → Governance 登记链接。

#### 验证

| 字段 | 内容 |
|---|---|
| 证据等级 | `static` |
| 命令或条件 | `cwd=C:\Users\shuaitan2\Desktop\mcu-workbench-host_ai\codex\plugin-split\artifacts\public-repositories\staging\them-project-management`；检查无新增变更审批 Skill/常驻台账，正式审批仅为条件项且 owner 是项目既有责任人。 |
| 预期结果 | 三种记录各有清晰责任边界、无重复职责。 |
| 产物位置 | 仅为本任务确认有缺口的现有 Skill 文件。 |
| 当前状态 | `pass (no-op)` |

#### 执行记录 / 失败处理与回滚

执行记录：2026-12-15；静态审阅 `embedded-team-sync/SKILL.md` 确认 `.ai/TASK_LOG.md` 是 append-only 任务历史，能承载目标、变更文件、验证、结果、风险和下一步；审阅 `embedded-change-report/SKILL.md` 确认正式变更/发布报告由其负责，审批申请与影响评估仅在项目流程、合同或合规要求时走既有责任人与模板。治理流程登记链接，不复制正文。结论：现有职责满足 Spec，无重复台账或新 Skill 缺口；按 no-op 通过，未修改这两份既有 Skill。

### T-010：更新两插件的 Skill 发现和说明入口

| 字段 | 内容 |
|---|---|
| order / parallel_group | `11` / `none` |
| source_plan_ids | `P-10` |
| source_spec_ids | `A-02,A-06` |
| owner_agent / support_agents | `embedded-lead` / `none` |
| owner_skill / supporting_skills | `workflow-task-execution` / `skill-creator` |
| allocation_evidence | Plan §8A；PM checkout 明确拥有 `skill-map.json`、README 和 manifest 校验工具；Verification checkout 也拥有 `skill-map.json`、README 及自身校验入口。任务聚合已完成的 Skill ID，不另造注册规范。 |
| capability_source_version | PM `1.0.0`：`skill-map.json`、`README.md`、`plugin.json`、`descriptor.json`、`.codex-plugin/`、`.cursor-plugin/`; Verification `1.0.0`：对应仓库同名入口；两边 `plugin.json` 的 skills root 都是 `./skills/`。 |
| confidence / status | `confirmed` / `pass` |
| planned_commit_id / changes_existing_behavior / pre_change_user_gate | `C-02,C-03` / `no，仅扩展发现入口` / `not-required` |

#### 目标与范围

- 目标：让新增的 3 个 PM Skills 和 1 个 Verification Skill 可被插件发现，并更新 Skill 数量/能力说明。
- 包含：PM `skill-map.json`、`README.md`；Verification `skill-map.json`、`README.md`。两个 `plugin.json` 均已指向 `./skills/`，无需修改 host manifest；当前 Core Skill commands 是精选子集，不新增命令文件。
- 不包含：改变插件 host manifest 格式、运行时、其它插件功能；除非现有约定确证需要，不新增命令文件。
- 输出：两插件注册与发现映射一致；PM 数量从 13 到 16，Verification 从 5 到 6（按新增单一 Skill 计算）。

#### 前置条件与步骤

- 依赖：T-003/T-004/T-005B/T-007/T-008/T-009；两个新 Skill 的真实 ID/路径确认。
- 步骤：遵循两仓现有 map schema → 注册 canonical Skill 目录 → 同步 README 的数量/能力/命令入口（如果现有政策要求）→ 检查 manifest/descriptor 无需额外改动，若需改动记录依据 → 排除全部用户预存差异。

#### 验证

| 字段 | 内容 |
|---|---|
| 证据等级 | `static` |
| 命令或条件 | 分别在 `C:\Users\shuaitan2\Desktop\mcu-workbench-host_ai\codex\plugin-split\artifacts\public-repositories\staging\them-project-management` 与 `C:\Users\shuaitan2\Desktop\mcu-workbench-host_ai\codex\plugin-split\artifacts\public-repositories\staging\them-verification`；静态解析 JSON/README 映射并确认每个新路径存在、ID 唯一、数量相符。 |
| 预期结果 | 两个 Skill map 无重复 ID/缺失路径；公开说明与当前 Skill 集一致；未修改 manifest 运行机制。 |
| 产物位置 | 上述两插件注册/说明文件。 |
| 当前状态 | `pass` |

#### 执行记录 / 失败处理与回滚

执行记录：2026-12-15；PM `skill-map.json` 新增 `embedded-project-plan`、`embedded-software-requirements`、`embedded-user-manual`，README 数量从 13 更新为 16 并补正文能力说明；Verification `skill-map.json` 注册 `embedded-test-documentation`，README 从五个更新为六个并补系统/集成/验收测试计划与报告说明。既有两个 `plugin.json` 已通过 `./skills/` 根路径自动发现 Skills，不需改动；README 的 Core Skill commands 为精选入口，不扩展命令清单。

### T-011：对照 Spec 完成跨插件静态验收

| 字段 | 内容 |
|---|---|
| order / parallel_group | `12` / `none` |
| source_plan_ids | `P-11` |
| source_spec_ids | `A-01–A-10` |
| owner_agent / support_agents | `embedded-lead` / `none` |
| owner_skill / supporting_skills | `workflow-final-review` / `workflow-task-execution` |
| allocation_evidence | Plan §8A 将最终 Review 分配给 `workflow-final-review`；Task Execution 与 Final Review Skills 均存在于 them-workflow 1.0.0 目录。 |
| capability_source_version | `them-workflow@1.0.0`; `C:\Users\shuaitan2\Desktop\mcu-workbench-host_ai\codex\plugin-split\artifacts\public-repositories\staging\them-workflow\skills\workflow-final-review\SKILL.md`; `C:\Users\shuaitan2\Desktop\mcu-workbench-host_ai\codex\plugin-split\artifacts\public-repositories\staging\them-workflow\skills\workflow-task-execution\SKILL.md`。 |
| confidence / status | `confirmed` / `pass` |
| planned_commit_id / changes_existing_behavior / pre_change_user_gate | `C-03` / `no，静态核对` / `not-required` |

#### 目标与范围

- 目标：逐项核对 Spec A-01–A-10，确认跨 PM/Verification 的内容边界、五份模板、注册入口和预存差异保护。
- 包含：两仓最终 diff、Skill map、文档契约、必要的 README 链接和相关静态证据。
- 不包含：实现阶段测试、实际硬件验证、测试文档样例生成、用户项目迁移、提交/推送。
- 输出：最终 Review 记录和未解决项列表；失败回到对应 Task 或上游 Plan/Spec。

#### 前置条件与步骤

- 依赖：T-001–T-010 均完成；若既有行为修改门禁未获回复，相关内容保持未改并将整体验收标为未完成/阻塞。
- 步骤：逐条检查 A-01..A-10 → 对照 owner 唯一性/阶段适用/五份新模板结构/既有模板不变/路径策略/`.ai/` 去重 → 核对所有入口映射 → 查看 git diff/status → 排除原有 `00_Docs/04_需求文档/task.md` 改动 → 交付 Review 结果。

#### 验证

| 字段 | 内容 |
|---|---|
| 证据等级 | `static` |
| 命令或条件 | PM 与 Verification 仓库根目录；静态逐条审阅 Spec A-01–A-10 和最终 diff/status。此 Task 不运行自动化测试。 |
| 预期结果 | 每条验收有文件/链接证据；五份新增模板章节与 Spec 一致；既有模板未被重写；既有用户改动未覆盖/未纳入提交；未执行项如实标注。 |
| 产物位置 | workflow-final-review 结果/验收记录。 |
| 当前状态 | `pass` |

#### 执行记录 / 失败处理与回滚

执行记录：2026-12-15；按 Spec A-01–A-10 静态审阅治理责任、PM/Verification 路由、五份新增模板、既有 PRD/设计/单元测试/交付模板保留、路径/旧项目兼容、`.ai/` 等价复用、注册 ID/路径和未提交变更保护。七类均有唯一正文 owner 或条件流程；变更日志无重复；两个 Skill Map 与 README 数量/说明一致，manifest skills root 保持 `./skills/`。未运行自动化测试（符合本 Task 非目标）。原预存 `00_Docs/04_需求文档/task.md` 仅保留其既有修改，未触碰或纳入变更。本次静态验收通过。

## 5. 任务级验收汇总

| task_id | 验收项 | 证据等级 | 命令/条件 | 预期结果 | 产物 | 状态 |
|---|---|---|---|---|---|---|
| T-001 | 文档类型/元数据完整 | static | 逐项对照 Spec C-01–C-08 | 七类模型唯一且完整 | document-model.md | pass |
| T-002 | 治理审计与索引规则完整 | static | 对照 Spec A-03/A-04/A-05/A-07/A-08/A-09 | 不误判、不迁移、不覆盖 | Governance Skill/reference | pass |
| T-003 | 新旧项目路由可区分 | static | 审阅三类项目模式情景 | 缺项目文档不自动视为新项目 | Workflow Skill/reference | pass |
| T-004 | 项目计划正文 owner 建立 | static | 检查 Skill 契约与路径边界 | 不与任务计划混淆 | embedded-project-plan | pass |
| T-005A/T-005B | PRD/SRS 分开且可追溯 | static | 检查独立 ID/版本/关联 | 两份正文独立维护 | PRD 契约/SRS Skill | pass |
| T-006 | 软硬件设计分立 | static | 检查正文 owner 和链接 | 不合并设计正文 | 设计 owner 契约 | pass |
| T-007 | 单一用户手册含运维章节 | static | 检查内容与阶段 | 不创建独立运维手册 | embedded-user-manual | pass |
| T-008 | 测试文档由 Verification 负责 | static | 检查系统级与单测边界 | PM 只路由/登记 | Verification Skill + PM 路由 | pass |
| T-009 | 变更记录边界无重复 | static | 检查三种记录责任 | 条件审批复用原流程，不新增 Skill | Change Report/Team Sync | pass (no-op) |
| T-010 | Skills 可发现 | static | 静态检查 map/README/path | ID、路径、数量一致 | 两插件注册文件 | pass |
| T-011 | Spec 最终验收完整 | static | 对照 A-01–A-10 与 diff/status | 证据充分，保留既有修改 | Review 记录 | pass |

## 6. 阻塞与未验证项

| ID | 类型 | 内容 | 影响任务 | 证据/补证动作 | 状态 |
|---|---|---|---|---|---|
| B-01 | 未验证 | 新 Skills 已创建；注册 schema、路径和公开说明已按两仓现有约定静态核对。自动化测试未运行。 | T-004,T-005B,T-007,T-008,T-010 | 静态检查 Skill Map JSON、ID 唯一性、路径存在性和 README 数量。 | closed |
| B-02 | 门禁 | T-003/T-005A/T-006/T-009 涉及 Task 已列的既有路由/输出契约。 | T-003,T-005A,T-006,T-009 | 用户于 2026-12-15 明确授权继续执行至 Task 完成；按各任务既定文件范围实施。 | closed |
| B-03 | 未验证 | 系统级测试 Skill、Skill Map 和公开能力说明均已创建并核验。 | T-010,T-011 | 已静态核对 ID、路径和 README。 | closed |
| B-04 | 门禁 | Plan v0.2 H-03 用户审查。 | T-001–T-011 | 用户于 2026-12-15 指示开始执行，H-03 通过。 | closed |

## 7. 下游交接

- 需求/约束输入：`C:\Users\shuaitan2\Desktop\mcu-workbench-host_ai\codex\plugin-split\artifacts\public-repositories\staging\them-project-management\.ai\spec-workflow-docs\SPEC-20261214-project-documentation-capability.md` @ `v0.2`。
- 实施路线输入：`C:\Users\shuaitan2\Desktop\mcu-workbench-host_ai\codex\plugin-split\artifacts\public-repositories\staging\them-project-management\.ai\spec-workflow-docs\PLAN-20261214-project-documentation-capability.md` @ `v0.2`；H-03 已通过。
- 任务清单：本文件。
- 阶段级 Agent/Skill 基线：Plan §8A；主 Agent `embedded-lead`。
- 执行规则：Plan v0.2 H-03 已通过；用户明确授权按依赖执行至 Task 完成。T-001–T-011 均已完成。
- 里程碑提交授权：Plan §8B C-01/C-02/C-03 限本地精确范围，不 push；开始前排除预存 diff。
- 新事实回传：影响需求/验收回 `workflow-review-gate`；改变批准实施路线回 `workflow-integration-plan`。
- 未执行项：没有运行自动化测试/测试套件、没有提交或推送；原有用户改动 `00_Docs/04_需求文档/task.md` 未触碰。

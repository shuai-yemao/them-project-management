# 编码规范检查迁移与 tools-quality 退役 Task

> 本清单由已放行的 Spec v0.4 与 Plan v0.1 派生。由于标准项目 `00_Docs/04_需求文档/task.md` 已有用户工作区内容，本清单使用 request-specific 路径，避免覆盖。

## 1. 元数据

| 字段 | 内容 |
|---|---|
| request_id | `REQ-PM-CODING-STANDARD-CHECKS-001` |
| 任务清单版本 | `v0.1` |
| 状态 | `完成` |
| 项目路径与提交 | `C:\Users\shuaitan2\Desktop\mcu-workbench-host_ai\codex\plugin-split\artifacts\public-repositories\staging`；PM `develop @ a8f3bd8a20a763977da1697480a4d09d425d4a73`；Verification `develop @ cb2eb9e28b1a5a5342dfe8391e85d32299c01241`；Workflow `develop @ c2ab6e0530a21da50b9d06a40348be00a75dd900`；Delivery `develop @ f71a1857de0a998ee2ba4c5a443801e6a8ceb841` |
| 输入 Spec 与版本 | [`SPEC-20261204-coding-standard-checks-migration.md`](SPEC-20261204-coding-standard-checks-migration.md) v0.4，H-02 approved |
| 输入 Plan | [`PLAN-20261207-coding-standard-checks-migration.md`](PLAN-20261207-coding-standard-checks-migration.md) v0.1，H-03 approved |
| Spec 力度 | `full` |
| 风险叠加门禁 | `human_review`；用户 2026-12-07 指示“开始生成 task 执行”作为 H-02/H-03 放行依据 |
| 生成时间 | `2026-12-07 Asia/Shanghai` |
| 阶段级 Agent/Skill 基线 | Plan §8A；串行执行，无协作 Agent |
| 需求提出时间/最迟交付 | `2026-12-04 Asia/Shanghai / 未指定` |
| 计划内本地提交授权 | `none` |
| 下游执行 Skill | `workflow-task-execution` |

## 2. 总体任务图

```text
T-001 PM 规范复核 → T-002 Workflow 替代门禁 → T-003 Verification 退役 → T-004 Delivery 路由 → T-005 静态验收
```

- 总体目标：迁移必要注释、公开 API Doxygen、格式检查流程至 PM 编码规范，安全移除 Verification `tools-quality`，并保持 Workflow/Delivery 活动路由完整。
- 非目标：不迁移 Cppcheck/MISRA、一般缺陷审查、Map/内存分析或单测职责；不修改固件；不新增/运行测试；不提交或推送。
- 关键串行链：`T-001 → T-002 → T-003 → T-004 → T-005`。
- 可并行任务组：无；多仓共享路由语义且删除必须晚于 Workflow 替代门禁。
- 不可并行原因：跨插件调用合同、注册映射及活动路由需按先建立替代责任、后删除源 Skill 的顺序变更。

## 3. 任务索引

| 顺序 | task_id | 任务名称 | 前置任务 | 并行组 | 主 Agent | 主实现 Skill | 辅助 Skill | 验证等级 | 状态 |
|---:|---|---|---|---|---|---|---|---|---|
| 1 | T-001 | 复核 PM 编码规范迁移及基线 | `none` | `none` | `embedded-lead` | `embedded-coding-standard` | `embedded-project-governance` | `static` | `pass` |
| 2 | T-002 | 移除 Workflow 对 tools-quality 的活动依赖 | `T-001` | `none` | `embedded-lead` | `workflow-final-review` | `workflow-review-gate` | `static` | `pass` |
| 3 | T-003 | 删除 Verification tools-quality Skill 与入口 | `T-002` | `none` | `embedded-lead` | `workflow-task-execution` | `workflow-integration-plan` | `static` | `pass` |
| 4 | T-004 | 更新 Delivery 活动路由与 Git handoff | `T-003` | `none` | `embedded-lead` | `debug-triage` | `build-failure-diagnosis`, `git-change-commit` | `static` | `pass` |
| 5 | T-005 | 执行四仓库静态验收并记录结果 | `T-004` | `none` | `embedded-lead` | `workflow-final-review` | 各仓库 validate/manifests/links | `static` | `pass` |

## 4. 任务详情

### T-001：复核 PM 编码规范迁移及基线

| 字段 | 内容 |
|---|---|
| order / source_plan_ids / source_spec_ids | `1 / P-01,P-02 / REQ-01,REQ-02,H-02` |
| owner_agent / support_agents | `embedded-lead / none` |
| owner_skill / supporting_skills | `embedded-coding-standard / embedded-project-governance` |
| allocation_evidence | PM Skill 与模板已有迁移工作区改动；Plan §8A；PM 插件 v1.0.0 |
| capability_source_version | `them-project-management@1.0.0`；本地 `skills/embedded-coding-standard/` |
| confidence / status | `confirmed / 执行中` |
| planned_commit_id / changes_existing_behavior / pre_change_user_gate | `none / no（仅文档职责）/ not-required` |

#### 目标与执行

确认 PM Skill/模板具备必要注释与公开 API Doxygen 的语义检查、配置驱动的格式检查步骤、报告字段、只读默认与例外管理；读取并保留四仓库基线，不扩大文件范围。

1. 对照 Spec REQ-01/02 检查 `skills/embedded-coding-standard/SKILL.md` 与 `references/coding-standard.md`。
2. 确认不复制 Cppcheck/MISRA 或一般缺陷审查职责。
3. 记录已有工作区改动和检查结果；有缺口时仅作最小修订。

#### 验证与回滚

静态文档审阅；PM `npm run validate`、`npm run validate:links`。失败时仅修正本任务列明的 PM Skill/参考文件；不重置现有改动。

#### 执行记录

| 字段 | 内容 |
|---|---|
| 执行开始/结束时间 | `2026-12-07 / 完成` |
| 分支与 commit | `develop @ a8f3bd8a20a763977da1697480a4d09d425d4a73` |
| 修改文件 | 当前未新增 PM Skill 修改；本 Task/Spec/Plan 属于本次 request 文档 |
| 验证证据 | `them-project-management`: `npm run validate`、`npm run validate:links` 通过；对照 Spec REQ-01/02 文档审阅通过。 |
| 里程碑提交 | `not committed` |

### T-002：移除 Workflow 对 tools-quality 的活动依赖

前置 `T-001`。更新 `workflow-final-review`、其 references、requirements-router、review-gate 与 cross-plugin capability index；由 Workflow 汇总 `embedded-coding-standard`、`static-analysis`、`embedded-bug-hunter` 及适用构建/测试/内存/目标证据，直接输出 Spec 最终通过/阻塞结论。历史快照只能注明为历史参考。执行 Workflow validate、manifest、link 与活动路由搜索后方可进入 T-003。

执行记录：已更新主 Skill、capability-index、collaboration-protocol、prompt-contract、requirements-router、review-gate 与 cross-plugin capability index；`npm run validate`、`npm run validate:manifests`、`npm run validate:links` 均通过；活动 Workflow 路由搜索无 `tools-quality`/`final-gate` 命中。历史共享快照保留在只读参考区，本次没有将其作为活动路由。

### T-003：删除 Verification tools-quality Skill 与入口

前置 `T-002`。删除 `skills/tools-quality/` 与 `commands/use-verify-tools-quality.md`；同步 `skill-map.json`、`index.js`、同步器、validator、README 和既有测试断言。保留其余 Skills 与此前 `tools-verification` 删除状态。只修改断言，不新增或运行测试。

执行记录：Verification 的源 Skill 目录和命令入口已删除；`skill-map.json`、`index.js`、`scripts/sync-skills.js`、`scripts/validate.js`、README 与五处既有断言已同步。同步器识别退役投影 ID，并仅在 marker 管理文件哈希完全匹配时移除旧投影；用户改动会触发拒绝覆盖。`npm run validate`、`npm run validate:manifests`、`npm run validate:links` 均通过；未运行 Jest。

### T-004：更新 Delivery 活动路由与 Git handoff

前置 `T-003`。编码规范转交 PM `embedded-coding-standard`；Cppcheck/MISRA 转交 Verification `static-analysis`；一般缺陷审查转交 `embedded-bug-hunter`；保留 Map/内存和单测既有分流。修改 build-failure-diagnosis、debug-triage、triage symptom 路由及三个 Git embedded handoff 参考文件。

执行记录：已更新 Build Failure、Debug Triage、症状候选路由和三个 Git handoff；Delivery `validate`、`validate:manifests`、`validate:links`、`git diff --check` 通过；活动 Delivery 文件无 `tools-quality`/`final-gate` 命中。

### T-005：执行四仓库静态验收并记录结果

前置 `T-004`。运行四仓库 `validate`、适用的 `validate:manifests`、`validate:links`、`git diff --check` 和活动 `tools-quality` 路由搜索。不得运行 Jest、固件构建或板级测试；这些结果标记为未执行，不推断通过。

执行记录：四仓库 `validate`、`validate:manifests`、`validate:links` 与 `git diff --check` 全部通过；活动 Workflow/Delivery 路由和 Verification 注册入口搜索无 `tools-quality`/`final-gate` 命中。Jest、固件构建、板级测试未运行，属于本任务明确排除项。

## 5. 任务级验收汇总

| task_id | 验收项 | 证据等级 | 命令/条件 | 预期结果 | 产物 | 状态 |
|---|---|---|---|---|---|---|
| T-001 | PM 三项职责已迁移且不与专职审查重叠 | `static` | 文档对照、PM validate/links | 规则与流程完整，校验通过 | PM Skill、编码规范模板 | `pass` |
| T-002 | Workflow 活动路线不再依赖 `tools-quality` | `static` | Workflow validate/manifests/links、rg 活动引用 | 替代证据来源和最终责任明确 | Workflow 路由文档 | `pass` |
| T-003 | Verification Skill/命令/注册入口移除且保留其余 Skills | `static` | Verification validate/manifests/links、目录/入口检查 | 无该 Skill 活动注册，其余注册正确 | Verification 包配置 | `pass` |
| T-004 | Delivery 路由指向唯一责任方 | `static` | Delivery validate/manifests/links、rg 活动引用 | 无悬空 `tools-quality` 活动路由 | Delivery handoff 文档 | `pass` |
| T-005 | 四仓库静态校验通过，变更边界干净 | `static` | 四仓库 validate、manifests、links、`git diff --check` | 全部适用校验退出码为 0 | 命令输出与本清单记录 | `pass` |

## 6. 阻塞与未验证项

| ID | 类型 | 内容 | 影响任务 | 证据/补证动作 | 状态 |
|---|---|---|---|---|---|
| U-01 | 未验证 | PM 文档校验与四仓库最终静态校验尚未在本轮重跑 | `T-001`–`T-005` | PM 与四仓库适用静态 validator 已重跑并通过 | `closed` |
| U-02 | 非目标/未执行 | Jest、固件构建、板级行为本任务不执行 | 无 | 本任务边界不要求这些证据，不据此宣称功能通过 | `closed` |

### T-005 静态验收执行结果

| 仓库 | validate | manifests | links | `git diff --check` | 活动路由搜索 |
|---|---|---|---|---|---|
| them-project-management | pass | pass | pass | pass（仅提示既有 CRLF/LF 转换） | pass |
| them-verification | pass（5 Skills） | pass | pass | pass（仅提示既有 CRLF/LF 转换） | pass |
| them-workflow | pass（8 Skills/153 refs） | pass | pass | pass（仅提示既有 CRLF/LF 转换） | pass |
| them-delivery | pass（47 Skills） | pass | pass | pass（仅提示既有 CRLF/LF 转换） | pass |

## 7. 下游交接

- 需求输入：本目录 `SPEC-20261204-coding-standard-checks-migration.md` v0.4。
- 实施路线：本目录 `PLAN-20261207-coding-standard-checks-migration.md` v0.1。
- 执行规则：严格按 `T-001 → T-002 → T-003 → T-004 → T-005`；T-002 必须先通过静态校验，才允许删除 T-003 的源 Skill。
- 每个任务完成后回写状态、文件和验证证据；发现责任缺口时退回 `workflow-review-gate` 更新 Spec/Plan。
- 验收后交接 `workflow-final-review`。
- 里程碑提交授权：`none`；不提交、不推送。

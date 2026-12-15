# 集成实施计划：项目文档能力

> 本 Plan 基于 Spec v0.2 及用户逐份确认的最小模板要求更新。用户于 2026-12-15 指示“开始执行”，据此通过本版 H-03 并放行 Task 执行；既有行为修改仍遵守 C-01/C-02 的单项等待门禁。

## 1. 元数据与状态

| 字段 | 内容 |
|---|---|
| request_id | `SPEC-20261214-project-documentation-capability` |
| 生成时间 | `2026-12-15T16:41:10+08:00` |
| 计划版本 | `v0.2` |
| 计划状态 | `complete` |
| 项目路径 | `C:\Users\shuaitan2\Desktop\mcu-workbench-host_ai\codex\plugin-split\artifacts\public-repositories\staging\them-project-management` |
| 正式 Plan 路径 | `.ai/spec-workflow-docs/PLAN-20261214-project-documentation-capability.md` |
| 分支/提交 | `develop` / `d31cff8a8878df62764bec60ea94f70624cda76a` |
| 输入 Spec | `C:\Users\shuaitan2\Desktop\mcu-workbench-host_ai\codex\plugin-split\artifacts\public-repositories\staging\them-project-management\.ai\spec-workflow-docs\SPEC-20261214-project-documentation-capability.md`，v0.2；用户逐份确认五份最小模板并要求同步 Plan/Task |
| 输入 Review-Package | 既有会话审查状态；用户于 2026-12-15 指示“开始执行”，作为本版 H-03 通过依据 |
| Spec 力度 | `full` |
| 风险叠加门禁 | `versioned` |
| 用户初始方案 | 七类正式项目文档由明确的 Skills owner 负责正文；按项目类型/阶段判断适用性；新项目按所选模板，接手项目保留原文档结构/风格；测试文档交由验证插件；可复用符合职责的 `.ai/` 内容，避免重复 |
| 优化后方案 | Governance 维护文档模型、适用性、元数据与路径映射；Workflow 负责新旧项目路由；PRD 与 SRS 分开独立追踪；软件/固件与硬件设计分别成文；项目计划、SRS、合并后的用户手册由拟新增 PM Skills 负责并分别携带最小模板；them-verification 新增 `embedded-test-documentation` 及系统级测试计划/报告模板，PM 插件只做路由和索引；既有 PRD/设计/单元测试/交付报告模板不重做；正式变更审批沿用项目既有流程/模板/责任人，不新增 Skill |
| 备选方案 | `none`；现有证据未显示需要用不同架构路线解决的实质工程取舍 |
| 方案确认人 | 用户（Spec v0.2 内容由用户逐份确认；2026-12-15 指示开始执行，视为通过本版 H-03） |
| 用户审查状态 | `approved` |
| 方案审查结论 | `H-03 passed; execution authorized` |
| 时限目标 | 大改动：40 分钟墙钟目标；此目标不跳过跨插件边界确认及审查门禁 |
| 计时开始 | `2026-12-14T19:51:53+08:00`（Spec 最后修改时间，作为本轮工作起点） |
| 最迟交付 | `2026-12-14T20:31:53+08:00` |

## 2. 一句话说明

- 要解决的问题：插件已有文档治理与多个领域 Skill，但七类正式项目文档尚无一致的适用性、正文 owner、去重和新旧项目归档规则。
- 计划做什么：扩展 Governance/Workflow 契约，新增三个 PM 正文 owner 及其项目计划/SRS/用户手册模板资产；在验证插件新增系统级测试文档 Skill 和测试计划/报告模板；复用现有 PRD、软硬件设计、单元测试和交付报告模板，不重做。
- 明确不做什么：不统一重排既有项目文档；不把 `.ai/` 协作文档强制升级为正式文档；不由项目管理插件复制测试插件的测试正文能力；不另建运维手册或手册专用文件夹。
- 预期结果：七类文档均可判断适用性、定位唯一正文 owner 和权威路径；五份新增模板符合 Spec v0.2 的最小章节；新项目按模板映射，老项目按现有文档结构和风格原位补缺；缺证据时生成明确标注的草稿。

## 3. 输入依据与工程事实

| ID | 事实或约束 | 证据（文件/配置/命令） | 可信等级 | 对计划的影响 |
|---|---|---|---|---|
| E-01 | Governance 已负责文档分类、格式、索引、路径审计；区分新项目模板映射与旧项目保留结构。 | `skills/embedded-project-governance/SKILL.md:12-41` | `confirmed` | 在现有 Governance 上扩展，避免建立第二套治理入口。 |
| E-02 | 文档模型已有需求、设计、验证、构建/调试、决策、变更/交接等类型；索引默认映射到产品管理目录或工程 `00_Docs/`，两处都无时要求先确认位置。 | `skills/embedded-project-governance/references/document-model.md:5-54` | `confirmed` | 保留既有路径机制，补充七类正式输出的最小内容、适用性与 README/AGENTS 并列规则。 |
| E-03 | Workflow 区分新项目开发和旧项目接手，并将正式文档规则交 Governance。 | `skills/embedded-project-workflow/SKILL.md:9-32`；`skills/embedded-project-workflow/references/project-modes.md:1-34` | `confirmed` | Workflow 只负责模式/阶段/责任路由，不代写正文。 |
| E-04 | `mrd-to-prd` 已拥有 PRD 正文，并优先使用 Governance 映射目录；需求目录未映射时才回退到 `docs/prd/`。 | `skills/mrd-to-prd/SKILL.md:8-34` | `confirmed` | 复用现有 PRD owner；只需对齐文档类型、路径和治理链接。 |
| E-05 | `embedded-architecture-planner` 拥有固件架构设计输出；`embedded-change-report` 负责基于 diff/验证证据的变更/发布报告；`embedded-team-sync` 维护 `.ai/TASK_LOG.md`，不拥有正式索引。 | 对应三个 Skills 的 `SKILL.md`；`skills/embedded-team-sync/SKILL.md:14-42`；`skills/embedded-change-report/SKILL.md:8-30` | `confirmed` | 复用现有 owner，区分持续任务日志、正式变更审批和交付报告。 |
| E-06 | 验证插件 `embedded-unit-test-generator` 支持单元测试计划/用例矩阵；`embedded-production-test-tool` 是通用桌面工具脚手架，不产出测试文档。用户已确认在 them-verification 新增 `embedded-test-documentation`，负责系统/集成/产品验收层的计划、用例、执行记录和报告。 | 当前能力：`..\them-verification\skills\embedded-unit-test-generator\SKILL.md`、`..\them-verification\skills\embedded-production-test-tool\SKILL.md`；插件 v1.0.0，基线 commit `2f82e84a79229396348a6975e902b687d8cf48c1`；新增能力依据本会话用户确认 | `confirmed` / `user-confirmed` | P-08 改为跨插件新增测试文档 owner；只允许实施获批的该能力及必要注册项，具体文件在 Task Breakdown 时核验。 |
| E-07 | PM 插件当前 README 声明 13 个 Skills；`skill-map.json` 有 canonical Skill 列表。插件版本 `1.0.0`，当前基线 commit 如上。 | `README.md:1-4, 56-73`；`skill-map.json`；`plugin.json` | `confirmed` | 新增 Skill 后同步发现入口、技能注册/投影；README 的数量必须随注册结果更新。 |
| E-08 | 用户批准七类覆盖与按阶段适用性；确认 PRD/SRS 分开独立追踪，用户/运维手册是阶段性必需交付物，软件/固件与硬件设计分别作为正式设计文档；测试文档属于验证插件；老项目按原结构归档。 | Spec 工作稿及本会话用户确认 | `user-confirmed` | 作为范围和验收边界；不得把老项目改造为模板初始化。 |
| E-09 | 工作区有既有未提交改动 `00_Docs/04_需求文档/task.md`；Spec 与 Plan 为新增文件。 | `git status --short` | `confirmed` | 实现范围不触碰该文件；提交切片不包含用户已有改动。 |

## 4. 用户方案与备选取舍

不提供 A/B。现有证据支持单一路线：集中定义治理契约、由既有领域 Skill 继续负责正文、补充三个 PM 和一个验证插件正文 owner；新旧项目在归档位置上分流。拆成多套独立治理 Skill 会增加重复规则和路径冲突，没有证据表明其收益足以抵消维护成本。

### 用户选择

```text
selected_option: optimized-user-plan
decision_owner: user
decision_rationale: Spec 已由用户明确通过；本计划保持其七类文档、测试归属和新旧项目区别。
rejected_option: none
new_constraints: 老项目如果项目根适合并列存放，可与项目级 README/AGENTS 同目录；README 仅承担读者导航，AGENTS 仍只承载协作规则。
```

## 5. 选定方案概览

- 选定方案：优化后的单一路线（`optimized-user-plan`）。
- 选定原因：现有 Governance 已是唯一正式文档治理入口；需求/设计/变更/团队日志已有明确 owner；由 Workflow 编排、Governance 登记、领域 Skills 写正文可减少并行真源。
- 与 `spec.md` 的一致性：覆盖七类文档及其正文生成/更新要求；测试归验证插件；`.ai/` 只按内容等价性复用；新项目按模板，既有项目延续路径和风格。
- 施工边界：PM 插件的 Governance、Workflow、相关现有领域 Skills、三个新 Skill、注册/发现入口；them-verification 插件可新增用户已批准的 `embedded-test-documentation` 及必要注册项，不延伸到其他测试工具或代码。
- 非目标：修改用户项目文档、重写 README/AGENTS 实例、迁移旧项目文件、建立无条件必需的变更审批流程、生成测试数据或声称实际项目已通过验证。
- 主要风险：跨插件 Skill 的文件注册/发现路径需在 Task Breakdown 前按 them-verification 当前仓库规范核验；用户已确认其正文 owner 和新增能力范围。

## 6. 分层、调用链与接口边界

本任务是文档治理能力，不涉及固件运行时架构；以下调用链表示文档请求路由，不是产品代码层级。

```text
embedded-project-workflow
  → embedded-project-governance（分类/适用性/位置/索引）
  → 对应正文 owner Skill
  → 正文存入经确认的权威位置
  → Governance 登记索引/来源/关联
```

- 需求：`market-mrd-analyst`（市场阶段 MRD）→ `mrd-to-prd`（PRD/需求基线）。
- 设计：`embedded-architecture-planner` 独立负责正式软件/固件设计文档；硬件设计由 them-hardware 对应 Skill 独立负责。两类文档分别追踪需求并由 Governance 建立链接，不新增统一系统设计正文。
- 测试：them-verification 插件拥有正文和证据；PM 插件只判断适用性、传入项目路径/要求/需求关联并登记输出。单元测试由现有 Skill 覆盖；系统/集成/产品验收级文档由已获用户确认新增的 `embedded-test-documentation` 负责。
- 变更：`.ai/TASK_LOG.md` 由 Team Sync 追加日常工作记录；正式变更申请/影响评估/审批仅在项目流程、客户合同或合规要求时启用，沿用项目既有流程、模板和责任人，不新增 Skill；版本/交付报告由 `embedded-change-report` 负责。
- 项目计划、SRS、合并后的用户手册分别由拟新增专职 Skill 负责；用户手册含运维内容，在用户交付/运维移交阶段完成，Workflow 调度，Governance 提供输出位置。
- 接口数据：项目模式、阶段、项目根/工程根、文档类型、适用性理由、源证据、需求/版本关联、目标权威路径、受众、文档状态及待确认项；各正文 owner 只写自身文档，不互相覆盖。
- 旧项目如果已有项目级 README/AGENTS 且根目录适合存放文档，正式文档可以与二者并列；README 只增加导航链接（按项目侧门禁确认），AGENTS 不放文档正文。

## 7. 文件施工顺序

| ID | 阶段 | 动作 | 文件或目录 | 所属层 | 施工内容与理由 | 责任 Skill | 前置条件 | 生成/覆盖边界 | 状态 |
|---|---|---|---|---|---|---|---|---|---|
| P-01 | 1 治理模型 | 修改 | `skills/embedded-project-governance/references/document-model.md` | 文档模型 | 把七类必需文档、额外条件项、阶段时机、五份新模板的章节基线、现有模板保持规则、状态/来源/owner/关联字段和索引规则落成一个权威模型。 | `embedded-project-governance` | H-03 已通过；逐项复核 Spec v0.2 | 不编辑项目实例文档；不得把五份模板扩成全面行业标准 | `pass` |
| P-02 | 1 治理入口 | 修改 | `skills/embedded-project-governance/SKILL.md`、必要的治理 reference | 治理路由 | 明确先检查现存文档、`.ai/` 等价复用判定、权威源冲突、项目路径确认和写入前确认。 | `embedded-project-governance` | P-01 | 保持旧项目原树；不自动搬迁、套模板或覆盖冲突 | `pass` |
| P-03 | 2 项目模式路由 | 修改 | `skills/embedded-project-workflow/SKILL.md`、`skills/embedded-project-workflow/references/project-modes.md` | 流程编排 | 区分新项目模板初始化与既有项目文档审计；按阶段触发文档 owner，并交回 Governance 登记。 | `embedded-project-workflow` | P-01/P-02 | Workflow 不生成项目文档正文 | `pass` |
| P-04 | 3 项目计划 | 新增 | `skills/embedded-project-plan/SKILL.md`、`skills/embedded-project-plan/assets/project-plan-template.md` 及必要注册元数据 | 正文 owner + MVP 模板 | 输出 Spec v0.2 确认的七段项目计划；链接已有 `.ai/PROJECT_STATUS.md`，不存在则不创建；与状态文件分工避免重复。 | 新增 `embedded-project-plan` | P-01/P-02；H-03 已通过；查验 Skill 注册/资产规范 | 只写计划正文和配套模板；路径由治理映射给出；缺证据标 TBD | `pass` |
| P-05 | 3 PRD 正文 owner | 修改（仅必要时） | `skills/mrd-to-prd/SKILL.md` | 需求正文 owner | 保留 PRD 为产品需求基线；需求 ID/版本独立于 SRS，PRD 条目供 SRS 追溯。 | `mrd-to-prd` | P-01/P-02 | 不让 PRD 与 SRS 合并成一个真源；不改变现有 MRD/PRD 门禁 | `pass` |
| P-05A | 3 SRS 正文 owner | 新增 | `skills/embedded-software-requirements/SKILL.md`、`skills/embedded-software-requirements/assets/srs-template.md` 及必要注册元数据 | 需求正文 owner + MVP 模板 | 用 Spec v0.2 的六段模板编写软件功能/非功能需求、接口约束和可验证验收条件；SRS ID/版本独立，追踪 PRD 并链接设计/验证条目。 | 新增 `embedded-software-requirements` | P-01/P-02；H-03 已通过 | 不代写应用逻辑或架构；证据不足标为待确认 | `pass` |
| P-05B | 3 设计 owner 对齐 | 修改（仅必要时） | `skills/embedded-architecture-planner/SKILL.md` | 设计正文 owner | 软件/固件设计作为独立正式文档并引用 SRS ID；硬件设计由硬件 Skill 独立输出，Governance 只映射关联；不生成统一系统设计正文。 | `embedded-architecture-planner` | P-01/P-02/P-05A | 不将设计决策写回需求真源；只有现有路径/关联契约缺失时才改 Skill | `pass` |
| P-06 | 3 用户手册 | 新增 | `skills/embedded-user-manual/SKILL.md`、`skills/embedded-user-manual/assets/user-manual-template.md` 及必要注册元数据 | 正文 owner + MVP 模板 | 一份手册依 Spec v0.2 七段模板覆盖用户操作、部署/配置/维护/恢复等内容；用户交付/运维移交前完成，工程 Runbook 用链接引用。 | 新增 `embedded-user-manual` | P-01/P-02；H-03 已通过 | 不创建独立运维手册或专用目录；不要求开发初期生成空文档 | `pass` |
| P-07 | 3 手册边界 | 合并至 P-06 | 无独立 Skill 或文件 | 文档模型 | 删除独立运维手册类型和 `embedded-operations-manual` owner；其必要内容并入用户手册，工程 Runbook 仍单独维护并链接。 | `embedded-user-manual` | 用户已确认合并 | 不创建 `OPERATIONS_MANUAL.md` 或运维手册专属目录 | `merged into P-06` |
| P-08 | 3 测试文档能力 | 新增/修改 | `..\them-verification\skills\embedded-test-documentation\SKILL.md`、`assets/system-test-plan-template.md`、`assets/system-test-report-template.md` 及必要注册元数据；PM 插件测试路由 | 跨插件领域 owner + 两份 MVP 模板 | 新增系统/集成/产品验收层测试文档 Skill，按 Spec v0.2 分别提供测试计划和测试报告模板；单元测试仍由 `embedded-unit-test-generator` 及其既有模板负责。 | them-verification `embedded-test-documentation`（新增）；PM `embedded-project-workflow` 路由 | P-01；H-03 已通过 | 精确注册文件由 Task Breakdown 核验；不修改单元测试模板/owner | `pass` |
| P-09 | 3 变更/交付 | 检查（no-op） | `skills/embedded-change-report/SKILL.md`、`skills/embedded-team-sync/SKILL.md` | 正文 owner / 状态记录 | 已有职责清楚区分 `.ai/TASK_LOG.md`、正式变更申请审批（条件项）和版本交付报告；不需重复日志或改动。 | `embedded-change-report`、`embedded-team-sync` | P-01/P-02 | 不擅自创建正式变更审批体系；TASK_LOG 保持 append-only | `pass (no-op)` |
| P-10 | 4 发现与注册 | 修改 | PM `skill-map.json`/README；验证插件 `skill-map.json`/README | 插件入口 | 注册三个新 PM Skills 和验证插件一个新 Skill，更新插件总数/能力说明；manifest 已扫描 `./skills/`，无须改动。 | `embedded-project-governance`；验证插件对应 owner | P-04/P-05A/P-06/P-08；H-03 已通过 | 不改插件运行时行为；README 只更新插件自身说明 | `pass` |
| P-11 | 5 静态验收 | 检查 | 上述范围及 Spec A-01–A-10 | 验收 | 核对七类覆盖、owner、适用性、五份模板结构、现有模板不变、路径、README/AGENTS、`.ai/` 去重、旧项目兼容和注册入口完整。 | `workflow-final-review`（最终）；阶段内 `embedded-lead` | P-01–P-10；H-03 已通过 | 只做静态文档/清单审查；本 Plan 生成阶段未运行测试 | `pass` |

### 施工依赖顺序

```text
P-01 → P-02 → P-03
              ├→ P-04 ─┐
              ├→ P-05 → P-05A → P-05B ─┐
              │                         ├→ P-10 → P-11
              ├→ P-06 ┤
              ├→ P-07 ┤
              ├→ P-08 ┤
              └→ P-09 ┘
```

P-08 的跨插件 Skill 尚未实现和静态核验前，不得将测试文档能力标为已实现或验收通过；其责任归属和新增范围已获用户确认。

## 8. 阶段计划与交接

| 阶段 | 目标 | 输入 | 输出 | 完成条件 | 交接对象 |
|---|---|---|---|---|---|
| 1 治理契约 | 形成唯一文档模型及新旧项目审计规则 | Spec v0.2、当前治理 Skill/reference | 更新的模型和 Governance/Workflow 路由 | 七类边界、阶段、五份新增模板最小结构、现有模板保持、路径和 `.ai/` 复用规则一致 | 各正文 owners |
| 2 正文 owners 与模板 | 建立缺失的正文 owner 和五份最小模板 | 治理契约 | 三个新 PM Skill/模板和一个验证插件 Skill/两份测试模板；必要的既有 owner 最小更新 | 每类 owner 唯一；模板字段按 Spec v0.2；合并用户手册在交付阶段完成 | 插件发现/注册 |
| 3 测试文档 owner | 在验证插件建立系统级测试文档能力并接通 PM 路由 | 验证插件 v1.0.0 当前 Skill、Spec v0.2 | `embedded-test-documentation` Skill、测试计划/报告模板与 PM 路由契约 | 覆盖系统/集成/产品验收计划、用例、执行记录和报告；单元测试现有模板不变 | Governance/最终审查 |
| 4 注册与验收 | 确保新增 Skills 可被发现并逐条审查 | 全部更新、skill-map/manifest | 插件注册与静态验收结果 | A-01–A-10 全部有证据；五份新模板符合 Spec；既有模板保持不变；无未关闭阻塞 | `workflow-task-breakdown` |

## 8A. 下游执行 Agent 与 Skill 基线

| 阶段/ID | 主 Agent | 协作 Agent | 主实现 Skill | 辅助 Skill | 分配理由与证据 | 状态 |
|---|---|---|---|---|---|---|
| P-01 | `embedded-lead` | `none` | `embedded-project-governance` | `workflow-integration-plan` | T-001 完成：七类正式文档模型与 owner/阶段/映射已写入唯一 reference | `pass` |
| P-02 | `embedded-lead` | `none` | `embedded-project-governance` | `workflow-integration-plan` | T-002 已完成，范围为 Governance SKILL.md 的审计、复用、路径和适用性路由规则 | `pass` |
| P-03 | `embedded-lead` | `none` | `embedded-project-workflow` | `embedded-project-governance` | 用户于 2026-12-15 授权完成 Task；T-003 明确缺文档不能推断新项目，并分开映射项目根/工程根 | `pass` |
| P-04 | `embedded-lead` | `none` | `embedded-project-plan`（新增） | `embedded-project-governance`、`embedded-project-workflow` | T-004 已新增 Skill、七段模板和仓内惯例的 agent metadata；路径/状态去重边界符合 Spec | `pass` |
| P-05 | `embedded-lead` | `none` | `mrd-to-prd` | `embedded-project-governance` | T-005A 已明确稳定 PRD 条目 ID 与 SRS 回链语义；不改 PRD 模板和审批门禁 | `pass` |
| P-05A | `embedded-lead` | `none` | `embedded-software-requirements`（新增） | `mrd-to-prd`、`embedded-project-governance` | T-005B 已创建 SRS owner 与模板；PRD ID/version 契约已在 T-005A 对齐 | `pass` |
| P-05B | `embedded-lead` | `none` | `embedded-architecture-planner` | `embedded-project-governance` | T-006 补充正式软件/固件设计引用 SRS 与硬件 owner 分离；既有输出模板不重做 | `pass` |
| P-06/P-07 | `embedded-lead` | `none` | `embedded-user-manual`（新增） | `embedded-project-governance`、`embedded-project-workflow` | T-007 已新增一份七段用户手册，合并运维内容且只链接工程 Runbook | `pass` |
| P-08 | `embedded-lead` | `none` | `embedded-test-documentation`（them-verification 新增） | `embedded-unit-test-generator`、PM `embedded-project-governance` | T-008 已创建系统级测试 Skill/模板并完成 PM 路由；T-010 已注册并更新 README；单元测试模板未改 | `pass` |
| P-09 | `embedded-lead` | `none` | `embedded-change-report` | `embedded-team-sync`、`embedded-project-governance` | TASK_LOG 与 Change Report 已满足要求，无须修改 | `pass (no-op)` |
| P-10/P-11 | `embedded-lead` | `none` | `workflow-task-execution`；`workflow-final-review` | 两插件 Skill Map/README 静态映射检查 | PM Skill Map 16 项；Verification Skill Map 6 项；A-01–A-10 静态审查通过 | `pass` |

来源核验：PM 插件 `1.0.0`，基线 `d31cff8a8878df62764bec60ea94f70624cda76a`；Workflow 插件 `1.0.0`，checkout `12abe01c0c1eb4c3654c47d9c1fd96f935430900`；Verification 插件 `1.0.0`，checkout `2f82e84a79229396348a6975e902b687d8cf48c1`。检查时间：`2026-12-14T19:54+08:00`。引用的 Skills 文件均已从对应 checkout 读取；验证插件项目级测试报告能力未通过当前 Skill 文件证明，故不虚报可用。

## 8B. 本地里程碑提交点

当前为计划审查阶段，尚未授权实现提交。Plan 通过后，按批准的精确文件范围形成以下候选本地提交切片；Task Breakdown 需进一步列出实际文件并排除预存改动。所有提交只限本地，不授权 push/merge/rebase/tag。

| commit_id | 关联阶段/Task | 目标与实现功能 | 允许文件范围 | 触发条件 | 是否可能影响既有行为/接口 | 用户等待门禁 | 本地提交预授权 |
|---|---|---|---|---|---|---|---|
| C-01 | P-01–P-03 | 七类治理模型和工作流路由 | 对应 Governance/Workflow Skills 与 references | 静态审阅通过 | 是，改变文档生成/归档决策 | 修改既有路由行为前等待用户确认 | Plan 通过后的本地 commit |
| C-02 | P-04–P-07/P-09 | 新正文 owners、三份 PM MVP 模板和现有 owner 交接契约 | 新增 3 个 PM Skills 与各自模板 assets；经 Task 确认的需求/设计/变更 Skill 最小更新 | owner/模板/路径契约静态审阅通过 | 否，新增入口；如涉及现有输出行为则先等待 | 涉及旧项目输出行为时等待 | Plan 通过后的本地 commit |
| C-03 | P-08/P-10/P-11 | 两份系统级测试模板、测试路由、插件注册与最终静态验收 | PM 注册/路由文件；them-verification 的 `embedded-test-documentation` Skill、测试计划/报告模板及必要注册文件 | H-03 已通过，Task 明确列出准确文件，注册/链接检查通过 | 新增跨插件能力入口 | 用户已批准新增测试文档能力；仍受 Task 精确文件边界约束 | 仅限该批准能力的文件；不包含当前预存 `task.md` 修改 |

## 9. 资源、并发与生命周期约束

- 不涉及嵌入式运行时任务、ISR、DMA、堆栈、内存或硬件生命周期；这些项为不适用。
- 所有写入限于 Spec/Plan 指定的 PM 插件文件，以及用户后续明确授权的验证插件文件。
- 新文档输出规则要求先判定项目模式、读项目证据、确定权威路径，再由唯一 owner 生成；Governance 记录索引，不复制正文。
- 旧项目补缺必须继承同类文档的路径、命名、语言、格式、元数据和风格。根目录已有适合并列管理的项目级 README/AGENTS 时，不额外创建文档目录；README 可做导航，AGENTS 不承载项目文档正文。
- `.ai/` 文件只按范围、受众、状态、来源和生命周期做等价复用；不自动重写/复制或提升为全项目基线。
- 正式变更审批材料为条件项；`.ai/TASK_LOG.md` 保持 append-only；发布报告保留 Change Report owner。

## 10. 代码生成约束

本任务生成文档与 Skill，不生成产品代码。

| ID | 约束类别 | 必须遵守 | 禁止事项 | 证据 | 状态 |
|---|---|---|---|---|---|
| G-01 | SRP | 一个文档类别只有一个正文 owner；Governance 只管分类/路径/索引 | 由 Governance 代写所有文档正文 | Spec C-08；现有 Governance SKILL.md | `ready` |
| G-02 | OCP | 七类和条件类型通过受控模型/映射扩展 | 新增类型时复制一套互相矛盾的治理规则 | Spec C-01/C-02 | `ready` |
| G-03 | LSP | 各正文 owner 遵循共同元数据、证据和路径输出契约 | Skill 以不同状态/来源语义写入相同文档类别 | 当前 `document-model.md` 元数据契约 | `ready` |
| G-04 | ISP | Workflow 只消费路由必需字段；各领域 Skill 只接收自身正文所需上下文 | 构建一个承载七类全部内容的巨型 Skill 或要求测试 Skill承担项目计划正文 | Spec C-08；现有 owner 分工 | `ready` |
| G-05 | DIP | Workflow 面向文档 owner 映射/公开交接，不硬编码所有路径；具体路径由 Governance 按项目映射解析 | 让 owner Skills 各自维护相互冲突的路径真源 | Spec C-05/C-06 | `ready` |

无法满足以上任一原则时，停止实现并回到 Plan/Spec 审查，不通过堆叠特例绕过边界。

## 11. 验收与验证计划

| ID | 证据等级 | 验收项 | 命令/条件 | 预期结果 | 责任 Skill | 产物 | 状态 |
|---|---|---|---|---|---|---|---|
| V-01 | 静态 | 七类文档各有最低内容、阶段时机和唯一正文 owner | 对照 Spec C-01–C-04、A-01/A-02 | 7/7 可追溯；测试 owner 定为验证插件新增 Skill | `embedded-project-governance` | 文档模型和责任矩阵 | `pass` |
| V-02 | 静态 | 新项目与接手项目分流正确 | 检查 Workflow 和 Governance 路由章节 | 无文档/未发现目录不会被自动判成新项目；老项目不会套用模板 | `embedded-project-workflow` | 路由契约 | `pass` |
| V-03 | 静态 | 路径和既有风格规则符合用户确认 | 检查项目模板映射、README/AGENTS 并列、目录新建确认规则 | 新项目遵循模板；老项目尽量原位；不为用户/运维手册建专属目录 | `embedded-project-governance` | 文档地址规则 | `pass` |
| V-04 | 静态 | `.ai/` 复用不产生双重真源 | 依据 Spec C-07 检查复用判据和链接要求 | 只有内容/范围/受众/状态/生命周期相符才复用；不复制正文 | `embedded-project-governance` | 去重契约 | `pass` |
| V-05 | 静态 | 测试计划/用例/记录/报告由验证插件负责 | 检查新建 `embedded-test-documentation` 的正文范围、单元测试交接和 PM 路由 | 每个适用测试产物有唯一 owner；未执行结果不能被写成通过 | them-verification owner + `embedded-project-workflow` | 测试交接契约 | `pass` |
| V-06 | 静态 | 新增 Skills 可发现，链接与 manifest 一致 | 核对两插件 Skill Map、README、manifest skills root 与 Skill frontmatter；按现有结构静态解析 map | PM 新增 3 项、验证插件新增 1 项；无悬空路径/重复 ID；README 数量准确 | `embedded-lead` | 两个插件入口/静态检查记录 | `pass` |
| V-07 | 静态 | 不适用类别、资料不足草稿、冲突路径都可审计 | 对照 Spec A-03/A-04/A-08/A-09 | 明确理由和待确认字段；不预建空文档、不迁移冲突内容 | `embedded-project-governance` | 静态审阅记录 | `pass` |
| V-08 | 静态 | 既有未提交变更得到保留 | `git status --short` 和差异审查，排除 `00_Docs/04_需求文档/task.md` | 原有改动未覆盖、未混入提交 | `embedded-lead` | 最终 diff | `pass` |

本 Plan 生成/更新时没有运行测试。最终门禁按 Spec A-01–A-10 对整个插件产物进行静态 Verify；只有用户要求或任务批准明确包含时才运行测试命令。测试类正文能力的阻塞不能用 PM 文档路由的静态通过替代。

## 12. 方案审查记录

| 审查项 | 责任 Agent | 结论 | 证据 | 修订或后续动作 |
|---|---|---|---|---|
| 分层和接口 | `embedded-lead` | `通过（用户 2026-12-15 指示开始执行）` | 第 6 节定义 Governance/Workflow/owner 边界；用户明确放行 Plan v0.2 执行 | 按 Plan/Task 范围实施；既有行为变更继续遵守单项门禁 |
| 文件和数据流 | `embedded-lead` | `通过（用户 2026-12-15 指示开始执行）` | 第 7 节列出跨插件候选文件范围；用户明确放行 Plan v0.2 执行 | Task 精确文件边界内实施并保留预存差异 |
| 验收和回归 | `embedded-lead` | `通过（用户 2026-12-15 指示开始执行）` | 用户已确认由 them-verification 新增 `embedded-test-documentation`；Task 列明其模板与路由范围 | 按 Spec A-01–A-10 进行最终静态验收；未获请求时不运行测试 |
| 硬件边界 | `embedded-lead` | `不适用` | 本任务只定义文档 Skill 与路由 | 无 |
| 工具链和产物 | `embedded-lead` | `可采用` | PM 插件现有 manifests、Skill Map 和链接验证脚本 | Task Breakdown 时核实具体注册文件和验证命令 |

### 审查结论

- 可采用项：治理入口复用；新旧项目路径分流；用户已确认五份新模板的最小章节和现有模板保持原样；项目计划/SRS/手册正文 owner 与测试文档验证插件 owner 已确认。
- 已完成修订：把 Spec H-02 状态更新为用户已通过；在 Plan 中记录真实验证插件能力范围及五份模板；用户于 2026-12-15 指示开始执行，Plan H-03 通过。
- 未关闭阻塞：无待确认的文档 owner 或变更记录规则；个别改变既有路由/输出行为的修改仍按 C-01/C-02 等待门禁处理。
- 是否改变 Spec：`是，基于用户逐项确认的五份 MVP 模板更新到 Spec v0.2；既有模板保持原样。`
- 最终结论：`Plan v0.2 已同步五份模板资产与验收边界，H-03 已通过，执行已放行`。

## 13. 回滚与失败处理

- 文档/Skill 回滚：按文件级差异撤销本次新增和修改；不覆盖用户既有变更。新 Skill 未被发布前可单独删除其目录并还原注册映射。
- 中途失败后的保留状态：保留已审查的文档契约与已新增草稿；不把未完成 Skill 注册为正式可用能力，不发布未解决 owner 的七类覆盖声明。
- 验收失败后的定位顺序：先检查 Spec 和 owner 映射 → Governance 路由 → 具体 Skill 输出契约 → skill-map/manifest/链接投影。
- 不可恢复情况：验证插件无法按已确认范围提供系统级测试文档 owner 时，停止 Task Breakdown，返回 `workflow-review-gate` 更新验收/责任范围。

## 14. 下游交接

- 正式需求/约束输入：本项目 `.ai/spec-workflow-docs/SPEC-20261214-project-documentation-capability.md` v0.2（按用户逐项确认的模板要求更新）。
- 正式实施计划：本文件 v0.2；H-03 已通过，用户已授权执行至 Task 完成，T-001–T-011 完成。
- 阶段级 Agent/Skill 基线：第 8A 节。
- 每项任务的主 Agent、协作 Agent、主实现 Skill 和辅助 Skill：Plan 通过后，由 `workflow-task-breakdown` 回填 `TASK-20261214-project-documentation-capability.md`。
- 目标文件范围：第 7 节；不得触碰用户预存 `00_Docs/04_需求文档/task.md` 改动。
- 执行前必须确认：已完成；用户于 2026-12-15 指示开始执行。既有行为修改仍须满足对应单项等待门禁。
- 禁止扩大：不自动更改测试插件、不把条件文档变成全部项目硬性文档、不重建老项目目录。
- 实现完成后交接：`workflow-final-review`，按 Spec A-01–A-10 最终 Verify。
- 未验证项：自动化测试和测试套件未运行（符合本 Plan 范围）；Skills/注册入口已静态核验。
- 回传规则：新事实影响七类 owner、正文能力、项目路径或 Spec 验收时，回 `workflow-review-gate`；只影响实现细节时更新 Plan 并说明理由。

## 15. 当前状态与下一步

- 当前状态：`complete`（T-001–T-011 完成；T-009 no-op）。
- 当前动作：无；等待用户后续指示。
- 阻塞项：无。自动化测试未运行，符合任务范围；本次验收为静态文档/注册审查。

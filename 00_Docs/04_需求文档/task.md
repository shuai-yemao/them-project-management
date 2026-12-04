# THEM Project Management 插件优化实施任务清单

> 本文件根据已确认的 `spec.md` 和用户批准的 `plan.md` 拆分。它只定义可执行任务，不扩大需求或改变实施路线。

## 1. 元数据

| 字段 | 内容 |
|---|---|
| request_id | REQ-PM-OPT-001 |
| 任务清单版本 | v0.3 |
| 状态 | Final Verify 通过；workflow-final-review 通过 |
| 项目路径与提交 | `C:\Users\shuaitan2\Desktop\mcu-workbench-host_ai\codex\plugin-split\artifacts\public-repositories\staging\them-project-management` @ `develop / 138ab91610a881dba093f846923bc629f6774991` |
| 输入 spec.md | `C:\Users\shuaitan2\Desktop\mcu-workbench-host_ai\codex\plugin-split\artifacts\public-repositories\staging\them-project-management\00_Docs\04_需求文档\spec.md` |
| 输入 plan.md | `C:\Users\shuaitan2\Desktop\mcu-workbench-host_ai\codex\plugin-split\artifacts\public-repositories\staging\them-project-management\00_Docs\04_需求文档\plan.md` |
| Spec 力度 | full |
| 风险叠加门禁 | versioned |
| 生成时间 | 2026-12-03T18:52:27+08:00 |
| 阶段级 Agent/Skill 基线 | `plan.md` 第 8A 节；本文件各任务记录具体分配 |
| 下游执行 Skill | `workflow-task-execution` |

可信等级：`confirmed`、`user-confirmed`、`inferred`、`unverified`。用户已决定把 T-006 防护范围收窄到可证明的名称代理 symlink/junction，并接受 `--apply` 单写者、无并发项目树路径修改的运行前提；实现仍须临时验证并对不确定路径 fail-closed。

## 2. 总体任务图

```text
T-001 Governance 文档治理
  → T-002 Workflow 新旧项目入口
    → T-003 产品仓库模板接入
    → T-004 固件框架接入
    → T-005 公共规范 Skills 对齐
      → T-006 清理工具安全实现
        → T-007 Doc Context 退役
          → T-008 manifests/catalog/宿主集成
            → T-009 README 与用户入口更新
              → T-010 隔离模板工程验收
                → 最终 Verify（不是 Task）
```

- 总体目标：在插件仓库内交付新旧项目两模式流程、正式文档治理和一致的插件注册；以逐项目显式工具清理旧数据并退役 Doc Context。
- 非目标：不修改两个模板仓库、them-workflow、根仓库、用户项目数据；不迁移 Doc Context 数据；不自动删除任何项目文件。
- 关键串行链：`T-001 → T-002 → T-003/T-004 → T-005 → T-006 → T-007 → T-008 → T-009 → T-010`。
- 可并行任务组：T-003 与 T-004 可在 T-002 完成后并行；它们修改不同 Skill 目录。执行器仍须逐任务隔离修改范围。
- 不可并行原因：T-006 的清理工具依赖 T-001 的治理契约；T-007 退役依赖替代 Skill 与清理工具；T-008/009 修改共享 manifests、catalog、README 和集成测试，按顺序串行。

## 3. 任务索引

| 顺序 | task_id | 任务名称 | 前置任务 | 并行组 | 主 Agent | 主实现 Skill | 辅助 Skill | 验证等级 | 状态 |
|---:|---|---|---|---|---|---|---|---|---|
| 1 | T-001 | 定义项目文档治理与 README 政策 | none | none | embedded-lead | skill-creator | embedded-team-sync、embedded-coding-standard | static | pass |
| 2 | T-002 | 建立新旧项目统一工作流入口 | T-001 | none | embedded-lead | skill-creator | workflow-requirements-router | static | pass |
| 3 | T-003 | 接入产品项目仓库模板 | T-002 | G-templates | embedded-lead | embedded-minimal-project-builder | none | static/host | pass |
| 4 | T-004 | 接入 embedded_framework 固件模板 | T-002 | G-templates | embedded-lead | embedded-project-scaffold | them-architecture:vendor-minimal-firmware（按项目适用） | static/host/build | pass |
| 5 | T-005 | 对齐公共规范 Skills 的权威边界 | T-001、T-002 | none | embedded-lead | 对应现有 Project Management Skills | embedded-project-governance、embedded-project-workflow | static | pass |
| 6 | T-006 | 实现旧 Doc Context 单项目清理工具 | T-001 | none | embedded-lead | embedded-project-governance（新增） | them-verification:tools-quality | host | pass |
| 7 | T-007 | 退役旧 Doc Context Skill/runtime/CLI | T-001、T-005、T-006 | none | embedded-lead | workflow-task-execution | embedded-project-governance、embedded-team-sync | host | pass |
| 8 | T-008 | 同步 manifests、catalog、projection 与集成测试 | T-002、T-003、T-004、T-005、T-007 | none | embedded-lead | workflow-task-execution | workflow-final-review | host | pass |
| 9 | T-009 | 将 README 更新为读者快速入口 | T-003、T-004、T-007、T-008 | none | embedded-lead | embedded-project-governance（新增） | embedded-change-report | static | pass |
| 10 | T-010 | 在隔离目录验收模板生成与最小工程输出 | T-003、T-004、T-008、T-009 | none | embedded-lead | embedded-project-scaffold | embedded-minimal-project-builder、them-verification:tools-verification | host/build | pass |

## 4. 任务详情

### T-001：定义项目文档治理与 README 政策

| 字段 | 内容 |
|---|---|
| order | 1 |
| parallel_group | none |
| source_plan_ids | P-01 |
| source_spec_ids | W-02、G-04、G-05、G-09、§7.2、§7.3、§8.6 |
| owner_agent | embedded-lead |
| support_agents | system-architect |
| owner_skill | skill-creator |
| supporting_skills | embedded-team-sync、embedded-coding-standard |
| allocation_evidence | `plan.md` §7 P-01、§8A P-01/P-02；Spec §7.1–7.3 明确治理 Skill 是正式项目文档规则唯一权威者。 |
| confidence | confirmed |
| status | pass |

#### 目标

建立可供新旧项目共同使用的正式文档分类/格式/索引规范，并明确 README 仅作为读者快速了解项目的入口。

#### 本次执行记录

```text
allocation_id: T-001-20261203T1855+0800
primary_agent: embedded-lead (current root executor)
support_agents: system-architect (review-only)
primary_implementation_skill: skill-creator
supporting_skills: embedded-team-sync, embedded-coding-standard
allocation_basis: Plan §8A P-01/P-02；Task T-001；skill-creator 负责新 Skill 编写；两辅助 Skills 提供各自权威产物边界。
scope_boundary: 仅新增 skills/embedded-project-governance/**；不写用户项目文件。
solid_status: pass (SRP/OCP/ISP/DIP code-level not_applicable; this task creates instructions only)
spec_version: REQ-PM-OPT-001 / confirmed 2026-12-03
```

测试先行：cwd=`C:\Users\shuaitan2\Desktop\mcu-workbench-host_ai\codex\plugin-split\artifacts\public-repositories\staging\them-project-management`；实现前运行 `Test-Path skills\embedded-project-governance\SKILL.md`，实际为 false/退出码 1，证明 Governance Skill 入口缺失。

#### T-001 执行结果（2026-12-03）

- 新增 `SKILL.md` 和 3 份 reference：文档模型、README 政策、旧数据清理契约。
- 官方 `quick_validate.py` 命令退出码 1：运行环境缺少 Python `yaml` 模块（`ModuleNotFoundError: No module named 'yaml'`）；未安装依赖。
- 使用仓库已有 `js-yaml` 按 quick validator 同等 frontmatter 字段/类型/name/description/placeholder 规则检查，通过；命令：`node -e '<frontmatter validation>'`，cwd 为插件仓库根。
- `node scripts/validate-links.js` 通过，报告 `114 Markdown files`。
- AI review：`system-architect`（`plugin_architecture`）只读复核，无阻断。
- 架构复核完成：无阻断；建议明确 cleanup CLI 在 T-006 前尚未实现。已增加“接口预告，脚本在 T-006 完成前不可执行”的说明，回归链接检查通过（见下方）。
- 执行后验证：`python C:\Users\shuaitan2\.codex\skills\.system\skill-creator\scripts\quick_validate.py skills\embedded-project-governance` 仍受本机缺少 `yaml` 模块影响；相同规则的 `js-yaml` frontmatter 检查通过。`node scripts/validate-links.js` 报告 114 Markdown files 通过。
- `solid_status: pass`；SRP=pass（入口与详细模型/README/清理契约分文件）；OCP/LSP/DIP=not_applicable（本任务无代码实现/接口替换）；ISP=pass（Skill 职责不接管其他 Skill 的权威产物）。证据：本 Skill “职责边界”和三个 references。

#### 范围

- 包含：文档类型、frontmatter、状态与来源规则、模板目录映射、索引、AI 文档引用边界、旧项目审计、README 政策和清理工具使用契约。
- 不包含：清理 CLI 实现、项目目录实际写入、Team Sync 或 Coding Standard 的权威文件实现。
- 文件范围：`skills/embedded-project-governance/**`。
- 所属层：插件规范层；不新增运行时状态库。

#### 前置条件与依赖

- 前置任务：无。
- 外部前提：Spec 和 Plan 均已放行；README 写入边界为用户确认事实。
- 依赖证据：`spec.md` §7、§8；`plan.md` P-01；现有 `embedded-team-sync/SKILL.md` 与 `embedded-coding-standard/SKILL.md`。

#### 执行步骤

1. 盘点 Spec 中文档类型、格式、frontmatter、存放位置与旧项目兼容规则。
2. 创建 Governance `SKILL.md` 和必要 references，避免复制 Team Sync、Coding Standard、Guardrails 的权威内容。
3. 明确 README 规范/审计归 Governance，但任何项目 README 修改都须先向用户提建议并获得确认，保留手写内容。
4. 为清理工具定义固定范围、输入/输出和安全边界，后续由 T-006 实现。

#### 输出物

- 文件：`skills/embedded-project-governance/SKILL.md` 及其文档治理 references。
- 中间产物：稳定的文档类型/格式、索引策略和 README 更新门禁。

#### 约束边界

- 接口和依赖：治理 Skill 可链接其他 Skill 的权威文件；不得自建团队任务状态或代码规范副本。
- 资源与生命周期：不触碰用户项目文件。
- 并发、ISR、DMA：不适用。
- 内存和生成边界：本任务仅生成插件内 Markdown；不得生成目标项目文档。

#### 验证

| 字段 | 内容 |
|---|---|
| 证据等级 | static |
| 命令或条件 | cwd=`C:\Users\shuaitan2\Desktop\mcu-workbench-host_ai\codex\plugin-split\artifacts\public-repositories\staging\them-project-management`；`node scripts/validate-links.js` |
| 预期结果 | Skill frontmatter 与引用链接有效；逐条覆盖 Spec §7.2/§7.3 和 README 不自动改写边界。 |
| 产物位置 | `skills/embedded-project-governance/`；命令日志在本机临时验证记录中。 |
| 当前状态 | pass |

#### 失败处理与回滚

- 失败现象：职责重叠、文档格式规则与 Spec 不符、链接校验失败。
- 定位顺序：对照 Spec G-01/G-04/G-05/G-09 → 检查 Governance references → 运行 link validator。
- 重试/降级：修订该 Skill 内部表述；若需改变 Spec 规则则停止并回传 Review Gate。
- 回滚：只回退 `skills/embedded-project-governance/**` 本任务改动。
- 回传条件：文档格式/位置策略无法从 Spec 得到唯一解释时暂停并上送，不自行新增文档类型。

### T-002：建立新旧项目统一工作流入口

| 字段 | 内容 |
|---|---|
| order | 2 |
| parallel_group | none |
| source_plan_ids | P-02 |
| source_spec_ids | W-01、G-01、G-02、§6.1、§6.2、§6.3 |
| owner_agent | embedded-lead |
| support_agents | system-architect |
| owner_skill | skill-creator |
| supporting_skills | workflow-requirements-router |
| allocation_evidence | `plan.md` §7 P-02、§8A P-01/P-02；Spec §6 明确由统一入口识别模式并交接专用 Skills。 |
| confidence | confirmed |
| status | pass |

#### 目标

新增一份入口 Skill，使项目可被清楚识别为新项目或旧项目，并按 Spec 阶段执行、设置门禁和交接。

#### 本次执行记录

```text
allocation_id: T-002-20261203T1905+0800
primary_agent: embedded-lead (current root executor)
support_agents: system-architect (review-only)
primary_implementation_skill: skill-creator
supporting_skills: workflow-requirements-router
allocation_basis: Plan §8A P-01/P-02；Task T-002；skill-creator 用于 authoring 本仓新 Skill；Router 用于校核全局需求流程边界。
scope_boundary: 仅新增 skills/embedded-project-workflow/**；不改全局 workflow skills、项目文件或其他现有 Skill。
solid_status: pass (SRP/ISP pass; OCP/LSP/DIP not_applicable because no implementation code or substitutable runtime interfaces)
spec_version: REQ-PM-OPT-001 / confirmed 2026-12-03
```

测试先行：cwd=`C:\Users\shuaitan2\Desktop\mcu-workbench-host_ai\codex\plugin-split\artifacts\public-repositories\staging\them-project-management`；实现前 `Test-Path skills\embedded-project-workflow\SKILL.md` 为 false/退出码 1，证明统一入口缺失。

#### T-002 当前执行结果

- 新增 `SKILL.md`、`references/project-modes.md` 和 `references/stage-gates.md`。
- `skill-creator/scripts/quick_validate.py` 无法运行：当前 Python 环境缺少 `yaml` 模块；未安装依赖。仓库已有 `js-yaml` 按同等 frontmatter/name/description/placeholder 规则检查通过。
- `node scripts/validate-links.js` 通过，报告 `117 Markdown files`；`git diff --check -- skills/embedded-project-governance skills/embedded-project-workflow` 通过。
- AI review：`system-architect`（`plugin_architecture`）只读复核，无阻断。

#### 范围

- 包含：模式识别、新旧项目阶段输入输出、责任 Skill 路由、交接信息和关键门禁。
- 不包含：重复实现需求分析、架构设计、治理规范或全局 them-workflow Review Gate。
- 文件范围：`skills/embedded-project-workflow/**`。
- 所属层：项目流程路由层。

#### 前置条件与依赖

- 前置任务：T-001。
- 外部前提：Spec §6.1–6.3 的阶段表与四类门禁。
- 依赖证据：`spec.md` §6；`plan.md` P-02 与 P-03。

#### 执行步骤

1. 将新项目/旧项目阶段、输入、输出和负责 Skill 转成入口路由表。
2. 明确需求和验收基线未确认、关键架构决策未确认时的阻断条件。
3. 明确项目文件复制/写入、Git 初始化、硬件操作的确认责任人与放行条件。
4. 规定 Workflow 只编排与设门禁，具体产物交给各 owner Skills。

#### 输出物

- 文件：`skills/embedded-project-workflow/SKILL.md` 及必要流程 reference。
- 中间产物：新旧项目阶段路由和交接契约。

#### 约束边界

- 接口和依赖：调用 Spec 表格所列 Skills；不得取代 `workflow-requirements-router`、Challenge、Review Gate。
- 资源与生命周期：不触碰用户项目文件或硬件。
- 并发、ISR、DMA：不适用。
- 内存和生成边界：只新增 Markdown，不写固件代码。

#### 验证

| 字段 | 内容 |
|---|---|
| 证据等级 | static |
| 命令或条件 | cwd=C:\Users\shuaitan2\Desktop\mcu-workbench-host_ai\codex\plugin-split\artifacts\public-repositories\staging\them-project-management；`node scripts/validate-links.js`；逐项桌面审查 Spec §6.3 门禁阻断/放行场景 |
| 预期结果 | 模式、阶段、Skill、输入输出一一对应；四类门禁触发者、确认事项和阻断条件明确；无循环路由。 |
| 产物位置 | `skills/embedded-project-workflow/` |
| 当前状态 | pass |

#### 失败处理与回滚

- 失败现象：阶段缺少 owner、路由循环或门禁漏项。
- 定位顺序：先核对 Spec 阶段表，再核对 governance/专用 Skill 职责边界。
- 重试/降级：只在 Spec 已定义范围内修订；需改阶段顺序时回传 Plan。
- 回滚：回退新 Workflow Skill 文件。
- 回传条件：发现 Spec 中阶段矛盾或无法确定的责任归属时停止。

### T-003：接入产品项目仓库模板

| 字段 | 内容 |
|---|---|
| order | 3 |
| parallel_group | G-templates |
| source_plan_ids | P-03 |
| source_spec_ids | W-03、G-03、§6.1 产品仓库建立 |
| owner_agent | embedded-lead |
| support_agents | firmware-engineer |
| owner_skill | embedded-minimal-project-builder |
| supporting_skills | none（Governance 规则以本仓新建 reference 作为证据，T-001 产物尚未注册到 skill-map） |
| allocation_evidence | `plan.md` §7 P-03、§8A P-03；Spec F-09/G-03 和 §6.1 指定产品项目模板。 |
| confidence | user-confirmed |
| status | pass |

#### 目标

调整 Builder，使其以 `embedded-product-project` 作为产品级仓库默认来源，支持 local path override 并记录实际 revision。

#### 本次执行记录

```text
allocation_id: T-003-20261203T1915+0800
primary_agent: embedded-lead (current root executor)
support_agents: firmware-engineer (review-only)
primary_implementation_skill: embedded-minimal-project-builder
supporting_skills: none
allocation_basis: Plan §8A P-03/P-04；Task T-003；该既有 Skill owns 产品级仓库创建；Governance 规则参考本仓 T-001 文件，不把未注册 Skill 当执行依赖。
scope_boundary: 仅 `skills/embedded-minimal-project-builder/**`；不复制模板，不修改用户/模板仓库。
solid_status: pass (SRP/ISP pass; OCP/LSP/DIP not_applicable for this documentation-only task)
spec_version: REQ-PM-OPT-001 / confirmed 2026-12-03
```

测试先行：cwd=`C:\Users\shuaitan2\Desktop\mcu-workbench-host_ai\codex\plugin-split\artifacts\public-repositories\staging\them-project-management`；实现前检查 `rg -n "embedded-product-project" skills/embedded-minimal-project-builder` 无命中，退出码 1，证明 Builder 未接入产品模板。

#### T-003 当前执行结果

- Builder 已将产品级项目资料模板与独立固件工程 scaffold 分开，新增双方 URL 默认/local override/revision 记录规则和 template-preserving category mapping。
- 写入门禁由逐步骤停顿改为首次目标/范围确认；其中 README 创建/改写需列出拟写内容或变更摘要。Git 初始化和硬件操作仍单独确认；阶段总结不构成门禁。
- README 契约已调整为读者快速概览，移除 AI 操作说明/全量目录倾向；相关路径规则写入 `references/product-template-integration.md`。
- 将 BUILD/FLASH/DEBUG 详细审计文档路径改为所选模板现存工具/文档区域，避免假定通用 `docs/` 目录。
- `node scripts/validate-links.js` 通过，报告 `118 Markdown files`；`git diff --check -- skills/embedded-minimal-project-builder` 退出码 0（仅有 Git 的 CRLF→LF 提示）。
- Skill frontmatter 使用仓库内 `js-yaml` 解析并按 name/description 规则检查通过；官方 `quick_validate.py` 因缺少 Python PyYAML 无法运行。
- AI review：`firmware-engineer`（只读）复核无阻断；其关于固件框架 revision 记录和 README 改写确认的建议已纳入。
- `solid_status: pass`；SRP/ISP=pass，OCP/LSP/DIP=not_applicable（文档任务无可替换代码接口）。

#### 范围

- 包含：Builder 的模板获取/选择规则、产品资料目录定位、来源与 branch/commit 记录、创建前目标路径及覆盖范围门禁。
- 不包含：修改模板仓库、生成任何用户项目、调整固件分层。
- 文件范围：`skills/embedded-minimal-project-builder/**`。
- 所属层：产品仓库初始化。

#### 前置条件与依赖

- 前置任务：T-002。
- 外部前提：默认 URL 为 `https://github.com/shuai-yemao/embedded-product-project`；本地路径可覆盖。
- 依赖证据：`spec.md` F-09、G-03、§6.1；当前 Builder `SKILL.md` 与 references。

#### 执行步骤

1. 读取当前 Builder 及资产，标注自有骨架与目标模板结构的差异。
2. 增加 URL/local path 选择规则与 revision 记录要求。
3. 保留写入目标和覆盖范围的关键门禁，移除无必要的逐小步确认。
4. 明确产品资料归档和固件源码结构分工。

#### 输出物

- 文件：`skills/embedded-minimal-project-builder/**` 中必要说明和模板索引。
- 中间产物：产品模板使用和 revision 记录说明。

#### 约束边界

- 接口和依赖：调用 Governance 的文档映射规则。
- 资源与生命周期：不 clone/修改模板仓库，除非后续真实项目执行得到授权。
- 并发、ISR、DMA：不适用。
- 内存和生成边界：不创建项目文件，不覆盖任何模板。

#### 验证

| 字段 | 内容 |
|---|---|
| 证据等级 | static |
| 命令或条件 | cwd=C:\Users\shuaitan2\Desktop\mcu-workbench-host_ai\codex\plugin-split\artifacts\public-repositories\staging\them-project-management；`node scripts/validate-links.js`；审查模板 URL、local override、revision 记录和目标确认段落 |
| 预期结果 | 产品模板职责与固件框架分开；来源默认值和可覆盖行为准确；文档链接有效。 |
| 产物位置 | `skills/embedded-minimal-project-builder/` |
| 当前状态 | pass |

#### 失败处理与回滚

- 失败现象：文档仍引导使用旧自有骨架，或将产品目录混入固件层。
- 定位顺序：对照 Spec F-09/G-03 → 模板 README 证据 → Builder references。
- 重试/降级：只修改插件文档；模板细节不确定时标为待项目执行时核实。
- 回滚：回退本 Skill 的本任务改动。
- 回传条件：模板目录事实与 Spec 冲突时停止并更新上游证据。

### T-004：接入 embedded_framework 固件模板

| 字段 | 内容 |
|---|---|
| order | 4 |
| parallel_group | G-templates |
| source_plan_ids | P-03 |
| source_spec_ids | W-03、G-03、§6.1 最小固件工程、R-03 |
| owner_agent | embedded-lead |
| support_agents | firmware-engineer、toolchain-engineer |
| owner_skill | embedded-project-scaffold |
| supporting_skills | them-architecture:vendor-minimal-firmware、them-hardware:prd-to-hardware-solution（可选） |
| allocation_evidence | `plan.md` §7 P-03、§8A P-03；Spec F-10、G-03、R-03；当前 Scaffold 的真实 references。 |
| confidence | user-confirmed |
| status | pass |

#### 目标

调整 Scaffold，使固件最小工程按 `embedded_framework` 为默认布局基线，并保留实际芯片/工具链来源证据。

#### 本次执行记录

```text
allocation_id: T-004-20261203T1930+0800
primary_agent: embedded-lead (current root executor)
support_agents: firmware-engineer, toolchain-engineer (review-only; firmware-engineer review requested)
primary_implementation_skill: embedded-project-scaffold
supporting_skills: them-architecture:vendor-minimal-firmware (only if project vendor firmware is in scope); them-hardware:prd-to-hardware-solution (optional)
allocation_basis: Plan §8A P-03; Task T-004; Scaffold owns firmware project generation while architecture/vendor Skills remain conditional.
scope_boundary: only `skills/embedded-project-scaffold/**`; no template clone/copy and no user project writes.
solid_status: pass (documentation-only; SRP/ISP pass, OCP/LSP/DIP not_applicable)
spec_version: REQ-PM-OPT-001 / confirmed 2026-12-03
```

测试先行：cwd=`C:\Users\shuaitan2\Desktop\mcu-workbench-host_ai\codex\plugin-split\artifacts\public-repositories\staging\them-project-management`；实现前检查 `Select-String skills\embedded-project-scaffold\SKILL.md -SimpleMatch 'embedded_framework'` 无命中，退出码 1，证明 Scaffold 未接入指定框架模板。

#### T-004 当前执行结果

- 新增默认 `embedded_framework` URL、用户本地 checkout 覆盖、来源 branch/commit/date 记录要求。
- 新增模板集成 reference，只把 README 已证明的顶层组及五层作为意图；要求按锁定 revision 核对真实目录、文件/API/build 命令，不从 README 推断实现细节。
- 明确固件初始化记录字段：source URL/local path、branch、完整 commit SHA、带时区检查时间、已核实顶层路径和未核实细节。
- 调整工作流：新产品固件项目默认以模板真实布局为基础；泛用 src/include/startup/linker 仅用于用户明确选择独立工程时。
- `node scripts/validate-links.js` 通过，报告 `119 Markdown files`；`git diff --check -- skills/embedded-project-scaffold` 退出码 0（仅有 CRLF→LF 提示）。
- 独立固件审查：`firmware-engineer` 无阻断；建议记录格式已补充为字段表。`check_scaffold.mjs` 不适用于插件仓库（它检查实际目标固件树，T-004 不生成目标工程）。
- `solid_status: pass`；SRP/ISP=pass，OCP/LSP/DIP=not_applicable；review pass。

#### 范围

- 包含：模板 URL/local override/revision、模板层次映射、最小工程目标和验证输出、用户资料/硬件门禁。
- 不包含：改造通用固件架构层次、修改外部模板、猜测 MCU/引脚/时钟/内存参数。
- 文件范围：`skills/embedded-project-scaffold/**`。
- 所属层：固件工程生成流程。

#### 前置条件与依赖

- 前置任务：T-002。
- 外部前提：模板 URL 为 `https://github.com/shuai-yemao/embedded_framework`；local path 可覆盖；项目执行时读取锁定 revision 的真实文件树。
- 依赖证据：`spec.md` F-10、G-03、R-03；当前 Scaffold `SKILL.md`、`references/**` 和 `scripts/check_scaffold.mjs`。

#### 执行步骤

1. 对照现有通用 `src/include/startup/linker` 流程与模板已知 `00_Config`、`00_Docs`、层目录进行差异梳理。
2. 明确 URL/local path/revision 的记录契约，并要求执行时检查模板锁定版本的真实目录。
3. 修改目标目录映射和最小工程/构建验证说明，保留 vendor 来源及硬件确认门禁。
4. 不确定的模板 API、目录细节和芯片条件标记待实证，不把 README 推论扩大成已确认事实。

#### 输出物

- 文件：`skills/embedded-project-scaffold/**` 中必要内容；现有通用脚本仅在与新合同冲突且有证据时调整。
- 中间产物：模板映射和新工程验证步骤。

#### 约束边界

- 接口和依赖：硬件方案可选交接给外部 hardware Skill；本 Skill 不复制其资料提取规则。
- 资源与生命周期：没有项目源/板卡/工具链时不能声明 build-ready。
- 并发、ISR、DMA：按实际固件工程证据，不在插件 Skill 文档中预设硬件值。
- 内存和生成边界：不改外部模板或用户项目。

#### 验证

| 字段 | 内容 |
|---|---|
| 证据等级 | static/host |
| 命令或条件 | cwd=C:\Users\shuaitan2\Desktop\mcu-workbench-host_ai\codex\plugin-split\artifacts\public-repositories\staging\them-project-management；`node scripts/validate-links.js`；`node skills/embedded-project-scaffold/scripts/check_scaffold.mjs <temporary-fixture>`（如 fixture contract 适用） |
| 预期结果 | 框架层次映射准确、URL/local override/revision 记录明确；检查脚本输出不与目标模板目录契约冲突。 |
| 产物位置 | `skills/embedded-project-scaffold/`；临时 fixture 留在 OS temp。 |
| 当前状态 | pass |

#### 失败处理与回滚

- 失败现象：模板映射依赖 README 未证明的细节，或旧脚本假设与框架不符。
- 定位顺序：读取锁定模板目录/文档 → 对照 Scaffold references → 核对静态检查脚本。
- 重试/降级：将未验证模板事实设为执行前置，不引入假设布局。
- 回滚：回退 Scaffold 范围内改动。
- 回传条件：若实际模板结构与 Spec 已确认布局冲突，回传 Plan/Review Gate。

### T-005：对齐公共规范 Skills 的权威边界

| 字段 | 内容 |
|---|---|
| order | 5 |
| parallel_group | none |
| source_plan_ids | P-04 |
| source_spec_ids | W-04、G-01、G-04 至 G-07、§7.1、§7.3 |
| owner_agent | embedded-lead |
| support_agents | system-architect |
| owner_skill | embedded-team-sync、embedded-coding-standard、embedded-llm-guardrails、embedded-project-intake、embedded-change-report（各自只维护各自文件） |
| supporting_skills | embedded-project-governance、embedded-project-workflow |
| allocation_evidence | `plan.md` §7 P-04 与 §8A P-04；Spec §7.1 为各 Skill 指定权威产物。 |
| confidence | confirmed |
| status | pass |

#### 目标

让公共规范层在各自现有 Skill 中可见、可交接且不重复维护正式权威内容。

#### 本次执行记录

```text
allocation_id: T-005-20261203T1945+0800
primary_agent: embedded-lead (current root executor)
support_agents: system-architect (read-only review pending)
primary_implementation_skill: corresponding owner Skills, edited only within each owner's file scope
supporting_skills: embedded-project-governance, embedded-project-workflow
allocation_basis: Plan §8A P-04; Task T-005; preserve each Skill's existing artifact and route both project modes through owners.
scope_boundary: Team Sync, Coding Standard, Guardrails, Intake, Change Report and MRD/PRD/Application Logic owner docs/references/assets; no project files or tool schemas.
solid_status: pass (documentation-only; SRP/ISP pass, OCP/LSP/DIP not_applicable)
spec_version: REQ-PM-OPT-001 / confirmed 2026-12-03
```

测试先行：cwd=`C:\Users\shuaitan2\Desktop\mcu-workbench-host_ai\codex\plugin-split\artifacts\public-repositories\staging\them-project-management`；实现前检查 5 个公共 owner Skills 是否含 `embedded-project-governance` 交接，结果无命中、退出码 1，证明尚未建立与正式项目文档治理的路由。

#### T-005 当前执行结果

- Team Sync 明确只管理 `.ai/` 共享状态与快照；Coding Standard 管本地代码格式/注释标准；Guardrails 管 AI 编辑风险边界；Intake 管旧项目证据化接手报告；Change Report 管变更报告。
- 五个公共 Skills 增加新旧模式交接说明；README/正式文档索引由 Governance 持有，不混入 Team Sync。
- MRD、PRD、Application Logic Skills 仍各自拥有正文内容，但文档路径优先采用 Governance 对所选模板/旧项目既有目录的映射，避免将产品模板强行扩展成通用 `docs/` 树。
- 旧项目规则仅要求审计/记录现状及建议；Coding Standard 明确不做全仓格式化。
- AI review：`plugin_architecture` 首轮发现 Team Sync 的 TEAM_RULES 代码格式归属和 Intake 偏好新建 `docs/` 的冲突；已收窄为协作约定并引用 Coding Standard，Intake 改为优先 Governance 映射/现有目录且缺少位置时先询问。复审结论：需求类路径映射一致，未发现其他 owner 冲突。
- `node scripts/validate-links.js` 通过，覆盖 119 Markdown files；8 个改动 Skill frontmatter 由仓库 `js-yaml` 验证通过；`git diff --check` 退出码 0（CRLF→LF 提示）。
- `solid_status: pass`；SRP/ISP=pass，OCP/LSP/DIP=not_applicable；review pass。

#### 范围

- 包含：对 Team Sync、Coding Standard、Guardrails、Intake、Change Report 及需求相关 Skills 补充必要入口/职责链接和新旧模式适用方式。
- 不包含：改变各自工具或权威产物 schema；不将 README/正式文档索引归入 Team Sync。
- 文件范围：上述 Skill 的 `SKILL.md` 与必要 references；逐任务最终限定具体文件。
- 所属层：公共项目规范层。

#### 前置条件与依赖

- 前置任务：T-001、T-002。
- 外部前提：各 Skill ID 保持不变。
- 依赖证据：Spec §7.1–7.3；现有 Skills 中各自的权威文件和 workflow references。

#### 执行步骤

1. 按 Spec 核对每个 Skill 当前 owner artifact 和新流程中触发点。
2. 只补充必要交接和互链，禁止复制 Governance 的正式文档规则。
3. 明确旧项目只盘点/渐进建议，Coding Standard 不触发全仓格式化。
4. 检查文档中的 README/任务状态/编码规范责任没有被错误混并。

#### 输出物

- 文件：Plan P-04 所列 Skill 文档的最小改动集。
- 中间产物：权威产物与路由映射。

#### 约束边界

- 接口和依赖：Governance 维护正式文档索引；Team Sync 维护 `.ai/` 团队状态；Coding Standard 维护代码格式/注释；Guardrails 管编辑边界；Intake 管一次性接手报告；Change Report 管变更报告。
- 资源与生命周期：不写入任何用户项目。
- 并发、ISR、DMA：文档中按规范提及，插件本身无硬件运行时。
- 内存和生成边界：只改拥有者 Skill 文档，不创建项目 `.ai/` 文件。

#### 验证

| 字段 | 内容 |
|---|---|
| 证据等级 | static |
| 命令或条件 | cwd=C:\Users\shuaitan2\Desktop\mcu-workbench-host_ai\codex\plugin-split\artifacts\public-repositories\staging\them-project-management；`node scripts/validate-links.js`；与 Spec §7.1 逐项交叉审查 |
| 预期结果 | 每种权威产物只有一个 owner；各 Skill ID 保持不变；无工作流循环/职责复制。 |
| 产物位置 | 修改过的现有 Skills；评审依据为 Spec §7.1。 |
| 当前状态 | pass |

#### 失败处理与回滚

- 失败现象：同一文件被多个 Skill 认领或出现不一致规范副本。
- 定位顺序：Spec owner matrix → 现有 Skill 文件 → 新增交叉链接。
- 重试/降级：删除重复说明，只保留引用与路由。
- 回滚：逐 Skill 回退本任务新增的交接文字。
- 回传条件：若 owner 变更会改变 Spec 职责矩阵，回传 Review Gate。

### T-006：实现旧 Doc Context 单项目清理工具

| 字段 | 内容 |
|---|---|
| order | 6 |
| parallel_group | none |
| source_plan_ids | P-05 |
| source_spec_ids | W-05、G-08、G-10、§8.3–8.5 |
| owner_agent | embedded-lead |
| support_agents | verification-engineer、toolchain-engineer |
| owner_skill | embedded-project-governance（新增 cleanup tool） |
| supporting_skills | them-verification:tools-quality |
| allocation_evidence | `plan.md` §7 P-05、§8A P-05、§6/§9 cleanup contract；Spec G-08 与 §8 固定路径及保护边界。 |
| confidence | user-confirmed（安全范围和 apply 单写者前提均由用户确认） |
| status | pass |

#### 目标

交付独立于旧 Doc Context runtime 的单项目清理 CLI，默认 dry-run，仅显式 `--apply` 删除 Spec 指定的两个对象。

#### T-006 初始安全前置核验与用户决策

- Windows Node.js v26.13.1 临时目录实测：根目录链逐级 `lstatSync` 可审查；目录 junction 的 `lstatSync().isSymbolicLink()` 为 true；realpath 与链接路径不同；junction 用例可被可靠拒绝。
- 普通文件 symlink 创建因当前主机权限返回 `EPERM`，未能直接验证该用例；Node 官方文档要求用 `lstat()` 查看链接本身，且定义 Windows junction 为目录链接。依据：[Node.js File system API](https://nodejs.org/api/fs.html)。
- 关键缺口：`fs.Stats` 公开字段没有 Windows `FILE_ATTRIBUTE_REPARSE_POINT` 或 reparse tag。libuv Windows 实现区分 symlink/junction 与其他 reparse tags；一般 reparse point 不等同于路径重定向。依据：[libuv Windows fs implementation](https://github.com/libuv/libuv/blob/v1.x/src/win/fs.c)、[Microsoft reparse point tags](https://github.com/MicrosoftDocs/win32/blob/docs/desktop-src/FileIO/reparse-point-tags.md)。
- 初版 Plan/Task 要求拒绝所有 reparse point；仅靠 Node fs/path 无法证明通用 tag 覆盖，因此当时暂停了 CLI 实现，未删除任何项目数据。
- 用户于 2026-12-03 明确选择“收窄防护目标到可证明的名称代理链接”。Spec 更新至 v0.2，Plan 更新至 v0.2；一般非名称代理 reparse tag 已明确排除。
- 本任务现在继续实现；仍须对根、祖先和两个目标路径组件验证 `lstat().isSymbolicLink()`、canonical path 及 containment，任一检查错误 fail-closed。

#### T-006 并发路径替换审查与用户接受的运行前提

- 独立复核：`spec_acceptance` 发现路径检查和递归 `rmSync` 不是原子操作。若另一进程在最后一次组件检查后、删除前把 `.mcu-workbench` 替换成指向项目外的 junction，路径式递归删除可能删除外部同名目标。
- OS 临时目录竞态注入复现（仅临时数据）：在第一次 `rmSync` 之前将根内 `.mcu-workbench` 改名并替换为外部 junction；CLI 退出码仍为 0，且外部 `document-context/` 被删除。临时目录已清理；没有触碰任何真实项目数据。
- 路径级 Node API 无法将多组件检查和递归删除绑定为单个不可替换句柄操作。用户于 2026-12-03 接受单写者运行假设：apply 期间没有其他进程修改、重命名、替换或创建项目根及目标路径组件；无法确保时不运行 `--apply`。
- Spec/Plan 已更新至 v0.3；CLI 每次输出 `apply_precondition`，Governance reference 明确禁止在无法确保时 apply。竞态复现保留为该运行前提的证据和已接受限制，不表示工具能抵御违反前提的并发修改。
- 非阻断审查项已补齐：Jest 通过子进程检查 CLI stdout JSON、stderr 与进程退出码。

#### 范围

- 包含：路径安全策略、固定路径检查、JSON 输出、退出码、cleanup 单元/主机测试和 Governance 使用说明链接。
- 不包含：清理真实用户项目、遍历项目集合、自动插件升级清理、README 修改或 `.mcu-workbench` 其他数据。
- 文件范围：`skills/embedded-project-governance/scripts/cleanup-legacy-doc-context.js`、同目录纯逻辑 helper（如必要）、对应 `tests/` cleanup 测试、Governance 文档。
- 所属层：插件内工具 CLI。

#### 前置条件与依赖

- 前置任务：T-001。
- 外部前提：Node.js >=18；保护范围为 Node 能证明的名称代理 symlink/junction，不涵盖非名称代理 reparse tag；实现前在 Windows 临时目录验证 `lstat`/canonical path 检测。
- 依赖证据：Spec G-08/§8；Plan §6/§9；现有 `package.json` Node engine；当前 Windows 主机。

#### 执行步骤

1. 建立临时目录 proof/test，验证根路径、祖先 junction、最终目标 symlink/junction 的检测方案；逐组件校验 canonical path 和 containment。
2. 实现 `--project-root <absolute-path> [--apply]` 参数解析；拒绝相对/多个目标/无效根。
3. 限定 targets 为 `.mcu-workbench/document-context/` 和 `.mcu-workbench/document-context.json`；验证 strict containment 后执行 dry-run 或删除。
4. 输出稳定 JSON：`project_root`、`mode`、`targets[{path,status}]`、`errors`、`applied`；状态限定 `would_delete|deleted|not_found|blocked|error`。
5. 退出码固定：成功/不存在为 0；参数错误为 2；安全阻断或任一操作失败（包括部分 apply）为 1；失败也保留逐目标结果，不回滚已完成删除。
6. 添加临时项目测试，覆盖 dry-run 不改动、apply 精准删除、邻近文件/README 保留、根/祖先/目标 name-surrogate links、权限/部分失败、重复运行和格式错误。

#### 输出物

- 文件：独立清理 CLI、必要 helper、cleanup tests 和治理 Skill 使用引用。
- 中间产物：API/安全语义测试证据；仅使用 OS 临时目录。

#### 约束边界

- 接口和依赖：不得导入 `lib/document-context*.js`；CLI 只依赖 Node 内置文件系统/路径能力。
- 资源与生命周期：每次调用只作用单一项目；无自动后台/升级触发。
- 并发、ISR、DMA：不适用；命令以同步串行删除保证结果可报告。
- 内存和生成边界：不得沿链接递归；dry-run 不创建目标目录/状态文件。

#### 验证

| 字段 | 内容 |
|---|---|
| 证据等级 | host |
| 命令或条件 | cwd=C:\Users\shuaitan2\Desktop\mcu-workbench-host_ai\codex\plugin-split\artifacts\public-repositories\staging\them-project-management；`npm test -- --runTestsByPath tests/project-management-cleanup.test.js`；另在 OS temp 调用 Node CLI dry-run 与 `--apply` |
| 预期结果 | 全部隔离用例通过；根外无变更；JSON/退出码符合 Plan contract；dry-run 文件快照不变。 |
| 产物位置 | cleanup CLI/tests 在插件仓库；试验目录位于 OS temp，完成后清理。 |
| 当前状态 | pass |

#### T-006 执行分配与验证记录

```text
allocation_id: T-006-20261203T2030+0800
primary_agent: embedded-lead
support_agents: verification-engineer, toolchain-engineer
primary_implementation_skill: embedded-project-governance (cleanup CLI)
supporting_skills: them-verification:tools-quality
allocation_basis: Plan §8A P-05; Task T-006; Spec G-08/§8固定清理目标及用户接受的名称代理链接与单写者防护合同。
scope_boundary: 仅写入 Governance cleanup CLI、对应测试和治理说明；OS temp 之外不删除数据。
solid_status: pass (SRP: CLI 仅解析参数/审查固定目标/执行清理；OCP/LSP: 无扩展或替换接口；ISP: CLI 输入只暴露单项目清理合同；DIP: 只依赖 Node 内置 fs/path)
spec_version: REQ-PM-OPT-001 / v0.3 / confirmed 2026-12-03
```

测试先行：cwd=`C:\Users\shuaitan2\Desktop\mcu-workbench-host_ai\codex\plugin-split\artifacts\public-repositories\staging\them-project-management`；实现前 `Test-Path skills\embedded-project-governance\scripts\cleanup-legacy-doc-context.js` 为 false/退出码 1；新增 CLI 行为测试后首次运行以失败退出，证明缺失实现不满足契约。

实现后验证：`node --check skills/embedded-project-governance/scripts/cleanup-legacy-doc-context.js` 退出码 0；`npm test -- --runTestsByPath tests/project-management-cleanup.test.js` 11/11 通过；`node scripts/validate-links.js` 覆盖 119 个 Markdown 文件并通过；OS temp CLI dry-run/apply smoke 退出码均为 0、仅固定目标删除且 `apply_precondition` 存在；`git diff --check` 退出码 0。

AI review：`spec_acceptance` 发现并复现路径检查/删除之间的 TOCTOU，且指出缺少真实 CLI 子进程合同测试；随后补充子进程 JSON/退出码测试。用户明确接受 apply 单写者假设，Spec/Plan/Task v0.3 与 CLI 输出均记录该前提和违反前提时的已接受边界。未声称可以抵御并发替换；竞态只在 OS 临时目录复现，未触碰项目数据。评审项均有对应用户决策或补测证据。

验收：固定白名单目标、默认 dry-run、显式 `--apply`、路径组件名称代理链接检查、JSON/退出码、失败 fail-closed、相邻数据保留、重复执行和子进程接口均通过任务级验证。未验证项：非名称代理 reparse tag 明确不在保护范围；无法确保单写者时禁止 `--apply`。当前任务变更集仅包括 cleanup CLI、测试、Governance reference 与本任务执行记录。

#### 失败处理与回滚

- 失败现象：平台不能识别受保护范围内的名称代理 symlink/junction、路径解析越界、结果缺项或 apply 意外越界。
- 定位顺序：验证平台 API → canonical path 与组件检查 → 目标白名单 → 测试快照/退出码。
- 重试/降级：平台语义不可靠时不得降级为字符串前缀判断；保持工具阻塞并回传 Plan。
- 回滚：只回退 cleanup CLI/helper/tests；不触碰临时以外项目。
- 回传条件：安全边界无法实现或要改目标数据路径时立即停止并回传 Plan/Review Gate。

### T-007：退役旧 Doc Context Skill/runtime/CLI

| 字段 | 内容 |
|---|---|
| order | 7 |
| parallel_group | none |
| source_plan_ids | P-06 |
| source_spec_ids | W-06、F-02 至 F-04、G-01、§8.1–8.7 |
| owner_agent | embedded-lead |
| support_agents | firmware-engineer |
| owner_skill | workflow-task-execution |
| supporting_skills | embedded-project-governance（新增）、embedded-team-sync |
| allocation_evidence | `plan.md` §7 P-06、§8A P-06/P-07/P-08；Spec F-02–F-05 与 §8 规定先替代后退役。 |
| confidence | confirmed |
| status | pass |

#### 目标

在替代职责和 cleanup 工具通过其任务级验证后，从插件包移除旧 Doc Context Skill/runtime/CLI 与专用测试。

#### 范围

- 包含：旧 Skill 目录、`lib/document-context*.js`、`scripts/document-context-api.js`、Doc Context 专用测试；`lib/contracts.js` 只删除依赖盘点确认无用的专属代码。
- 不包含：改动通用 contracts 能力、删除用户项目数据、外部仓库修改、在历史审计文档中抹掉旧名称。
- 文件范围：`skills/workflow-document-context/**`、`lib/document-context*.js`、`scripts/document-context-api.js`、`tests/document-context*.test.js`、`tests/document-context-architecture-readme.test.js`，以及确有证据的 contracts 专属段落。
- 所属层：插件旧能力退役。

#### 前置条件与依赖

- 前置任务：T-001、T-005、T-006。
- 外部前提：用户确认没有其他调用者；此任务只查本插件 active callers。
- 依赖证据：Spec F-11、W-06、§8；`README.md`、`package.json`、`skill-map.json`、`descriptor.json`、相关测试的旧引用基线。

#### 执行步骤

1. 盘点插件内 executable entry points、active imports、Skill map/projection/manifests 和当前 README 用法。
2. 确认 Team Sync/Governance 已承接必要职责，cleanup CLI 可独立运行。
3. 删除 Doc Context Skill、runtime/CLI 和专用测试；仅在依赖证据允许时删 contracts 专属实现。
4. 输出 active-surface 残余引用检查结果；允许 Spec/Plan/历史档案保留退役名称。

#### 输出物

- 文件：删除范围内旧 Skill/runtime/CLI/tests；清理后 active-surface inventory。
- 中间产物：插件内调用/依赖清单与退役记录。

#### 约束边界

- 接口和依赖：不触碰其他仓库；不得删除仍被本仓库功能使用的通用 helper。
- 资源与生命周期：不迁移、不清理任何项目旧数据；cleanup 由用户逐项目显式运行。
- 并发、ISR、DMA：不适用。
- 内存和生成边界：Doc Context 旧路径仅由 T-006 的用户调用工具处理；插件升级不触碰项目状态。

#### 验证

| 字段 | 内容 |
|---|---|
| 证据等级 | host/static |
| 命令或条件 | cwd=C:\Users\shuaitan2\Desktop\mcu-workbench-host_ai\codex\plugin-split\artifacts\public-repositories\staging\them-project-management；`rg -n --hidden --glob '!node_modules/**' --glob '!.git/**' 'workflow-document-context|document-context-api|document-context:' README.md package.json descriptor.json plugin.json skill-map.json scripts lib skills tests .agents .codex-plugin .cursor-plugin`；结合 T-006 cleanup tests |
| 预期结果 | 当前可执行入口、活跃注册、投影和 README 无旧命令/Skill 使用；历史 Spec/Plan 可以保留提及；cleanup CLI 无旧 runtime import。 |
| 产物位置 | 插件删除 diff 和 active-surface 检查记录。 |
| 当前状态 | pass |

#### T-007 执行分配与测试先行

```text
allocation_id: T-007-20261203T2040+0800
primary_agent: embedded-lead
support_agents: firmware-engineer (read-only retirement-scope review)
primary_implementation_skill: workflow-task-execution (repository retirement orchestration)
supporting_skills: embedded-project-governance, embedded-team-sync
allocation_basis: Plan §8A P-06; Task T-007; P-01–P-05 replacements passed; confirmed no external callers.
scope_boundary: Delete only the Doc Context Skill/runtime/CLI/aliases/dedicated tests; no manifests/catalog/projection/README updates assigned to T-008/P-08 except required references discovered in retirement inventory.
spec_version: REQ-PM-OPT-001 / v0.3 / confirmed 2026-12-03
```

测试先行：cwd=`C:\Users\shuaitan2\Desktop\mcu-workbench-host_ai\codex\plugin-split\artifacts\public-repositories\staging\them-project-management`；`Test-Path` 对 cleanup CLI、旧 Skill、旧 CLI、旧 runtime 均为 true，且旧专用测试计数为 7，退出码 0，证明替代清理入口已存在而旧能力仍在包内；`rg` 盘点 README/package/manifests/tests 的活动引用，结果按 P-06/P-07/P-08 分层处理。

实现后检查：CLI/runtime/Skill 及 7 个 Doc Context 专用测试均已删除，`package.json` 8 个 aliases 移除且 JSON parse 通过；静态检查确认 `lib/`、`scripts/`、`skills/` 无 Doc Context active import/CLI 引用。`lib/contracts.js` 被 `validate.js`、`validate-manifests.js` 使用，故按通用能力证据保留。剩余引用限于 `skill-map.json`、README 和 catalog/plugin integration tests，均属 P-07/P-08，记录后交接，不作为 T-007 活跃运行时调用方。

AI review：`firmware-engineer` 只读独立审查确认删除文件和 aliases 为 Doc Context 专属；未发现应扩删或需要保留的 runtime 调用方；通用 contracts 应保留。交接项证据：`skill-map.json`、`tests/project-management-catalog.test.js`、`tests/project-management-plugin.test.js`、`README.md`，均已由 T-008/P-08 明确承接。

验收：Doc Context Skill/runtime/CLI、8 aliases、7 个专用测试已退役；cleanup CLI 与新 Skills 不依赖旧 runtime；通用 contracts 保留。Task 级静态检查通过；全量 catalog/manifest/README 同步及回归测试属于 T-008/P-08，不在本任务提前执行。`solid_status: pass`（本任务无新代码接口，通用 contracts 边界保留）。当前变更集为本任务的 14 个文件删除/修改及执行记录。

#### 失败处理与回滚

- 失败现象：本插件仍有 active caller，或某删除文件承载通用能力。
- 定位顺序：查明引用来源 → 区分活跃/历史内容 → 判断 Doc Context 专属/通用边界。
- 重试/降级：先删除或替换本仓库 caller；通用能力留存并单独隔离，不扩大删除。
- 回滚：回退本任务删除；不恢复/写入任何用户项目数据。
- 回传条件：需要改 Spec 的退役范围或发现外部调用者事实改变时停止并回传上游。

### T-008：同步 manifests、catalog、projection 与集成测试

| 字段 | 内容 |
|---|---|
| order | 8 |
| parallel_group | none |
| source_plan_ids | P-07 |
| source_spec_ids | W-07、F-01、G-01、V-06 |
| owner_agent | embedded-lead |
| support_agents | firmware-engineer |
| owner_skill | workflow-task-execution |
| supporting_skills | workflow-final-review |
| allocation_evidence | `plan.md` §7 P-07 明确 manifest/catalog/test 文件清单；当前 `scripts/validate-manifests.js`、`scripts/validate.js` 读取这些文件。 |
| confidence | confirmed |
| status | pass |

#### 目标

使新 Skill 注册、旧 Skill 移除、descriptor capability、package 描述、宿主 manifests、marketplace metadata、Skill map、projection 与 catalog tests 保持一致。

#### 范围

- 包含：`skill-map.json`、`plugin.json`、`.codex-plugin/plugin.json`、`.cursor-plugin/plugin.json`、`descriptor.json`、`package.json`、`.agents/plugins/marketplace.json`、`.cursor-plugin/marketplace.json`、catalog/plugin/projection tests 与必要 link/manifest 校验。
- 不包含：清理 CLI 实现、README 文案主体、其他插件的 marketplace 条目。
- 文件范围：上述明确列举的插件元数据、tests 和 validator 当前实际读取的范围。
- 所属层：插件注册/宿主集成层。

#### 前置条件与依赖

- 前置任务：T-002、T-003、T-004、T-005、T-007。
- 外部前提：两个新 Skill canonical source 路径已存在；旧 Doc Context active source 已移除。
- 依赖证据：现有 `scripts/validate-manifests.js`、`scripts/validate.js`、`scripts/prepare-skill-links.js`、`tests/project-management-catalog.test.js`、`tests/project-management-plugin.test.js`、`tests/project-management-projection.test.js`。

#### 执行步骤

1. 更新 skill-map，新 ID 注册 source/projection，旧 ID 删除。
2. 更新 `descriptor.json` capabilities/permissions、`package.json` scripts/description、plugin host manifests 和 marketplace 描述。
3. 更新 catalog/plugin/projection tests 中的 Skill 数量、期望 ID、旧 aliases/runtime 断言。
4. 按现有 `prepare-skill-links.js` 流程生成/更新 canonical projection links；不要直接改外部 project 的技能投影。
5. 运行 manifest/link/plugin tests，修复校验器确有必要的兼容性问题。

#### 输出物

- 文件：新旧 Skill catalog/manifests/metadata/test contract。
- 中间产物：宿主一致性验证输出。

#### 约束边界

- 接口和依赖：所有插件 ID、版本和本地 Skill 根符合现有 validator 契约。
- 资源与生命周期：插件权限不得再声明 Doc Context；不自动写入用户工程。
- 并发、ISR、DMA：不适用。
- 内存和生成边界：projection 目标仅为插件内受控源目录；外部同步命令不在本任务运行。

#### 验证

| 字段 | 内容 |
|---|---|
| 证据等级 | host |
| 命令或条件 | cwd=C:\Users\shuaitan2\Desktop\mcu-workbench-host_ai\codex\plugin-split\artifacts\public-repositories\staging\them-project-management；`node scripts/prepare-skill-links.js`；`npm run validate:manifests`；`npm run validate:links`；`npm test -- --runTestsByPath tests/project-management-catalog.test.js tests/project-management-plugin.test.js tests/project-management-projection.test.js` |
| 预期结果 | manifests/catalog 两个新 Skill 一致、旧 ID/aliases/runtime 测试断言已去除；link/projection 和 targeted tests 通过。 |
| 产物位置 | 插件仓库注册文件与测试输出。 |
| 当前状态 | pass |

#### T-008 执行分配与验证记录

```text
allocation_id: T-008-20261203T2110+0800
primary_agent: embedded-lead
support_agents: firmware-engineer (read-only manifest/catalog review)
primary_implementation_skill: workflow-task-execution (plugin registration orchestration)
supporting_skills: workflow-final-review
allocation_basis: Plan §7 P-07; Task T-008; current local validators and host manifest schema; T-007 retirement passed.
scope_boundary: Only package-local skill-map, descriptor/manifests/metadata and catalog/plugin/projection tests; no external project projection sync or README content edit.
solid_status: pass (metadata is declarative; package-local canonical Skill map remains single source; no implementation interface changed)
spec_version: REQ-PM-OPT-001 / v0.3 / confirmed 2026-12-03
```

测试先行：更新 catalog/plugin 集成断言后、同步 metadata 前运行 `npm test -- --runTestsByPath tests/project-management-catalog.test.js tests/project-management-plugin.test.js`，2 suites/4 assertions failed：skill map 仍列旧 Skill，resolver 不认识两个新 ID，descriptor 仍有 `document-context` 权限，plugin validator 不能验证新的 13 Skill 集合。测试文件和 cwd 均为本插件仓库。

实现后检查：`node scripts/prepare-skill-links.js` 退出码 0（118 Markdown files）；`npm run validate:manifests` 退出码 0；`npm run validate:links` 退出码 0（118 Markdown files）；针对 catalog/plugin/projection 的 Jest 3 suites、7 tests 通过；`node scripts/validate.js` 通过并报告 13 Skills；`git diff --check` 退出码 0（仅 Git CRLF→LF 提示）。

AI review：`firmware-engineer` 未发现阻断项，确认 13 个 source/projection 均存在、权限/别名与描述已同步、README 残留属 T-009；建议补齐 manifest description 的旧术语断言并将 projection 测试中的 “both local Skills” 改为数量无关描述。已补断言及表述并复测通过。

验收：新旧 Skill map、descriptor 权限、package scripts/descriptions、Codex/Cursor manifests、marketplace metadata、catalog/plugin/projection tests 一致；旧 Doc Context active registration、权限、aliases 均已清除。projection 验证只写入 OS 临时项目目录，无用户工程写入。当前任务变更集为 metadata/catalog/plugin/projection tests 与本执行记录；README 交接 T-009。

#### 失败处理与回滚

- 失败现象：manifest validator 报 schema/版本/host 不一致或 projection source missing。
- 定位顺序：descriptor → package/host manifest → skill-map → projections → catalog tests。
- 重试/降级：保持单一 canonical map；不增加 validator 特例绕过错误注册。
- 回滚：回退本任务内 metadata/tests/projection 的变更。
- 回传条件：需要改变宿主插件 schema 或 Skill ID 策略时回传 Plan。

### T-009：将 README 更新为读者快速入口

| 字段 | 内容 |
|---|---|
| order | 9 |
| parallel_group | none |
| source_plan_ids | P-08 |
| source_spec_ids | W-07、G-09、§8.6、V-07/V-08 |
| owner_agent | embedded-lead |
| support_agents | firmware-engineer |
| owner_skill | embedded-project-governance（新增，README 政策） |
| supporting_skills | embedded-change-report |
| allocation_evidence | `plan.md` §7 P-08、Plan V-08；用户确认 README 是读者快速了解项目内容的文件。 |
| confidence | user-confirmed |
| status | pass |

#### 目标

把插件仓库 README 更新为简洁、准确的项目概览和阅读入口，并清除旧 CLI/T-010 当前使用说明。

#### 范围

- 包含：项目目的、主要组成、关键入口、安装/使用必要信息、详细文档链接；移除旧 Doc Context 命令、失效描述和 T-010 外部委托承诺。
- 不包含：任何用户项目 README；新治理 Skill 不自动改写项目 README。
- 文件范围：插件 `README.md` 及确需调整的 README 断言测试。
- 所属层：插件读者文档。

#### 前置条件与依赖

- 前置任务：T-003、T-004、T-007、T-008。
- 外部前提：新 Skill/CLI 和目录名称已落定。
- 依赖证据：当前 README 原文；Spec G-09/§8.6；Plan V-08。

#### 执行步骤

1. 列出首次读者需要的项目画像、主要组成和关键入口。
2. 删除旧 CLI commands/aliases/runtime 说明和未经证实 T-010 描述。
3. 添加新旧项目入口与 Governance/模板文档链接；完整目录清单和详细规范链接到对应文档。
4. 检查 README 无受管自动生成长目录清单、文档注册表或任务状态内容。

#### 输出物

- 文件：插件根 `README.md` 和相关读者入口测试。
- 中间产物：README 内容结构和目标 audience 检查。

#### 约束边界

- 接口和依赖：README 需与 manifest/Skill 实际能力一致。
- 资源与生命周期：只修改插件仓库 README；对用户项目 README 仅提出建议且需用户确认。
- 并发、ISR、DMA：不适用。
- 内存和生成边界：不得把 Skill 的内置规范全文复制到 README。

#### 验证

| 字段 | 内容 |
|---|---|
| 证据等级 | static |
| 命令或条件 | cwd=C:\Users\shuaitan2\Desktop\mcu-workbench-host_ai\codex\plugin-split\artifacts\public-repositories\staging\them-project-management；`node scripts/validate-links.js`；审查 README 旧命令/T-010 active-use 残留和快速概览范围 |
| 预期结果 | README 面向读者，链接有效，内容简洁；无旧命令用法；治理流程不自动改写项目 README。 |
| 产物位置 | 插件根 README 与 link validator 输出。 |
| 当前状态 | pass |

#### T-009 执行分配与验证记录

```text
allocation_id: T-009-20261203T2140+0800
primary_agent: embedded-lead
support_agents: firmware-engineer (read-only audience/accuracy review)
primary_implementation_skill: embedded-project-governance (README reader-policy)
supporting_skills: embedded-change-report
allocation_basis: Plan §7 P-08 and V-08; Task T-009; user confirmed README exists for people to quickly understand the project.
scope_boundary: Only plugin repository README and its reader assertion test; no user project README changes.
solid_status: pass (documentation-only; no duplicated full Skill rule sets; README links to authoritative Skills)
spec_version: REQ-PM-OPT-001 / v0.3 / confirmed 2026-12-03
```

测试先行：新增 `tests/project-management-readme.test.js` 后、修改 README 前运行 `npm test -- --runTestsByPath tests/project-management-readme.test.js`，2 tests 均失败：旧 README 没有项目模式/仓库概览且残留 Doc Context、CLI、T-010 文案，证明未满足读者入口验收。

实现后验证：同一 Jest 命令 1 suite、2 tests 通过；`npm run validate:links` 退出码 0（118 Markdown files）；针对 README 搜索旧 Skill、CLI aliases 和 T-010 用法无命中；`git diff --check` 退出码 0（CRLF→LF 提示）。

AI review：`firmware-engineer` 独立审查未发现阻断项，确认 README 面向人类读者、模式/职责准确、安装和验证入口有效，旧用法清除，且声明插件加载/更新不触碰项目数据。

验收：README 说明项目用途、新旧项目模式、主要能力、仓库结构、安装与开发验证入口，并链接到真实 Skills、模板仓库和清理契约；未复制 Skills 全文、未生成全量目录索引、未修改任何用户项目 README。当前变更集仅有插件 README、该 README 断言测试及执行记录。

#### 失败处理与回滚

- 失败现象：README 仍承诺旧 CLI，或扩写成全量文件索引。
- 定位顺序：核对现行 Skills/manifest → 对照 Spec G-09 → link validator。
- 重试/降级：保留有用项目简介，精简重复内容并改用详细文档链接。
- 回滚：回退 README 范围内变更。
- 回传条件：README scope 或用户项目 README 自动改写需求发生变化时回传### T-010：在隔### T-010：在隔离目录验收模板生成与最小工程输出

| 字段 | 内容 |
|---|---|
| order | 10 |
| parallel_group | none |
| source_plan_ids | P-09；Plan V-08 |
| source_spec_ids | V-01、V-04、V-06、V-07、V-08；Spec §6.1、§7.2 |
| owner_agent | embedded-lead |
| support_agents | firmware-engineer、verification-engineer |
| owner_skill | embedded-project-scaffold |
| supporting_skills | embedded-minimal-project-builder、them-verification:tools-verification |
| allocation_evidence | `plan.md` Plan V-08 要求 locked revision/local override 的隔离生成与结构校验；Spec §6.1 要求最小工程与验证证据。 |
| confidence | user-confirmed（模板来源）/unverified（工具链可用性按主机实证） |
| status | pass |

#### 目标

在 OS 临时目录中验证 Builder 与 Scaffold 的说明可以产出符合模板映射的产品仓库和最小固件工程，不触碰模板源仓库或用户项目。

#### 范围

- 包含：按指定 revision checkout/copy 模板到临时目录；验证产品目录、框架分层、版本来源记录和构建入口；工具链存在时按 documented command build。
- 不包含：修改模板源、任何真实产品/固件仓库；烧录、目标板操作或宣称硬件验证。
- 文件范围：验证期间只写 OS temp；如发现插件 Skill 内容缺陷，停止并回传对应 T-003/T-004，不在本验收任务悄悄修正文档。
- 所属层：隔离主机级端到端验证。

#### 前置条件与依赖

- 前置任务：T-003、T-004、T-008、T-009。
- 外部前提：模板版本明确；获取方式为用户提供 local path override 或按批准 URL checkout，不对模板执行写操作；构建环境只检测、不自动安装。
- 依赖证据：Spec F-09/F-10、G-03、R-03；Plan V-08；相关项目脚手架文档。

#### 执行步骤

1. 记录源 URL、branch/commit，并在 OS temp 建立工作副本。
2. 按 Builder 流程建立临时产品仓库，校验模板目录结构和产品/固件边界。
3. 按 Scaffold 流程从锁定框架副本创建最小工程，检查五层映射、构建入口和来源记录。
4. 若兼容 toolchain 已安装，运行该工程实际构建命令；缺失时记录阻塞及静态检查结果，不将构建验收标为通过。
5. 清理本任务创建的 temp 数据，不操作任何项目根以外目标。

#### 输出物

- 文件：无永久源文件；仅允许 T-003/T-004 明确规定的输出。
- 中间产物：临时结构清单、revision 记录、构建/阻塞证据。

#### 约束边界

- 接口和依赖：以锁定模板真实文件树为准，不从 README 推断额外 API。
- 资源与生命周期：不安装 SDK/编译器；临时数据任务结束后清理。
- 并发、ISR、DMA：如固件模板构建涉及此类约束，仅记录，不作未验证声明。
- 内存和生成边界：所有生成文件限制于隔离 temp root。

#### 验证

| 字段 | 内容 |
|---|---|
| 证据等级 | host/build（按实测分开报告） |
| 命令或条件 | cwd=OS temp 下生成工程；执行 Builder/Scaffold 文档规定的结构检查与实际 build command；工具缺失时运行可用静态检查 |
| 预期结果 | 产品仓库和固件工程目录符合所锁 revision；模板来源记录完整；有确定构建入口；build 通过，或缺工具链时将 build 标成 blocked。 |
| 产物位置 | 临时验证报告放置于 `C:\Users\SHUAIT~1\AppData\Local\Temp\REQ-PM-OPT-001\`；若该目录需创建，必须只存审计记录，不存模板源/用户工程副本。 |
| 当前状态 | pass |

#### T-010 执行分配与验收记录

```text
allocation_id: T-010-20261203T1945+0800
primary_agent: embedded-lead
support_agents: firmware-engineer (read-only template acceptance review), verification-engineer (static/build evidence)
primary_implementation_skill: embedded-project-scaffold (template validation only; no hardware-specific generation)
supporting_skills: embedded-minimal-project-builder, them-verification:tools-verification
allocation_basis: Plan V-08 / P-09; Task T-010; user-confirmed template URLs; Scaffold clarification gate and actual locked template trees.
scope_boundary: Read-only clone/copy and static checks in OS temp; no source-template/user-project writes, no SDK/toolchain installation, no invented MCU/board target.
solid_status: not_applicable (validation-only; no project source implementation)
spec_version: REQ-PM-OPT-001 / v0.3 / confirmed 2026-12-03
```

测试先行/初始状态：cwd=`C:\Users\shuaitan2\Desktop\mcu-workbench-host_ai\codex\plugin-split\artifacts\public-repositories\staging\them-project-management`；开始前指定审计目录 `C:\Users\shuaitan2\AppData\Local\Temp\REQ-PM-OPT-001\` 不存在，无本任务模板 checkout/report 证据；只读 `git ls-remote` 确认两个来源可访问并返回当前分支提交。按用户 URL 锁定 revision 后再执行树检查和静态验收。

结果：`embedded-product-project@master/f639e5c34af65f2f24e816ffbf4553ec45feadc8` 隔离副本的 9 个预期产品分类目录全部存在；产品模板检查通过。`embedded_framework@main/91a38310a6fd778f4317326129aaf24a02984468` 仅有 `.zed`、`00_Docs`、`03_Platform`、`04_Impl`、`cmake` 根目录；README 声明的 `00_Config`、`01_App`、`02_Service`、`05_Vendor`、`06_Toolchain`、`99_Utils` 缺失。锁定树仅 25 个文件，没有根 build entry、startup/vector source 或 linker script；两个 CMake toolchain files 不构成工程 build target。

验证：`node skills/embedded-project-scaffold/scripts/check_scaffold.mjs <firmware-output>` 退出码 1：25 files、3 sources、0 startup、0 linker、0 build entry；另报 `platform_type.h` 的 `board_types.h` include 无法解析（文件位于 `04_Impl/impl_board/`，但无构建配置证明 include 路径）。`detect_environment.mjs` 退出码 0、Windows x64、`found={}`；本机无 compiler/build/flash/debug tools。没有具体 MCU/SoC、板卡、bring-up 目标或项目身份，按 Scaffold clarification gate 不生成硬件/启动/链接配置。完整证据见 `%LOCALAPPDATA%\Temp\REQ-PM-OPT-001\T-010-template-validation.md`。

AI review：`firmware-engineer` 独立只读复核确认固件最小工程验收应 blocked；缺少 build target/build entry 是模板缺项，不可单以工具链缺失解释；需补全/更换模板或正式修改 Plan 后重做。未改模板或本仓库验收标准。

阻塞与临时数据：当前 Plan V-08 要求实际固件目录映射和明确 build entry；现有模板事实不满足，不得标 pass。生成的 checkout/copy 位于 `C:\Users\SHUAIT~1\AppData\Local\Temp\REQ-PM-OPT-001-T010-20261203-1945\`；递归清理命令被主机自动安全策略拒绝，未尝试替代删除方法，故副本仍在 OS temp，模板源和用户项目未触碰。审计目录仅保存报告。任务需待框架模板更新或 Plan 经正式修订后重跑。

用户补充路径复核：`C:\Users\shuaitan2\Desktop\12-1-device-ops-binding` 是既有 STM32F411CEUx / EC-S100-SmartWatch 工程实例，含 Keil `.uvprojx`、startup 汇编、`.sct` 和 App/Service/Platform/Impl/Vendor 等目录，但根目录没有 `.git`，因此不是有 branch/commit 的 framework template checkout。快捷方式定位 Keil µVision 5.43.1.0；将该工程复制到 `%TEMP%\REQ-PM-OPT-001-T010-LocalProject-20261204\` 后直接使用 UV4 build，日志显示 0 errors/2 warnings、17 秒、生成 AXF/HEX/MAP；两条 warning 为 ARMCC `#188-D` 枚举类型混用，位置 `service_log.c:75` 和 `service_diagnosis.c:82`。build-keil runner 因插件缓存缺失 `tool_config.py` 未启动，故本次使用其声明的 UV4 参数在临时副本构建。源目录无写入。该结果证明这个特定工程实例能构建，但不满足模板 branch/commit 和可复用框架来源要求；它可作为旧项目接手只读样例，是否采用待用户确认。详见临时验收报告。

#### T-010 继续验收记录（2026-12-04）

```text
allocation_id: T-010-20261204T-continuation
source_override: https://github.com/shuai-yemao/embedded_framework
branch: codex/12-1-device-ops-binding
commit: c7e37d72e2a620692322acb11d1f077d19188972
product_template_commit: embedded-product-project@master/f639e5c34af65f2f24e816ffbf4553ec45feadc8
validation_root: %LOCALAPPDATA%\Temp\REQ-PM-OPT-001-T010-20261204-Retry\
report: %LOCALAPPDATA%\Temp\REQ-PM-OPT-001\T-010-template-validation-retry-20261204.md
```

用户将既有 STM32 工程提交并推送到 `embedded_framework` 的新分支后，明确要求继续 T-010 验收。本轮把该锁定分支作为框架本地覆盖：产品模板和固件工程分别在 OS 临时目录导出；产品模板 9 个分类目录及 README 均存在；固件输出包含 App/Service/Platform/Impl/Vendor 五层、Keil `.uvprojx`、startup 和 `.sct` 链接文件，来源记录写入临时输出。

在固件临时输出执行 Keil clean rebuild：日志为 `0 Error(s), 2 Warning(s)`，生成 AXF/HEX。两条 ARMCC #188-D enum 初始化警告保留为已知非阻塞项。UV4 进程返回码为 1，构建日志与产物用于结果判定。`check_scaffold.mjs` 退出码 1，能识别启动/链接/构建入口，但因不解析 Keil `.uvprojx` 的 IncludePath/条件编译而给出 quoted include 告警；该限制已明确记录。Keil 构建器脚本因缺少 `tool_config.py` 和 `profile_store.py` 不能运行，故按 Skill 文档指定的 UV4 命令直接构建。完整证据见上述临时审计报告。

本轮实际树与旧框架 README/通用目录意图存在差异：所选分支没有根 README，并使用 `03_Config`、`MDK-ARM` 及 Cube 生成的 `Core/Drivers/Middlewares`。验收以锁定 revision 的实际树为准，记录这些差异；本结论证明该 revision 的板级固件工程可构建，不声称它是芯片无关的通用框架，也不包含实板/烧录验证。T-010 的结构映射、版本记录和主机构建条件已通过。用户于 2026-12-04 确认手动删除临时目录，助手复核该目录不存在；清理项关闭，Spec/Plan 验收标准未修改。

#### 失败处理与回滚

- 失败现象：结构映射失败、来源 revision 无法确定、构建命令不可复现或临时目录越界。
- 定位顺序：锁定版本/目录 → Skill 路由/拷贝命令 → 结构检查 → build environment。
- 重试/降级：只允许在 OS temp 重试；工具链不存在则保留 blocked build 结论，不声称 build-ready。
- 回滚：删除本任务创建的 temp 文件和临时 clone；绝不清理模板源或用户项目。
- 回传条件：模板结构与 Spec/Plan 预期不符时回传 workflow-integration-plan；不修改 Plan 验收标准。
 Plan 验收标准。
汇总

| task_id | 验收项 | 证据等级 | 命令/条件 | 预期结果 | 产物 | 状态 |
|---|---|---|---|---|---|---|
| T-001 | 文档规则、索引与 README 政策一致 | static | `node scripts/validate-links.js` + Spec §7 审查 | unique owners；README 不自动改写 | Governance Skill | pass |
| T-002 | 新旧项目路由和门禁完整 | static | `node scripts/validate-links.js` + 四类门禁场景审查 | 路由无空档；未确认不放行 | Workflow Skill | pass |
| T-003 | 产品仓库模板规则准确 | static | `node scripts/validate-links.js` + URL/local/revision 检查 | 默认来源及覆盖记录明确 | Builder docs | pass |
| T-004 | 固件模板映射和验证入口准确 | static/host | link validator + scaffold fixture 检查 | 不假设模板未证实结构 | Scaffold docs | pass |
| T-005 | 公共规范各有唯一 owner | static | Spec §7.1 对照与 link validation | 无重复权威 | Skill diff | pass |
| T-006 | cleanup 安全契约 | host | `npm test -- --runTestsByPath tests/project-management-cleanup.test.js` | dry-run 不变；apply 限定删除；链接越界拒绝；JSON/退出码稳定 | test results | pass |
| T-007 | Doc Context 退役完整 | static/host | active-surface rg + targeted tests | 无活跃入口残留；历史文档可保留记录 | reference inventory | pass |
| T-008 | 插件注册和投影一致 | host | manifests/link validators + targeted Jest tests | 新 Skill 注册有效、旧 Skill 权限/aliases 移除 | command results | pass |
| T-009 | README 快速概览验收 | static | README 审查 + link validator | 面向读者、链接准确、旧命令退役 | README | pass |
| T-010 | 临时模板工程端到端结构/构建入口 | host/build | locked template copy + scaffold structure check/build | 结构符合、revision 记录、build pass 或明确 blocked | temp evidence | pass |

任务级测试只证明单 Task 局部完成，不替代最终 Verify。最终 Verify 在 T-001 至 T-010 完成后执行，结果及 Spec/Plan 验收追溯矩阵见本文“Final Verify 与 Review”章节。

## 6. 阻塞与未验证项

| ID | 类型 | 内容 | 影响任务 | 证据/补证动作 | 状态 |
|---|---|---|---|---|---|
| U-01 | 已解决（范围变更） | 用户选择将防护范围收窄到可由 Node `lstat`/规范化路径证明的名称代理 symlink/junction；非名称代理 reparse tag 不在工具承诺中。 | T-006、T-007 | Spec/Plan 已更新为 v0.3；T-006 继续验证并实现该范围。 | closed |
| U-02 | 已验证（范围限定） | 主机 Keil µVision 5.43.1.0 与 ARMCC 5.06 update 7 可用；指定 `embedded_framework` 分支临时副本 clean build 日志 0 errors、2 warnings，并生成 AXF/HEX。 | T-010 | retry report 记录来源 revision、构建日志、告警及静态检查器限制。 | closed |
| U-03 | 已接受风险 | Node 路径校验与递归删除之间存在可复现的并发祖先替换竞态。用户接受单写者、apply 期间无并发项目树路径修改的运行前提；工具输出此条件，无法保证时不得 apply。 | T-006、T-007 | Spec/Plan v0.3 与 CLI `apply_precondition` 已记录；按此限制验收。 | accepted |
| B-01 | 阻塞 | none；原 U-03 风险已由用户确认运行前提处理。 | none | 按依赖顺序继续；若调用者不能确保单写者前提，停止该次 apply。 | closed |
| U-04 | 已解决（指定 revision） | 用户推送的 `codex/12-1-device-ops-binding` 分支提供可锁定 commit、五层目录及 Keil 构建入口；本轮按实际目录树映射验收。模板根 README 缺失及目录命名差异已记录，不声称为芯片无关模板。 | T-010 | `%LOCALAPPDATA%\Temp\REQ-PM-OPT-001\T-010-template-validation-retry-20261204.md`；构建日志 0 errors/2 warnings。 | closed |
| B-02 | 已解除阻塞 | 用户提供的版本化 `embedded_framework` 分支满足模板来源、五层输出、构建入口和主机 clean build 条件。 | T-010 | T-010 retry report；模板/构建阻塞已解除。 | closed |
| B-03 | 已解除阻塞 | T-010 临时验证目录曾因主机安全审查拒绝清理而保留；用户确认已手动删除。 | T-010 | 用户确认删除后复核 `Test-Path` 为 False；审计报告仍保留。 | closed |

## 7. 下游交接

- 需求/约束输入：`C:\Users\shuaitan2\Desktop\mcu-workbench-host_ai\codex\plugin-split\artifacts\public-repositories\staging\them-project-management\00_Docs\04_需求文档\spec.md`
- 实施路线输入：`C:\Users\shuaitan2\Desktop\mcu-workbench-host_ai\codex\plugin-split\artifacts\public-repositories\staging\them-project-management\00_Docs\04_需求文档\plan.md`
- 任务清单：`C:\Users\shuaitan2\Desktop\mcu-workbench-host_ai\codex\plugin-split\artifacts\public-repositories\staging\them-project-management\00_Docs\04_需求文档\task.md`
- 阶段级 Agent/Skill 基线：Plan §8A；每项任务明确 owner/support agent 和 Skill。
- 执行规则：先执行 T-001 → T-002；T-003 与 T-004 可作为 G-templates 并行组但一次只修改一个 Task；之后按 T-005 → T-006 → T-007 → T-008 → T-009 → T-010 顺序执行，不得跳过依赖。
- 代码完成后：先完成最终 Verify，再交 `workflow-final-review` 审查 `spec.md`、`plan.md`、`task.md`、运行记录和最终 diff。
- 新事实回传：影响范围/验收时回 `workflow-review-gate`；只影响实现顺序时回 `workflow-integration-plan`。

## 8. Final Verify 与 Review（2026-12-04）

### 8.1 Plan 验收结果

Plan V-01 至 V-09 已逐项映射证据并更新为 `pass`。结果记录在 `plan.md` §11；Spec V-09 为 Spec 阶段范围约束，实施阶段对应 Plan V-09。

| Plan ID | 结果 | 证据/说明 |
|---|---|---|
| V-01 | pass | Workflow `project-modes.md`、`stage-gates.md`；覆盖需求/架构/写入与 Git/硬件四类门禁。 |
| V-02 | pass | Spec §7.1 与 Governance、Team Sync、Coding Standard、Guardrails、Intake、Change Report 权威产物对照。 |
| V-03—V-05 | pass | `tests/project-management-cleanup.test.js`；全量 Jest 20/20。合同受限于 Node 可证明名称代理链接和用户接受的单写者 apply 假设。 |
| V-06 | pass | `npm run validate:manifests`、`npm run validate:links`；活跃入口搜索无 Doc Context CLI/runtime 使用。 |
| V-07 | pass | `npm test` 20/20；`npm run validate`（13 Skills、0 shared snapshots）。 |
| V-08 | pass | T-010 retry report：锁定模板来源、隔离输出、Keil 日志 0 errors/2 warnings 并生成 AXF/HEX。`check_scaffold.mjs` 对 Keil IncludePath 的限制及 build runner 缓存依赖缺失均已注明；未做实板验证。 |
| V-09 | pass | `git diff --check` 与最终文件范围审阅；变更限于本插件仓库批准范围，未改模板仓库或用户项目。 |

### 8.2 Spec 追溯

| Spec ID | 实施阶段映射 | 结果 |
|---|---|---|
| V-01 | Plan V-01；Workflow 两模式和阶段门禁 | pass |
| V-02 | Plan V-08；产品/固件模板规则、版本证据和 T-010 | pass，限制见 T-010 报告 |
| V-03 | Plan V-02；规范权威矩阵和 Governance/规范 Skills | pass |
| V-04 | Plan V-03；cleanup 默认 dry-run 测试 | pass |
| V-05 | Plan V-04；限定目标 apply 测试 | pass |
| V-06 | Plan V-05；非法路径、链接拒绝、单写者契约测试 | pass，范围限制见 Spec/Plan §9 |
| V-07 | Plan V-06、V-07；manifests/catalog/active-surface 与全量验证 | pass |
| V-08 | Plan V-06；插件内 active caller 和可执行入口盘点 | pass |
| V-09 | Plan V-09；Spec 阶段约束不适用于实施交付，转为范围约束核对 | pass |

### 8.3 命令与质量结果

| 检查 | 结果 | 记录 |
|---|---|---|
| `npm test` | pass | 5 suites、20 tests。 |
| `npm run validate` | pass | 13 Skills、0 shared snapshots。 |
| `npm run validate:manifests` | pass | manifests 校验通过。 |
| `npm run validate:links` | pass | 118 Markdown 文件通过。 |
| `git diff --check` | pass | 仅报告现有文件换行符 CRLF→LF 提示，无空白错误。 |
| JavaScript syntax | pass | 6 个改动/新增 JS 文件 `node --check` 通过。 |
| active-surface retired API search | pass | README、package、manifests、Skills 活跃面无旧 Doc Context API/alias 引用；治理文档和负向测试中的历史字符串不属于活跃调用。 |
| 新增文件 whitespace | pass | 15 个未跟踪文件无行尾空格。 |
| `tools-quality` 适用性 | pass with N/A | 插件实现为 Node.js/Markdown/JSON；无 C/C++ 变更或已配置 TS/lint 项目。C/C++ 专用质量门禁不适用；Node 语法、Jest 与仓库校验已执行。SOLID：SRP/DIP 通过代码审阅；OCP/LSP/ISP 对固定 CLI whitelist 无适用接口。 |

### 8.4 最终 Review 结论

- 范围：实现和文档均位于批准的 `them-project-management` 插件仓库路径；无模板仓库、用户项目或临时验证目录残留。T-010 临时目录由用户确认删除并经 `Test-Path` 复核不存在。
- Spec/Plan：上述验收项均映射到实现或验证证据；没有将推断或未验证硬件行为写成通过。
- 限制：T-010 两条 ARMCC #188-D warning 保留；UV4 子进程返回码为 1，依据其构建日志的 0 errors 和 AXF/HEX 产物判定主机构建通过；插件 build runner 因缓存缺少 `tool_config.py`、`profile_store.py` 未能运行；`check_scaffold.mjs` 不解析 Keil `.uvprojx` IncludePath/条件编译；无实板/烧录验证。cleanup 工具的 apply 采用用户接受的单写者运行假设，且只承诺防护可证明的名称代理链接。
- Review 执行方式：本会话没有调用独立 Review Agent；按 `workflow-final-review` 的 fallback，由主执行者完整检查 Spec、Plan、Task、差异、Active surfaces 和验证证据，不将其表述为独立复核。
- 结论：**通过**。Spec/Plan/Task 范围内无阻塞项；已记录的限制不改变本次验收结论。
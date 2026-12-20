# THEM Project Management 插件优化实施计划

## 1. 元数据与状态

| 字段 | 内容 |
|---|---|
| request_id | REQ-PM-OPT-001 |
| 生成时间 | 2026-12-03T18:44:08+08:00 |
| 计划版本 | v0.3 |
| 计划状态 | approved |
| 项目路径 | `C:\Users\shuaitan2\Desktop\mcu-workbench-host_ai\codex\plugin-split\artifacts\public-repositories\staging\them-project-management` |
| 分支/提交 | `develop` / `138ab91610a881dba093f846923bc629f6774991` |
| 输入 Spec | `00_Docs/04_需求文档/spec.md`，REQ-PM-OPT-001，full + versioned |
| 输入 Review-Package | Spec 第 1–4 节（工程现状、文件清单、生成约束、验收清单） |
| Spec 力度 | full |
| 风险叠加门禁 | versioned |
| 用户初始方案 | 新项目/旧项目两种流程；增加项目流程与治理 Skills；整合公共规范；退役 Doc Context；增加按项目清理工具。 |
| 优化后方案 | 按职责与依赖分阶段实施；先建立新 Skill 和安全清理能力，再退役旧 runtime；最后同步宿主投影并做全量验证。 |
| 备选方案 | none |
| 方案确认人 | user（本路线依据用户确认及本轮补充） |
| 用户审查状态 | approved |
| 用户补充安全决策 | 2026-12-03：清理工具防护范围收窄到可证明的名称代理链接（Node `lstat` 可识别的 symlink/junction）；不承诺检测任意非名称代理 reparse tag。`--apply` 采用单写者运行假设，运行期间不允许其他进程修改或替换项目树路径组件。 |
| 方案审查结论 | 通过 |
| 时限目标 | large: 40 min wall clock（实施阶段目标，不含用户等待） |
| 计时开始 | 2026-12-03T18:44:08+08:00 |
| 最迟交付 | 2026-12-03T19:24:08+08:00 |

## 2. 一句话说明

- 要解决的问题：插件缺少统一的新旧项目工作流和正式文档治理能力，Doc Context Skill/runtime 与目标职责不匹配。
- 计划做什么：新增工作流入口与项目治理 Skills，完善新旧项目流程和公共规范，提供逐项目旧数据清理工具，并在替代能力就绪后退役 Doc Context。
- 明确不做什么：不修改模板仓库、them-workflow、根仓库或用户业务项目；不迁移旧 Doc Context 数据；不自动操作用户项目。
- 预期结果：插件目录、Skill catalog、CLI、README、manifests、测试与校验一致，项目使用者能按新旧项目流程执行并明确文档/代码规范责任。

## 3. 输入依据与工程事实

| ID | 事实或约束 | 证据（文件/配置/命令） | 可信等级 | 对计划的影响 |
|---|---|---|---|---|
| F-01 | 插件注册 12 个 Skills，其中有 `workflow-document-context`。 | `skill-map.json`；`tests/project-management-catalog.test.js` | confirmed | 新增两个 Skills 时同步 catalog、投影和测试。 |
| F-02 | Doc Context 有独立 runtime/CLI 和 8 个 npm aliases。 | `scripts/document-context-api.js`；`lib/document-context*.js`；`package.json` | confirmed | 退役需覆盖 API、存储、README 管理、别名和专用测试。 |
| F-03 | README 将插件介绍为团队协作/文档上下文工具，并记载旧 CLI 和 T-010 兼容说法。 | `README.md` | confirmed | 改写为读者快速了解项目的项目概览；删除失效命令和未经核实的迁移陈述。 |
| F-04 | Team Sync、Intake、Coding Standard、Guardrails、Change Report 分别拥有不同权威产物。 | 各 Skill 的 `SKILL.md` 与 references | confirmed | 新治理规范只定义正式项目文档治理，不复制其他 Skills 的权威内容。 |
| F-05 | 用户提供产品项目模板与固件框架仓库作为新项目默认来源。 | Spec F-09/F-10 与模板 README | user-confirmed | Builder/Scaffold 记录 URL、本地覆盖和实际分支/提交。 |
| F-06 | 清理只针对单个显式项目根目录；dry-run 默认，显式 apply 才删除两类 Doc Context 路径。 | Spec G-08、G-10、第 8 节 | user-confirmed | 清理工具单独实现并测试路径约束和失败情形。 |
| F-07 | README 是给用户/读者快速了解项目内容的入口。 | 用户本轮明确补充 | user-confirmed | README 保留项目画像、主要组成、重要入口和详细文档链接，不作长索引或状态库。 |
| F-08 | 用户确认没有其他调用者。 | 用户本轮明确补充 | user-confirmed | 不将外部调用者核验列为退役阻塞；插件内调用关系仍需核验。 |
| F-09 | 基线为 `develop @ 138ab91610a881dba093f846923bc629f6774991`，当前仅有 Spec 未跟踪。 | `git status --short --branch`、`git rev-parse HEAD` | confirmed | 计划变更以此提交为比较基线；不覆盖 Spec。 |

## 4. 用户方案与备选取舍

### 选定方案：优化后的用户方案

- 适用场景：插件内部跨 Skill、CLI、manifest、文档和测试的职责调整。
- 做什么：先建设替代 Skill/规范和清理工具，再移除旧 Doc Context 能力，并集中同步注册与文档。
- 主要改动：`skills/`、`lib/`、`scripts/`、`tests/`、`package.json`、`skill-map.json`、插件 manifests 与 README。
- 优点：职责先建立再退役；依赖易审查；清理工具有独立安全验证；新旧项目能力共享治理规范。
- 缺点：涉及多处目录和宿主集成，必须维护 catalog/manifests/tests 一致性。
- 成本：中高；包含 Skill 内容设计、Node.js 清理工具和插件集成验证。
- 风险：清理越界、遗漏旧 CLI 引用、Skill 责任重叠、投影不同步。
- 验收方式：分别追踪 Spec V-01 至 V-09 与 Plan V-01 至 V-09；执行单元测试、manifest/link 校验、Skill 路由/边界评审及清理安全测试。
- 回滚方式：按计划范围分阶段提交；如新入口未替代旧职责，回退对应实现切片，不对用户项目数据做批量恢复或修改。

### 用户选择

```text
selected_option: optimized-user-plan
decision_owner: user
decision_rationale: 用户要求优化插件，并确认新旧项目模式、规范层、按项目清理以及 README 的读者快速了解用途。
rejected_option: none
new_constraints: 仅改插件仓库；无其他调用者；用户项目旧数据按项目显式删除，不迁移。
```

## 5. 选定方案概览

- 选定方案：优化后的用户方案。
- 选定原因：保留用户选定的职责边界和数据处理方式，并按实现依赖把替代能力置于旧能力退役之前。
- 与 `spec.md` 的一致性：不扩大仓库范围；无数据迁移；清理工具必须逐项目显式执行；旧项目不默认重建或全仓格式化。
- 施工边界：当前插件的 Skills、Node.js runtime/CLI、清理工具、catalog/manifests、README、测试及校验脚本。
- 非目标：模板仓库、根仓库、them-workflow、用户固件/产品仓库；任何项目级清理执行。
- 主要风险：清理工具路径安全；Skill 和 runtime 旧引用残留；宿主 projection 不一致；README 被扩写为索引库。

## 6. 分层、调用链与接口边界

```text
用户目标
  → embedded-project-workflow（识别模式、阶段门禁、Skill 路由）
      → embedded-project-governance（正式文档规则与索引）
      → 需求/架构/模板 Skills（按新旧模式调用）
      → Team Sync / Coding Standard / Guardrails / Intake / Change Report
  → 目标工程的项目文档与工程产物

清理调用：用户显式命令 → 参数校验 → 单项目路径解析 → dry-run 清单或 --apply 删除
```

- 目标调用链：统一入口只负责路由和门禁；Governance 负责正式文档 taxonomy/格式/索引/README 快速概览；领域 Skills 写入各自权威文件。
- 各层职责：Skills 描述流程/规范；Node CLI 仅承担明确的、可重复验证的单项目清理操作；manifests/catalog 将规范 Skill 发布给宿主。
- 允许依赖：统一入口可调用治理与领域 Skills；治理可链接 Team Sync、Coding Standard、Guardrails 等文件；清理 CLI 只调用路径校验与受限删除逻辑，不依赖待退役的 Doc Context runtime。
- 禁止依赖：Workflow 不复制文档/代码规范；Governance 不接管 `.ai/` 状态或代码规范；清理工具不得全盘发现项目、自动执行或处理 README。
- 接口输入、输出和所有权：清理工具输入为一个绝对 `--project-root` 和可选 `--apply`；输出 JSON 形状为 `{ "project_root": "<canonical path>", "mode": "dry-run|apply", "apply_precondition": "single-writer/no concurrent path mutation", "targets": [{ "path": "<fixed target>", "status": "would_delete|deleted|not_found|blocked|error" }], "errors": [], "applied": false }`。每次输出 apply 前提；调用者无法确保前提时不得执行 `--apply`。退出码固定为 `0`（成功或目标不存在）、`2`（参数/用法错误）、`1`（路径安全校验或任一目标操作失败，包含部分 apply）；失败时仍输出逐目标结果，不回滚已完成删除。
- 阻塞、线程安全和可重入性：CLI 单次同步文件操作；沿项目根、祖先与每个目标组件以 `lstat().isSymbolicLink()` 拒绝可证明的名称代理链接（symlink/junction），并比较规范化 lexical/canonical paths；目标必须 strict-contained 于 canonical root。无法解析或校验出错时 fail-closed。任意非名称代理 reparse tag 不属于工具防护承诺。由于 Node 路径 API 不能原子绑定预检与递归删除，`--apply` 明确假设单写者且运行期间无其他进程修改、重命名、替换或创建目标根/路径组件；不能保证该前提时不得运行 `--apply`。重复运行应安全且不删除范围外文件。

## 7. 文件施工顺序

| ID | 阶段 | 动作 | 文件或目录 | 所属层 | 施工内容与理由 | 责任 Skill | 前置条件 | 生成/覆盖边界 | 状态 |
|---|---|---|---|---|---|---|---|---|---|
| P-01 | 1 | 新增 | `skills/embedded-project-governance/` | 规范层 | 建立文档类型、元数据、位置映射、索引、README 快速概览、旧项目审计和清理工具说明。 | `embedded-project-governance`（新增） | Plan 批准；逐条映射 Spec | 只新增该 Skill 的内容与脚本；不操作项目仓库 | ready |
| P-02 | 2 | 新增 | `skills/embedded-project-workflow/` | 流程层 | 规定新旧项目识别、阶段输入输出、关键门禁与 Skills 交接；明确需求/验收基线、影响硬件资源或层次/公共接口/验证方式的架构决策、项目文件写入/Git 初始化及硬件操作前的确认责任人和阻断条件。 | `embedded-project-workflow`（新增） | P-01职责边界评审；Spec §6 | 只新增入口与流程引用，不复制其他 Skill 规范 | ready |
| P-03 | 3 | 修改 | `skills/embedded-minimal-project-builder/`、`skills/embedded-project-scaffold/` | 项目初始化 | 分别接入产品仓库模板与固件框架；来源 URL/local override/分支提交记录；在目标路径/操作范围确认后才复制或写入，在 Git 初始化和硬件操作前执行对应门禁。 | 各自现有 Skill | P-02流程确认；读取模板证据 | 不改外部模板；不静默覆盖目标文件 | ready |
| P-04 | 4 | 修改 | Team Sync、Coding Standard、Guardrails、Intake、Change Report 及需求 Skills | 公共规范层 | 统一权威产物、互相链接、旧项目保守策略与新项目交接规则。 | 各自现有 Skill | P-01/P-02 | 不复制或改变已有权威产物格式，除 Spec 明确要求外 | ready |
| P-05 | 5 | 新增 | `skills/embedded-project-governance/scripts/cleanup-legacy-doc-context.js` 与测试 | 清理工具 | 实现单项目 dry-run/显式 apply、限定删除目标、拒绝可证明的名称代理链接、稳定逐目标 JSON 结果和退出码。调用：`node skills/embedded-project-governance/scripts/cleanup-legacy-doc-context.js --project-root <absolute-path> [--apply]`；输出 `project_root`、`mode`、`apply_precondition`、两项 `targets` 状态、`errors`、`applied`；错误时非零退出。 | `embedded-project-governance`（新增） | P-01；用户批准的安全边界与单写者运行假设；Windows junction 与 canonical path 检测验证 | 仅处理命令指定项目中的两个固定目标；不依赖待删的 `lib/document-context*.js`；不承诺检测非名称代理 reparse tag | ready |
| P-06 | 6 | 删除/修改 | `skills/workflow-document-context/`、`lib/document-context*.js`、`scripts/document-context-api.js`、旧 npm aliases 与专用测试 | 退役层 | 新责任覆盖后移除旧 Skill/runtime/CLI；通用 `lib/contracts.js` 仅清除确认无用的专属代码。 | `workflow-task-execution`；项目维护者审查 | P-01 至 P-05完成；全仓引用盘点 | 仅删除 Doc Context 专属内容；不删除通用 contracts | ready |
| P-07 | 7 | 修改 | `skill-map.json`、`plugin.json`、`descriptor.json`、`package.json`、`.agents/plugins/marketplace.json`、`.cursor-plugin/marketplace.json`、Codex/Cursor manifests 及 catalog/plugin tests | 插件集成 | 注册两个新 Skill，移除旧 Skill 权限/描述/脚本注册和旧测试契约，保持宿主投影一致。 | 插件维护者 | P-01/P-02/P-06 | 仅更新本插件 canonical source/projection 与相关校验，不覆盖其他插件元数据 | ready |
| P-08 | 8 | 修改 | `README.md`、测试与验证脚本 | 文档/验证 | README 改为项目快速概览；移除旧 CLI/T-010 未证实表述；新增清理与 catalog 集成覆盖。 | 插件维护者 | P-05/P-06/P-07 | README 只保留读者需要的概览、入口和链接 | ready |
| P-09 | 9 | 验证 | 全仓目标文件 | 验收层 | 完成 Skill 责任评审、清理安全测试、manifests/links/projection 和回归测试。 | `them-verification:tools-quality`（质量规则参考）；项目测试脚本 | P-01 至 P-08 | 只运行仓库验证，不触碰用户项目 | ready |

## 8. 阶段计划与交接

| 阶段 | 目标 | 输入 | 输出 | 完成条件 | 交接对象 |
|---|---|---|---|---|---|
| 1. 治理规范 | 定义正式项目文档与 README 入口职责 | Spec §7、现有 Skills | Governance Skill 与文档规范 | 每种产物有唯一权威者；README 定位清楚 | Workflow Skill |
| 2. 流程入口 | 统一新旧项目路由和阶段门禁 | Spec §6、阶段表 | Workflow Skill | 明确并通过场景评审：需求基线/验收未确认时阻断架构/实现交接；架构变更影响硬件资源、层次、公共接口或验证方式时先确认；复制/写入项目前确认目标与范围；Git 初始化前确认仓库路径；硬件操作前确认设备与操作范围 | Builder/Scaffold/领域 Skills |
| 3. 模板接入与规范联动 | 形成新项目资料/工程路径及旧项目保守接手方式 | 模板 URL、本地路径策略、现有规范 Skills | Builder/Scaffold 与公共 Skills 更新 | 记录实际模板 revision；旧项目不自动重建/格式化 | 清理工具阶段 |
| 4. 旧数据清理工具 | 可审计地逐项目清理旧数据 | 固定删除目标、用户确认的名称代理链接安全边界 | cleanup tool、usage、tests | dry-run 不改文件；apply 只删除允许目标；可证明的 symlink/junction 越界被拒绝；任一不确定路径 fail-closed | Doc Context 退役 |
| 5. 退役与插件集成 | 删除旧运行时并同步宿主注册/README | 新替代能力通过检查 | manifests/catalog/docs/tests 一致 | 无失效命令、旧 Skill 引用或投影漂移 | 全仓 Verify |
| 6. 最终 Verify | 证明 Spec 与 Plan 验收项通过 | 完整 diff、命令结果 | Spec V-01—V-09 与 Plan V-01—V-09 映射结果、未验证项列表 | 两组验收项逐项有结论；范围检查 Plan V-09 已通过；阻塞项如实列出 | `workflow-final-review` |

## 8A. 下游执行 Agent 与 Skill 基线

| 阶段/ID | 主 Agent | 协作 Agent | 主实现 Skill | 辅助 Skill | 分配理由与证据 | 状态 |
|---|---|---|---|---|---|---|
| P-01/P-02 | embedded-lead | system-architect | `embedded-project-governance`、`embedded-project-workflow`（本次新建） | `workflow-task-execution` | Spec §6–7 定义两 Skill 的新增职责；架构评审检查边界不重叠 | ready |
| P-03 | embedded-lead | firmware-engineer | `embedded-minimal-project-builder`、`embedded-project-scaffold` | `them-architecture:vendor-minimal-firmware`（仅按芯片/SDK适用）；`them-hardware:prd-to-hardware-solution`（可选外部） | Spec §6.1 与模板来源；固件框架和产品模板职责分离 | ready |
| P-04 | embedded-lead | system-architect | 对应现有 PM Skill | `workflow-task-execution` | 每个现有 Skill 保留自身权威产物，避免规范复制 | ready |
| P-05 | embedded-lead | verification-engineer | `embedded-project-governance`（新增 cleanup tool） | `them-verification:tools-quality` | Spec G-08 要求安全边界；路径操作和错误条件需专项覆盖 | ready |
| P-06/P-07/P-08 | embedded-lead | firmware-engineer | `workflow-task-execution`（编排）；对应仓库维护者实现 | `workflow-final-review` | 退役跨运行时、注册、文档、测试；须逐项核对残余引用 | ready |
| P-09 | embedded-lead | verification-engineer | 仓库 `npm test`、`npm run validate`、`npm run validate:manifests`、`npm run validate:links` | `them-verification:tools-quality`；`workflow-final-review` | 使用当前仓库已定义的验证入口，并审查完整 diff | ready |

来源核验：当前 host 已列出 `them-workflow`、`them-project-management`、`them-verification`、`them-architecture`、`them-hardware` Skills；执行分配前按 workflow 能力索引重新核验 Skill 文件和插件版本。新建的两个 Skill ID 在实施前尚不存在，属于本计划交付。

## 8B. 本地里程碑提交点

本计划已由用户批准。可按以下切片在本地提交；授权只覆盖列出的插件仓库路径，不含 push、merge、rebase、tag 或其他仓库。

| commit_id | 关联阶段/Task | 目标与实现功能 | 允许文件范围 | 触发条件 | 是否可能影响既有行为/接口 | 用户等待门禁 | 本地提交预授权 |
|---|---|---|---|---|---|---|---|
| C-01 | P-01/P-02 | 新增治理与流程 Skills | `skills/embedded-project-governance/**`、`skills/embedded-project-workflow/**` | 两 Skill 自审与责任边界评审通过 | 否 | not-required | 仅本地 commit |
| C-02 | P-03/P-04 | 模板接入和公共规范链接 | 表中 P-03/P-04 指定 Skill 路径 | 每组 Skills 内容校验通过 | 可能改变 Skill 路由描述 | wait-before-code（如改变现有用户可见行为或兼容接口） | 仅本地 commit |
| C-03 | P-05 | 单项目清理工具 | cleanup CLI、其测试与 Skill 文档 | dry-run/apply、名称代理 symlink/junction 安全测试通过 | 新增 CLI，无项目数据自动操作 | not-required | 仅本地 commit |
| C-04 | P-06 | 退役 Doc Context | `skills/workflow-document-context/**`、Doc Context runtime/CLI、专属测试与 aliases | 新能力通过验收；引用盘点无包内消费者 | 是，删除旧 Skill/CLI 接口 | wait-before-code | 仅本地 commit |
| C-05 | P-07/P-08/P-09 | 集成、文档与最终验证 | manifests、catalog、README、validation/tests | 全部目标检查通过并审阅 diff | 是，插件 catalog/README 改变 | wait-before-code（用户批准 Plan 后开始） | 仅本地 commit |

## 9. 资源、并发与生命周期约束

- 固件运行时资源：本任务不修改固件运行时代码，不适用。
- 清理工具生命周期：每次命令只接受单一绝对项目根；逐一检查根、祖先、`.mcu-workbench` 和目标组件，拒绝 `lstat().isSymbolicLink()` 可识别的 symlink/junction，并比较规范化路径以确认无名称重定向；resolved target 必须 strict-contained 于 canonical root。路径解析/检查错误一律 fail-closed。任意非名称代理 reparse tag 不属于本工具承诺。默认输出 dry-run 清单；只有 `--apply` 执行删除。
- JSON结果契约：`project_root` 为 canonical 根路径，`mode` 为 `dry-run`/`apply`，`targets` 固定列出两个允许目标及 `path/status`，`status` 为 `would_delete`、`deleted`、`not_found`、`blocked` 或 `error`；另含 `errors` 数组和布尔 `applied`。
- 退出码契约：`0` 表示成功或目标不存在；`2` 表示参数/用法错误；`1` 表示安全校验或任何目标操作失败，包括部分 apply。失败结果仍输出；不回滚已完成删除。
- 幂等：目标不存在时报告 `not_found`/无操作；部分删除失败时逐项报告，不扩大范围、不吞错误。
- 失败处理：dry-run 不写日志文件、不创建项目目录；安全校验失败不得执行任何删除。

## 10. 代码生成约束

| ID | 约束类别 | 必须遵守 | 禁止事项 | 证据 | 状态 |
|---|---|---|---|---|---|
| G-01 | Skill职责 | Workflow 只路由/门禁；Governance 只管理正式项目文档规则；已有 Skills 保持各自权威产物 | 同一权威数据由两个 Skills 同时维护 | Spec §7.1 | ready |
| G-02 | 新项目模板 | 产品资料与固件工程使用各自模板；URL 默认、本地路径可覆盖，记录分支/提交 | 修改外部模板或猜测模板内容 | Spec F-09/F-10、G-03 | ready |
| G-03 | README | README 服务读者快速了解项目，呈现项目简介、主要组成、关键入口及详文链接 | 将 README 扩展为文件目录全集、索引注册表或团队状态库 | 用户确认、Spec G-09 | ready |
| G-04 | 旧项目 | 先证据化扫描和审计，保留结构；格式/注释建议渐进处理 | 未经独立确认全仓格式化、模板重建、改写手写 README | Spec §6.2、§7.3 | ready |
| G-05 | 清理CLI | 单一绝对根目录；dry-run 默认；仅 `--apply` 删除固定两项；报告每项结果 | 批量/全盘发现、跟随越界链接、触碰其他 `.mcu-workbench` 数据或 README | Spec G-08、§8 | ready |
| G-06 | Doc Context退役 | 新能力先接管职责；删除 runtime/aliases/tests 前进行完整包内调用盘点 | 留下失效脚本、Skill 引用、manifest 投影或 README 用法 | Spec W-06/W-07 | ready |
| G-07 | 验证声明 | 区分静态/主机测试与目标工程验证；记录真实命令和结果 | 将计划中的检查说成已通过；声称完成了硬件验证 | Spec §4 | ready |

适用 SOLID 原则：cleanup CLI 参数解析和删除逻辑分离（单一职责）；删除目标集中常量化并在根路径内约束（开放封闭）；文件系统操作经可注入边界，便于临时目录测试（依赖倒置）。固件实时性、任务/ISR/DMA等约束不适用于本插件 runtime。

## 11. 验收与验证计划

以下命令均在项目根目录执行。最终 Verify 已于 2026-12-04 完成；各项证据和限制记录在本计划验收表及 `task.md` Final Verify 追溯矩阵。

| ID | 证据等级 | 验收项 | 命令/条件 | 预期结果 | 责任 Skill | 产物 | 状态 |
|---|---|---|---|---|---|---|---|
| V-01 | 静态/场景评审 | 两种项目流程职责及四类关键门禁完整 | 对照 Spec §6.3；逐类评审需求基线/验收、关键架构决策、项目文件写入/Git 初始化、硬件操作的阻断与放行场景 | 每种场景明确触发者、所需确认、阻断条件和放行条件；未确认时不得越过门禁 | system-architect | `project-modes.md`、`stage-gates.md`、场景审查 | pass |
| V-02 | 静态/人工 | 公共规范权威边界清晰 | 对照 Spec §7.1 与各 Skill 文档 | 文档、AI状态、编码、Guardrails、Intake、Change Report 无重复权威 | system-architect | Spec §7.1；Governance 与各责任 Skill 文件 | pass |
| V-03 | 主机测试 | cleanup dry-run 不改目标文件 | 在临时项目运行 cleanup CLI，不加 `--apply` | 显示确切路径；目标树内容/哈希不变 | verification-engineer | `tests/project-management-cleanup.test.js`；全量 Jest 20/20 | pass |
| V-04 | 主机测试 | cleanup apply 仅删除指定对象 | 临时项目中创建两个目标和其他邻近文件后显式 `--apply` | 两目标删除；邻近 `.mcu-workbench` 文件和 README 不变 | verification-engineer | `tests/project-management-cleanup.test.js`；全量 Jest 20/20 | pass |
| V-05 | 主机测试 | 非法根与越界名称代理链接保护 | 缺失/相对/文件型根、根自身为 symlink/junction、祖先 junction、最终目标 symlink/junction、权限失败等临时场景；核验 Node `lstat` 与 canonical path 证据；apply 在单写者操作前提下执行 | Node 可证明的名称代理链接均被拒绝；resolved target strict-contained 于 canonical root；根外无变更；不宣称覆盖其他 reparse tag 或违反单写者前提的并发替换；错误 JSON 保留逐目标状态且进程非零退出 | verification-engineer | `tests/project-management-cleanup.test.js`；单写者限制见 Spec/Plan §6/§9 | pass |
| V-06 | 静态/插件集成 | 新旧 Skill 注册一致 | `npm run validate:manifests`、`npm run validate:links`，检查可执行入口、活跃 manifests/catalog/projections、README 当前用法 | 新 Skills 在宿主 projection 一致；所有 active surfaces 无旧 Skill/CLI 用法；历史 Spec/plan/archive 可保留退役记录 | 插件维护者 | `npm run validate:manifests`、`npm run validate:links`、active-surface 搜索 | pass |
| V-07 | 主机/回归 | 全部仓库测试通过 | `npm test`、`npm run validate` | 测试及校验通过；active surfaces 无失效 Doc Context 引用，历史 Spec/plan 可保留退役记录 | verification-engineer | `npm test` 20/20；`npm run validate` 13 Skills | pass |
| V-08 | 主机/静态/人工 | README、模板来源与最小工程输出符合约束 | 使用锁定 revision 的模板 checkout 或受控本地模板副本，在隔离临时目录执行产品仓库初始化与固件 scaffold；审查 README、Skill 文档和生成结果；工具链可用时按其构建入口构建 | 产品仓库/固件工程目录结构符合模板映射；来源 URL、本地覆盖、branch/commit 被记录；README 面向读者且 Governance 不自动改写、须用户确认并保留手写内容；最小工程有明确构建入口，构建通过或将工具链缺失明确记录为阻塞（不得标为通过）；不修改模板源仓库或用户项目 | firmware-engineer | T-010 retry report：锁定 revision、临时结构、Keil 0 errors/2 warnings、AXF/HEX；限制已记录 | pass |
| V-09 | 静态/范围 | 变更未越界 | `git diff --check`、`git status`、文件清单审阅 | 仅改本插件仓库 Spec 允许文件；无模板仓库/用户项目数据变更 | embedded-lead | `git diff --check`、`git status`、插件仓库文件清单 | pass |

验收追踪约定：表内 `V-*` 为 Plan 验收编号；最终 Verify 另需逐项映射 Spec 的 `V-01` 至 `V-09`。Spec `V-08` 核对插件内 active caller/可执行面；Spec `V-09` 的 Spec 阶段限制转为实施范围约束，不重复要求“只写 Spec”。

## 12. 方案审查记录

| 审查项 | 责任 Agent | 结论 | 证据 | 修订或后续动作 |
|---|---|---|---|---|
| 分层和接口 | 主执行者（workflow-final-review） | 通过 | Spec §6–7、Plan §6、Workflow/Governance Skills | 两种入口职责与规范 owner 分离，无重复权威 |
| 文件和数据流 | 主执行者（workflow-final-review） | 通过 | Spec §2、§8；Plan §7、§9；差异与 active-surface 搜索 | cleanup 目标受限；Doc Context 退役及 manifests 同步完成 |
| 验收和回归 | 主执行者（workflow-final-review） | 通过 | Spec §4；Plan §11；Jest、仓库验证命令、安全测试 | 全部 V 项已追溯；工具质量适用性和不适用项明确记录 |
| 硬件边界 | `hardware-integration` | 不适用 | 本次只修改插件工作流/Node.js工具，不设计具体硬件 | 新项目硬件架构仍按 Spec 交接外部 Skill |
| 工具链和产物 | 主执行者（workflow-final-review） | 通过（有限制） | Node 语法检查、Jest、验证脚本；T-010 retry report | 插件质量门禁通过；Keil runner 缓存依赖缺失，直接 UV4 日志构建通过，限制已记录 |

### 审查结论

- 可采用项：先建立替代 Skill 和清理工具，再退役旧 runtime；README 明确服务读者快速了解项目。
- 已完成修订：同步用户确认的无外部调用者事实至 Spec；Spec V-08 限定为插件内 active caller/可执行面；明确四类阶段门禁及场景验收；区分 Spec/Plan 验收编号；补齐 cleanup CLI 契约、junction 祖先防护和 manifests/catalog 元信息范围。
- 初始技术限制：Windows 任意 reparse-tag 检测超出 Node `fs/path` 能证明的能力。用户 2026-12-03 选择收窄为可证明的名称代理 symlink/junction。
- 并发竞态限制：独立审查及临时目录注入复现了另一进程在预检后替换路径祖先可使删除越界；用户接受将 `--apply` 限定为单写者、运行期间无其他进程修改路径组件的操作假设。Spec/Plan 已更新至 v0.3，无法确保时禁止 apply。
- 当前结论：最终实现审查通过。cleanup 安全合同按用户确认的名称代理链接与单写者假设验收；全量验证及其适用性说明见 `task.md` §8。
- 是否改变 `spec.md`：是，仅修订调用者事实、退役门禁和 README 写入边界；目标范围和用户目标未改变。
- 最终结论：通过（用户已批准；技术核验项拆为实施任务前置条件）。

## 13. 回滚与失败处理

- 代码或配置回滚方式：按 C-01 至 C-05 的插件仓库本地提交切片回退；不对用户项目执行反向自动操作。
- 中途失败后的保留状态：清理工具失败时保留已输出的逐项结果；apply 若部分成功，报告已删除/未删除项目并停止，不尝试恢复已删除数据。
- 验收失败后的定位顺序：先看单项安全测试和路径解析，再看共享 Skill map/manifests，再检查 README/CLI 残留引用，最后运行全量测试定位回归。
- 不可恢复情况：用户已显式 apply 删除项目旧数据后，本工具不提供数据恢复；因此默认 dry-run 并要求逐项目显式执行。

## 14. 下游交接

- 正式需求/约束输入：`C:\Users\shuaitan2\Desktop\mcu-workbench-host_ai\codex\plugin-split\artifacts\public-repositories\staging\them-project-management\00_Docs\04_需求文档\spec.md`（REQ-PM-OPT-001）。
- 正式实施计划：`C:\Users\shuaitan2\Desktop\mcu-workbench-host_ai\codex\plugin-split\artifacts\public-repositories\staging\them-project-management\00_Docs\04_需求文档\plan.md`。
- 阶段级 Agent/Skill 基线：本文件第 8A 节。
- 每项任务的主 Agent、协作 Agent、主实现 Skill 和辅助 Skill：由 `workflow-task-breakdown` 在 `task.md` 中细化。
- 执行分配规则：同一时刻只修改一个任务范围；先复核真实分配和文件状态，再交给一个主实现 Skill；辅助 Skill 不并行修改同一实现。
- 目标文件范围：第 7 节 P-01 至 P-09。
- 执行前必须确认：Plan 审查通过；实际 Skill 可用；新建 Skill 的职责与当前插件 catalog 规则一致；cleanup 路径安全测试覆盖可证明的名称代理 symlink/junction。
- 禁止扩大：不改模板仓库、根仓库、them-workflow、外部调用方仓库或任何用户项目文件；不自动执行项目级数据清理。
- 实现完成后交接：`workflow-final-review`。
- 未验证项：无阻塞性未验证项。未执行实板/烧录验证；T-010 不作实板或芯片无关模板声明。其他已知工具限制见 `task.md` §8.4。
- 回传规则：如需改 Spec 范围、清理目标、README职责或模板来源策略，返回 `workflow-review-gate`。

## 15. 当前状态与下一步

- 当前状态：approved（v0.3 用户补充运行假设）
- 当前执行阶段：T-001 至 T-010 全部通过；Final Verify 与 workflow-final-review 已完成。
- 阻塞项：无。已接受限制：cleanup `--apply` 仅在单写者前提下使用；T-010 已验证指定工程 revision 的主机构建，但不代表实板验证或芯片无关模板。

# 六个 THEM 插件 Skills 命令入口实施计划

## 1. 元数据与状态

| 字段 | 内容 |
|---|---|
| request_id | `REQ-PLUGIN-COMMANDS-001` |
| 生成时间 | `2026-12-04T15:53:46+08:00` |
| 计划版本 | `v0.1` |
| 计划状态 | `approved` |
| 用户审查状态 | `approved (H-03)`，用户于 2026-12-04 明确同意 |
| 项目/协调根目录 | `C:\Users\shuaitan2\Desktop\mcu-workbench-host_ai\codex\plugin-split\artifacts\public-repositories\staging\them-project-management` |
| 关联仓库 | `them-architecture`、`them-delivery`、`them-hardware`、`them-project-management`、`them-verification`、`them-workflow` |
| 输入 Spec | `C:\Users\shuaitan2\Desktop\mcu-workbench-host_ai\codex\plugin-split\artifacts\public-repositories\staging\them-project-management\.ai\spec-workflow-docs\SPEC-20261204-plugin-skill-slash-commands.md @ v0.3` |
| Spec 状态 | `approved`；用户于 2026-12-04 批准 |
| Spec 力度 | `full` |
| 风险叠加门禁 | `versioned`（六仓库） |
| 用户方案 | Spec 批准的 Codex 与 Cursor 双宿主入口、核心入口/出口覆盖、常用项增量加入 |
| 优化后路线 | Cursor 插件增加 `commands/` 包装并在 Cursor manifest 声明；Codex 保持 Skill 原生 `$skill-id` 调用；命令包装只引用权威 `SKILL.md` |
| 备选方案 | `none`；已评估的“仅依赖 Cursor `/skill-id` 和 Codex `$skill-id`”无法满足独立 Cursor 命令入口要求，不作为可选实施方案 |
| 计划文件路径 | `00_Docs/04_需求文档/plan-REQ-PLUGIN-COMMANDS-001.md` |
| 路径说明 | 标准 `plan.md` 已存在，属于 `REQ-PM-OPT-001` 且内容/工作树尚未合并；本计划使用同目录 Request ID 文件名，避免覆盖另一需求。 |

## 2. 一句话说明

- 要解决的问题：六个插件的核心能力缺少易发现、可明确调用的宿主入口。
- 计划做什么：为核心入口/出口 Skills 创建 Cursor 插件命令包装；保留 Codex `$skill-id` 原生调用；通过权威 Skill 映射及宿主实测确认命令可用。
- 明确不做什么：不复制或重写 Skill 工作流，不为所有 Skill 无差别创建命令，不改固件用户工程，不触碰目标六仓库之外的插件。
- 预期结果：六个插件的核心入口/出口能力可按宿主从 Codex 和 Cursor 显式调用；后续常用 Skill 在实际调用时增量补充。

## 3. 输入依据与工程事实

| ID | 事实或约束 | 证据 | 可信等级 | 对计划的影响 |
|---|---|---|---|---|
| E-01 | 六仓库均有 canonical Skill 注册表和 Skills 目录。 | 各仓库 `skill-map.json`；`plugin.json` | `confirmed` | 以注册表筛选 active Skill，避免将目录中已退役或非 canonical 内容加入命令。 |
| E-02 | 六个 Cursor 插件 manifest 当前都声明 `skills`，未声明 `commands`。 | 各仓库 `.cursor-plugin/plugin.json` | `confirmed` | Cursor 命令须新增 `commands` 路径声明和命令文件。 |
| E-03 | Codex 插件 manifest 声明 Skills 目录；Codex 原生支持 `$skill-id` 显式调用。 | 各仓库 `.codex-plugin/plugin.json`；OpenAI Skills 文档及 Skill eval 文档 | `confirmed` | 不在 Codex manifest 添加未文档化 `commands` 字段。 |
| E-04 | Cursor 插件 scaffold 支持 `commands/*.(md|txt)` 及 plugin manifest 命令组件路径。 | Cursor 官方维护的 [create-plugin-scaffold](https://github.com/cursor/plugins/blob/main/create-plugin/skills/create-plugin-scaffold/SKILL.md) | `confirmed` | 使用插件内 `commands/`，而非要求每个固件用户工程额外安装 `.cursor/commands/`。 |
| E-05 | Cursor Slash Commands 和 Skills 均可从 `/` 菜单显式调用；Skill 本身可直接调用，独立插件命令可作为更明显的快捷入口。 | [Cursor Skill/Command best practices](https://cursor.com/blog/agent-best-practices) | `confirmed` | Cursor 命令包装需短小并指向同名 canonical Skill，避免重复正文。 |
| E-06 | 六个目标仓库当前基线为 `develop`，计划生成时 SHA 如下。 | `git -C <repo> rev-parse --abbrev-ref HEAD`、`git rev-parse HEAD` | `confirmed` | 六个仓库版本分别追踪；实施前再次确认 SHA 与未提交文件。 |
| E-07 | PM 仓库已有其他任务的已暂存/未提交文件，以及本需求 Spec 变更；`00_Docs/04_需求文档/plan.md` 是另一需求的 Plan。 Workflow 仓库也有既存 Spec/Task 未提交文件。 | 两仓库 `git status --short` | `confirmed` | 仅增改本 Request ID 文件和本任务声明的插件文件；不覆盖/清理既有工作树内容。 |

| 插件仓库 | 分支 | 基线 SHA |
|---|---|---|
| them-architecture | `develop` | `b52f8e171a8e4006295c072d15233ec97c4e3acb` |
| them-delivery | `develop` | `e3b3cb5237d5d7c50f68dcdd2ba5850a60692d81` |
| them-hardware | `develop` | `fe4e88b162a14b699237e0b6be6731422c6aa7ad` |
| them-project-management | `develop` | `67d5139eb27c307f59b9b6524319cf2ed294344f` |
| them-verification | `develop` | `adab7e7fc1408ea611d740b41d9952f43b4c534e` |
| them-workflow | `develop` | `90398dc4ce0f6ed9e0f2733c2dda4e08c8723638` |

## 4. 用户方案与备选取舍

### 推荐路线：Cursor 插件命令包装 + Codex 原生 Skill 显式调用

- 在六个 Cursor 插件各自新增 `commands/` 目录，核心 Skills 每项一个短 Markdown 命令；命令名使用 `use-<plugin-short>-<skill-id>`，避免插件之间重名。
- 在 `.cursor-plugin/plugin.json` 添加 `"commands": "./commands/"`，保留现有 `skills` 字段。
- 每条命令只要求 Cursor 调用并遵守对应 canonical Skill，不复制其步骤/参考资料；将用户在命令后的文本传给该 Skill。
- Codex 保持现有 `.codex-plugin/plugin.json` 与 `skills/` 注册，通过 `$skill-id` 显式触发；README 说明 Codex 与 Cursor 的调用方式不同。
- 核心候选按已批准 Spec 的入口/出口划分；用户常调用项通过实际调用增量纳入，不在本轮臆造频率。

**理由：** 当前六个 Cursor manifest 缺少命令组件声明；Cursor 插件格式支持命令组件；Codex 有 Skill 原生显式入口。该路线同时满足用户要求，并把命令内容限定为可追溯的薄包装。

### 重要取舍

另一条低改动路线是只依赖 Cursor 的 `/skill-id` 与 Codex `$skill-id`。它不增加命令资源，也避免菜单出现重复入口；但不能为每个核心能力提供独立、易发现的 Cursor 插件命令项，不满足已批准 Spec 的命令入口目标，因此不作为本次路线。

## 5. 核心命令候选

仅在 `skill-map.json` 中 active 且 `SKILL.md` 存在的 canonical ID 才能成为实施项。已批准 Spec 中各插件候选为：

| 插件 | 第一批 Cursor 命令包装候选 |
|---|---|
| them-architecture | `app-architecture`、`vendor-minimal-firmware` |
| them-delivery | `tools-build`、`tools-flash`、`tools-debug`、`embedded-build-flash-debug`、`tools-release`、`tools-git` |
| them-hardware | `prd-to-hardware-solution`、`schematic-pinmap-analyzer`、`chip-resource-finder` |
| them-project-management | `embedded-project-workflow`、`embedded-project-intake`、`embedded-project-scaffold`、`embedded-change-report`、`embedded-team-sync` |
| them-verification | `embedded-bug-hunter`、`embedded-unit-test-generator`、`static-analysis`、`tools-quality`、`tools-verification` |
| them-workflow | `workflow-requirements-router`、`workflow-final-review`、`workflow-acceptance-feedback` |

以上总计最多 24 条 Cursor 命令；canonical 映射核对后，如 ID 非 active 则移除并记录。未确认的常用 Skill 不阻塞第一批核心命令，后续按调用场景增量加入。

## 6. 文件施工顺序

| ID | 阶段 | 动作 | 文件或目录 | 施工内容 | 前置条件 | 状态 |
|---|---|---|---|---|---|---|
| P-01 | 基线和映射 | 只读核对 | 六仓库 `skill-map.json`、`SKILL.md`、Cursor/Codex manifests、README | 核实候选 ID active、name/目录匹配、当前宿主插件版本与仓库工作树；记录最终命令清单。 | Plan 批准 | ready |
| P-02 | Cursor 命令文件 | 新增 | 六仓库 `commands/<namespaced-command>.md` | 为 P-01 确认的入口/出口 Skill 写短包装，保留用户请求参数并明确 canonical Skill ID。 | P-01 完成 | ready |
| P-03 | Cursor manifest 与用法 | 修改 | 六仓库 `.cursor-plugin/plugin.json`；必要的 README 使用说明 | 注册 `commands` 路径；README 添加 Codex `$skill-id` / Cursor `/command` 对照和版本/安装说明。 | P-02 完成 | ready |
| P-04 | 静态校验与包验证 | 新增/运行既有流程 | 六仓库 manifest/skill/link 验证；命令映射校验 | 检查核心集无遗漏、命令无悬空引用/重名、插件打包包含命令。 | P-02、P-03 完成 | ready |
| P-05 | 宿主验收 | 手动/集成验证 | Cursor 插件安装界面、Codex 插件目录 | Cursor 逐条确认核心 `/` 命令可见并能加载对应 Skill；Codex 对各核心 `$skill-id` 做显式调用；记录宿主版本和结果。 | P-04 完成 | ready |

**生成边界：** 不重写 `skills/**/SKILL.md` 正文；不批量修改 Skill 自动调用描述或 `disable-model-invocation`；不改 Codex commands 配置；不触碰任何用户固件项目。若宿主测试证明 Skill 元数据/插件打包本身有缺陷，先返回 Spec 复核，不在本计划内扩展到 Skill 正文或同步工具改造。

## 7. 阶段计划、Agent 与 Skill 基线

| 阶段 | 目标 | 主 Agent | 主实现 Skill | 辅助能力 | 完成条件 |
|---|---|---|---|---|---|
| P-01 | 核心 ID 与六仓库基线核验 | `embedded-lead` | `workflow-task-execution` | `workflow-task-breakdown` | 六仓库核心映射与工作树基线记录齐全。 |
| P-02/P-03 | 创建 Cursor 命令并更新注册/说明 | `embedded-lead` | `workflow-task-execution` | `skill-creator`（仅命令包装质量参考） | Cursor manifest 只添加有官方格式依据的 `commands` 声明；每条命令到唯一 canonical Skill。 |
| P-04 | 静态及包级校验 | `embedded-lead` | `workflow-task-execution` | `workflow-final-review` | 六仓库既有校验通过；命令/Skill 映射无遗漏、断链和冲突。 |
| P-05 | Codex/Cursor 显式调用验收 | `embedded-lead` | `workflow-task-execution` | `workflow-acceptance-feedback` | 两宿主记录实际版本和调用证据；不以静态文件存在代替界面/运行验证。 |

来源核验：六仓库均是本地 checkout、manifest 版本 `1.0.0`；plugin commit SHA 如第 3 节。执行分配应从当前 `them-workflow` shared capability index 再核对 canonical skill path；该索引只供发现，不替代可用性验证。

## 8. 验收与 SOLID 适用性

按 Spec 验收清单 A-01 至 A-07 执行，分别保留静态、插件包、Cursor UI 和 Codex 调用证据。先运行已有各仓库 `validate`、manifest 与链接校验；若新增映射校验，限制在命令文件和 canonical `skill-map` 之间，不扫描用户工程。

本任务不新增或改动应用代码、运行时 API、数据模型或硬件资源，因此 SRP/OCP/LSP/ISP/DIP 对产品代码施工 `not_applicable`；配置与命令资源仍须满足单一职责和稳定引用：每个命令只路由到一个 Skill，manifest 只登记真实目录，所有路径留在插件根目录内。

## 9. 工作树边界、提交与回滚

- 六仓库逐项记录修改文件；不覆盖预存未提交文件，不执行跨仓库批量清理。
- 每个插件可独立提交和回滚；仅在任务清单批准的本地路径内允许本地提交。此 Plan 不授权 push、merge、rebase 或 tag。
- 若命令包装引起名称冲突，按插件前缀调整命令名，不改 Skill ID。
- 若 Cursor 插件加载后没有发现 `commands`，保留 Codex `$skill-id` 可用性，将该宿主验收标记 blocked 并回传 Spec/Plan；不得宣称通过，也不得悄悄把命令改成项目本地文件。
- 回滚只删除本次新增 `commands/` 文件并还原本次添加的 Cursor `commands` manifest 字段/README 行；保留已有 Skills 和用户改动。

## 10. Plan 审查门禁（H-03）

当前状态：`approved`。用户于 2026-12-04 批准本路线，可交给 `workflow-task-breakdown` 生成任务。用户如要求修改核心候选或入口机制，应先更新本 Plan；若改变 Spec 目标/行为/验收，再回到 Review Gate 更新 Spec。

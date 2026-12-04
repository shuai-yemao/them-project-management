# 六个 THEM 插件 Skills 的命令入口 Spec

## 快速审查摘要

| 项目 | 内容 |
|---|---|
| 目标 | 为 staging 中 6 个 THEM 插件提供可从 `/` 菜单显式调用的工作流入口，解决用户无法方便地手动启用 Skills 的问题。 |
| 暂定实现边界 | Cursor 使用其支持的命令格式；Codex 继续通过插件 Skills 入口调用，不假设 Codex 插件支持自定义 `/` 命令。 |
| 范围 | `them-architecture`、`them-delivery`、`them-hardware`、`them-project-management`、`them-verification`、`them-workflow`；预期覆盖每个插件的 active canonical Skills。 |
| 非目标 | 不改 Skill 工作流内容或职责；不把 Codex 专属斜杠命令能力写成已支持事实；不改 `them-observability`、聚合仓库或非 staging 插件。 |
| 验收 | 每项纳入范围的 active Skill 都能从目标宿主命令菜单找到对应入口；入口将用户请求和参数交给对应 Skill 指令，并通过插件格式校验。 |
| 主要风险 | Codex 与 Cursor 的命令发现/插件打包机制不同；一对一命令可能导致命令过多或与 Skills 现有手动调用能力重复。 |
| 待确认 | 命令是否必须逐 Skill 一对一；是否只要求 Cursor `/` 命令；本需求的 6 个插件范围是否正确。 |

> 状态：`draft / awaiting_user_review`。本文件是供用户审查的需求 Spec；用户批准前不得据此修改六个插件仓库、Plan 或 Task。

## 元数据

| 字段 | 值 |
|---|---|
| Request ID | REQ-PLUGIN-COMMANDS-001 |
| Spec 版本 | v0.1 |
| Spec 力度 | `full` |
| Spec 叠加门禁 | `versioned` |
| 审查状态 | 待用户审查（H-02） |
| 创建时间 | 2026-12-04 Asia/Shanghai |
| 起始仓库 | `them-project-management` staging checkout |
| 目标仓库 | 六个 staging 插件仓库；各仓库当前提交和工作树基线待实施前登记 |
| 可信等级 | `confirmed` = 当前仓库/宿主资料直接可证；`inferred` = 为满足目标提出的默认解释；`unverified` = 需要用户或实现阶段核实 |

## 1. 工程现状表

| ID | 现状/约束 | 证据与可信等级 | 影响 |
|---|---|---|---|
| E-01 | 6 个目标插件均有 `skills/` 目录并在 `plugin.json` 声明 Skills 路径。 | 六仓库 `plugin.json`；`confirmed` | Skills 是当前跨插件能力分发基础。 |
| E-02 | 本轮盘点未在六个插件仓库根找到独立命令目录。 | 六仓库根目录盘点；`confirmed`（限本轮盘点范围） | 需要确定新增命令的宿主格式、位置和打包方式。 |
| E-03 | OpenAI 插件文档说明 Skills 通过元数据匹配或用户直接调用；其 Claude 插件迁移指南将 `commands/` 作为需转成 Skills 的输入类型。 | [OpenAI Skills 文档](https://developers.openai.com/plugins/concepts/skills)、[Claude 插件迁移指南](https://developers.openai.com/plugins/guides/submit-claude-plugin)；`confirmed` | 不得把 `commands/` 声称为 Codex 插件自定义 slash command 的已支持格式。 |
| E-04 | Cursor 的 slash command 资料说明命令可从 `.cursor/commands/<name>.md` 发现；但目标是插件安装时随插件自动暴露还是由项目同步生成，尚无仓库证据。 | [Cursor 1.6 自定义 Slash Commands 说明](https://cursor.com/changelog/page/15)；`confirmed` / 分发方式 `unverified` | 实施前须以目标 Cursor 版本实测插件打包和命令发现路径。 |
| E-05 | 工作区 staging 有 6 个插件仓库；它们当前分支、提交及未提交改动状态尚未逐仓登记。 | workspace 目录盘点；`confirmed` | Plan/Task 必须逐仓记录基线并保留现有工作树改动。 |
| E-06 | 请求中的“各个插件”按 staging 中六个独立 `them-*` 插件理解；observability 未纳入当前候选范围。 | 用户措辞 + staging 目录；`inferred` | 用户审查时确认目标插件列表。 |
| E-07 | “为各插件创建命令”暂按每个 active canonical Skill 一个命令入口解释。 | 用户措辞；`inferred` | 命令总量、重名、维护成本和菜单可用性均依赖此解释。 |

## 2. 文件施工清单

本节定义预期变更边界，非获批实施计划。实际文件路径须由 Plan 根据各宿主的官方格式和六仓库现状细化。

| ID | 仓库/文件范围 | 预期责任 | 约束 |
|---|---|---|---|
| F-01 | 六个插件各自的 Cursor 命令入口/生成源 | 为目标 Skill 建立显式可选的 `/` 提示入口 | 命令只负责调用/引用对应 Skill 的权威说明，不复制整份 Skill 内容；避免命令与 Skill 内容漂移。 |
| F-02 | 六仓库内命令清单、映射或生成/校验工具（若现有结构适用） | 将 command ID、Skill ID、命令描述和源 Skill 路径建立可验证映射 | 不新增公共 runtime；优先复用现有各仓库 manifest、catalog 和校验惯例。 |
| F-03 | 六仓库 README 或宿主安装说明 | 说明目标宿主的命令调用方法、适用版本和限制 | 不宣称 Codex 支持自定义 slash command，除非实现阶段有官方证据。 |
| F-04 | 相关 manifest/插件打包清单 | 仅在宿主要求时登记命令资源 | 不假设 `plugin.json` 可接受未经文档证明的字段。 |
| F-05 | 各仓库自动校验与集成检查 | 检测命令到 Skill 的映射、引用路径、重名、遗漏和包内可见性 | 校验输出须区分静态文件存在与宿主 UI 实际发现。 |

**不包含的文件施工范围：** 六仓库 `skills/**/SKILL.md` 工作流正文、Skill ID、业务实现、固件用户项目、仓库外通用插件 runtime，以及本仓库中既有需求 `REQ-PM-OPT-001` 的文档和实现文件。

## 3. 代码生成约束清单

| ID | 约束 | 等级 |
|---|---|---|
| C-01 | 以各仓库 `skill-map.json`、插件 catalog 或同等权威清单识别 active canonical Skills；不得仅按目录数推断目标清单，排除 archive/template/reference-only 目录。 | `confirmed` 基线规则 |
| C-02 | command ID 与目标 Skill 建立确定映射；命令名称跨六仓库不冲突或可通过插件前缀区分。 | `inferred` |
| C-03 | 每条命令须将用户原始输入/参数传递给目标工作流；不得丢弃 `$ARGUMENTS` 等宿主参数能力（若目标宿主支持）。 | `unverified` 宿主语法待核实 |
| C-04 | 命令文件应保持短入口，权威指令继续留在 `SKILL.md`，减少双份流程文案及漂移。 | `inferred` |
| C-05 | Codex 与 Cursor 采用各自有证据支持的入口格式；只有找到官方插件打包契约后才可共享文件或新增 manifest 字段。 | 基于 E-03/E-04 的约束 |
| C-06 | 不修改六个插件的 Skill 职责、自动触发描述、工具权限、生命周期或插件版本策略，除非平台命令发现所需且经 Spec 变更门禁确认。 | 范围约束 |
| C-07 | 命令执行具有副作用的工作流仍须遵守对应 Skill 的确认/审批和安全边界；快捷入口不构成额外授权。 | 安全约束 |
| C-08 | 所有目标仓库基线、已有用户改动和实施变更需分别记录；不得覆盖或清理现有工作树变更。 | `versioned` 门禁 |

## 4. 验收测试清单

| ID | 验收条件 | 方法/证据 | 预期结果 |
|---|---|---|---|
| A-01 | 六个指定插件的 active canonical Skill 均有预期命令映射，且没有映射到不存在或非 active 的 Skill。 | 静态校验命令源与 canonical Skill 注册表 | 缺项、悬空引用、重复项均为 0；目标范围与已批准清单一致。 |
| A-02 | 各命令在其目标宿主版本中可见并可选择。 | Cursor 插件安装/项目加载后的 `/` 菜单实测；记录宿主版本和截图/日志 | 每个已批准命令均显示；静态文件存在不能代替此项。 |
| A-03 | 选择命令后，命令能加载/引用对应 Skill 的完整工作流，并保留用户附加请求和参数。 | 对每个命令执行代表性调用，核对提示内容/模型响应 | 目标 Skill ID/路径匹配；附加参数未丢失；无其它插件 Skill 被误路由。 |
| A-04 | 命令入口没有复制一份与 `SKILL.md` 冲突的完整流程。 | 内容/引用审查 | 权威内容唯一；命令是短路由说明或官方支持的 Skill 引用形式。 |
| A-05 | 各仓库原有 manifest、Skill catalog、打包与链接校验通过。 | 各仓库已有 validate/test 流程 | 无新增注册错误、断链或包漏文件。 |
| A-06 | Codex 侧行为陈述准确。 | 对照当前 OpenAI 官方插件格式；必要时进行插件安装验证 | 不将 Cursor-only 命令标为 Codex 可用；Codex 原有 Skill 显式调用方式仍可用。 |
| A-07 | 原工作树已有改动完整保留，六仓库变更可逐仓审查。 | 实施前后 `git status`、diff 与基线清单对比 | 未触碰本需求范围外的预存改动；每仓库均有可审查 diff。 |

## 质疑与门禁结论

- **目的：** 用户希望在 Skills 无法通过 `/` 命令启用时，提供显式命令入口。目标明确，但当前缺少“无法使用”发生在哪个宿主/版本/安装方式的复现证据。
- **可行性：** Cursor 支持 slash command 文件；OpenAI 插件的官方材料把 Skill 作为插件工作流入口，且将 Claude `commands/` 转为 Skills，尚无证据支持将同一自定义 command 文件作为 Codex 插件能力。因此目前只可提出宿主分流的兼容要求。
- **范围：** 暂以 staging 六个独立插件为准，插件中每个 active canonical Skill 一对一生成 Cursor 命令为默认假设。目录扫描显示数量/状态需以各 `skill-map`/catalog 逐仓核实。
- **未决项：** Cursor command 文件随插件自动发现的打包机制、对应 Cursor 目标版本、是否要求 Codex 有 `/` 显式入口、以及是否确实要求覆盖每一个 Skill。
- **放行结论：** `blocked pending H-02 clarification`。在用户确认上述关键范围和目标宿主前，不生成 `plan.md`/`task.md`，不修改六个插件仓库。

### 用户审查问题

请确认以下实施基线：

1. 目标是否为 staging 中这六个插件（`them-architecture`、`them-delivery`、`them-hardware`、`them-project-management`、`them-verification`、`them-workflow`）？
2. 是否按每个插件的每个 active Skill 生成一个 Cursor `/` 命令，并将 Codex 继续按 Skill 方式调用？
3. “Skills 无法使用”具体发生在哪个宿主和版本？如果你要求 Codex 里也出现 `/` 命令，请提供当前安装/调用场景或明确要求，我会据此重新核对可支持的产品入口。

### 参考资料

- OpenAI：[Skills – Plugins](https://developers.openai.com/plugins/concepts/skills)
- OpenAI：[Submit your Claude Code plugin to OpenAI](https://developers.openai.com/plugins/guides/submit-claude-plugin)
- Cursor：[Cursor 1.6 changelog – Custom slash commands](https://cursor.com/changelog/page/15)

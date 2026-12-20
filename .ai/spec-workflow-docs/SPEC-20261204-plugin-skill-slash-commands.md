# 六个 THEM 插件 Skills 的命令入口 Spec

## 快速审查摘要

| 项目 | 内容 |
|---|---|
| 目标 | 为 staging 中 6 个 THEM 插件的常用与核心 Skills 提供可从 `/` 菜单显式调用的工作流入口，解决用户无法方便地手动启用 Skills 的问题。 |
| 目标宿主 | Codex 与 Cursor（用户确认，2026-12-04）。Codex 使用原生 `$skill-id` 显式调用核心 Skill；Cursor 提供可在 `/` 菜单选择的命令入口。 |
| 范围 | `them-architecture`、`them-delivery`、`them-hardware`、`them-project-management`、`them-verification`、`them-workflow`；覆盖按明确标准识别出的核心 Skills；后续可按实际常用需求增补。 |
| 非目标 | 不改 Skill 工作流内容或职责；不假设两宿主使用同一种命令文件格式；不改 `them-observability`、聚合仓库或非 staging 插件。 |
| 验收 | 经上述入口/出口分类及用户常调用清单选定的每个 Skill，都能在 Codex 通过 `$skill-id` 显式调用、在 Cursor 通过 `/` 菜单命令调用。 |
| 主要风险 | Codex 与 Cursor 的命令发现/插件打包机制不同；核心集定义过宽可能使命令菜单膨胀；“常用”若无来源可能退化为主观判断。 |
| 待确认 | 入口/出口候选是否准确；Cursor 插件打包后命令的发现方式需实现阶段验证。常用 Skill 清单按实际调用增量建立。 |

> 状态：`approved`。用户已于 2026-12-04 批准本 Spec，允许进入 Plan 阶段；实现仍需通过 Plan/H-03 审查。

## 元数据

| 字段 | 值 |
|---|---|
| Request ID | REQ-PLUGIN-COMMANDS-001 |
| Spec 版本 | v0.3（2026-12-04 用户确认六个插件和 Codex/Cursor 宿主） |
| Spec 力度 | `full` |
| Spec 叠加门禁 | `versioned` |
| 审查状态 | approved（用户于 2026-12-04 明确通过） |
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
| E-06 | 目标范围为六个 THEM 插件：`them-architecture`、`them-delivery`、`them-hardware`、`them-project-management`、`them-verification`、`them-workflow`。 | 用户确认（2026-12-04） | 六插件均纳入本需求；`them-observability` 不在用户确认的六项清单内。 |
| E-07 | 用户明确要求“常用和核心 Skills 必须有 / 命令”，未要求所有 Skill 一对一覆盖。 | 用户确认（2026-12-04） | 命令范围聚焦核心/常用能力，不对冷门专用 Skill 强制增加入口。 |

## 核心与常用 Skill 命令范围

按用户确认，核心 Skill 由三类构成：

1. **入口 Skill**：用户启动插件能力或某类主要工作流的第一入口，包括统一 Router、工作流编排器和面向明确任务的高层入口。
2. **出口 Skill**：形成最终审查、验证、发布、验收反馈或交付报告的 Skill。
3. **常用 Skill（增量纳入）**：不要求事先列出完整名单。用户在实际任务中点名调用某个 Skill，或执行时发现缺少对应快捷命令，该 Skill 即纳入命令覆盖；后续迭代为其补充 Codex/Cursor 入口。

中间阶段的实现/支持 Skills 不因属于插件主链路就自动纳入；只有它同时承担入口/出口职责，或用户在实际任务中点名/要求其命令时才纳入。常用项以实际调用逐步累积，不要求预先统计频率或维护全量清单。

| 插件 | 入口候选 | 出口候选 | 用户常调用项 |
|---|---|---|---|
| them-architecture | `app-architecture`、`vendor-minimal-firmware` | 暂无明确的通用最终出口 Skill | 实际调用某 Skill 时增量纳入 |
| them-delivery | `tools-build`、`tools-flash`、`tools-debug`、`embedded-build-flash-debug` | `tools-release`、`tools-git`（发布/集成交付场景） | 实际调用某 Skill 时增量纳入 |
| them-hardware | `prd-to-hardware-solution`、`schematic-pinmap-analyzer`、`chip-resource-finder` | `schematic-pinmap-analyzer`（分析报告交付） | 实际调用某 Skill 时增量纳入 |
| them-project-management | `embedded-project-workflow`、`embedded-project-intake`、`embedded-project-scaffold` | `embedded-change-report`、`embedded-team-sync`（任务记录/交接） | 实际调用某 Skill 时增量纳入 |
| them-verification | `embedded-bug-hunter`、`embedded-unit-test-generator`、`static-analysis` | `tools-quality`、`tools-verification` | 实际调用某 Skill 时增量纳入 |
| them-workflow | `workflow-requirements-router` | `workflow-final-review`、`workflow-acceptance-feedback` | 实际调用某 Skill 时增量纳入 |

表中是基于 Skill 职责描述形成的候选；实现前需依据各仓库 canonical catalog 确认 Skill 仍为 active。实际调用中发现缺少命令时，记录 Skill ID、宿主和调用场景，并追加到命令映射清单；不要求用户预先提交完整常用 Skill 名单。若某插件没有通用出口 Skill，不为凑齐表格而虚构一个。
## 2. 文件施工清单

本节定义预期变更边界，非获批实施计划。实际文件路径须由 Plan 根据 Codex 原生 Skill 显式调用契约、Cursor 命令格式和六仓库现状细化。

| ID | 仓库/文件范围 | 预期责任 | 约束 |
|---|---|---|---|
| F-01 | 六个插件各自的 Codex Skill 调用说明，以及 Cursor 命令入口/生成源 | 确保核心 Skill 可通过 Codex `$skill-id` 显式调用，并为其建立 Cursor `/` 提示入口；按有证据的常用场景补充 | 命令只负责调用/引用对应 Skill 的权威说明，不复制整份 Skill 内容；避免命令与 Skill 内容漂移。 |
| F-02 | 六仓库内命令清单、映射或生成/校验工具（若现有结构适用） | 将 command ID、Skill ID、命令描述和源 Skill 路径建立可验证映射；校验强制覆盖核心集 | 不新增公共 runtime；优先复用现有各仓库 manifest、catalog 和校验惯例。 |
| F-03 | 六仓库 README 或宿主安装说明 | 说明 Codex 的 `$skill-id` 调用方法，以及 Cursor `/` 命令调用方法、适用版本和限制 | Codex 文档明确使用 `$skill-id` 显式调用；不宣称 Codex 插件可注册自定义 slash-command 文件。 |
| F-04 | 相关 manifest/插件打包清单 | 仅在宿主要求时登记命令资源 | 不假设 `plugin.json` 可接受未经文档证明的字段。 |
| F-05 | 各仓库自动校验与集成检查 | 检测命令到 Skill 的映射、引用路径、重名、核心集遗漏和包内可见性 | 校验输出须区分静态文件存在与宿主 UI 实际发现。 |

**不包含的文件施工范围：** 六仓库 `skills/**/SKILL.md` 工作流正文、Skill ID、业务实现、固件用户项目、仓库外通用插件 runtime，以及本仓库中既有需求 `REQ-PM-OPT-001` 的文档和实现文件。

## 3. 代码生成约束清单

| ID | 约束 | 等级 |
|---|---|---|
| C-01 | 以各仓库 `skill-map.json`、插件 catalog 或同等权威清单识别 active canonical Skills；核心集必须全部有命令，排除 archive/template/reference-only 目录。 | `confirmed` 基线规则 |
| C-02 | 核心 Skill 的 command ID 与目标 Skill 建立确定映射；命令名称跨六仓库不冲突或可通过插件前缀区分。 | `inferred` |
| C-03 | 每条命令须将用户原始输入/参数传递给目标工作流；不得丢弃 `$ARGUMENTS` 等宿主参数能力（若目标宿主支持）。 | `unverified` 宿主语法待核实 |
| C-04 | 命令文件应保持短入口，权威指令继续留在 `SKILL.md`，减少双份流程文案及漂移。 | `inferred` |
| C-05 | Codex 采用 `$skill-id` 显式调用；Cursor 采用可在 `/` 菜单调用的命令入口。两者按各自宿主格式打包，不假设通用命令格式或未文档化 manifest 字段。 | 基于 E-03/E-04 的约束 |
| C-06 | 不修改六个插件的 Skill 职责、自动触发描述、工具权限、生命周期或插件版本策略，除非平台命令发现所需且经 Spec 变更门禁确认。 | 范围约束 |
| C-07 | 命令执行具有副作用的工作流仍须遵守对应 Skill 的确认/审批和安全边界；快捷入口不构成额外授权。 | 安全约束 |
| C-08 | 所有目标仓库基线、已有用户改动和实施变更需分别记录；不得覆盖或清理现有工作树变更。 | `versioned` 门禁 |

## 4. 验收测试清单

| ID | 验收条件 | 方法/证据 | 预期结果 |
|---|---|---|---|
| A-01 | 六个指定插件的核心 Skill 均有命令映射；额外常用 Skill 在实际调用时纳入并记录调用场景；无映射指向不存在或非 active 的 Skill。 | 静态校验命令源与 canonical Skill 注册表 | 核心集遗漏、悬空引用、重复项均为 0；常用集记录来源；目标范围与已批准清单一致。 |
| A-02 | 各核心 Skill 在 Codex 与 Cursor 均可显式调用。 | Codex 中使用 `$skill-id`；Cursor 插件安装/项目加载后检查 `/` 菜单；记录宿主版本和证据 | Codex 可识别并显式启动对应 Skill；Cursor 的核心命令均显示且能选用；静态文件存在不能代替宿主实测。 |
| A-03 | 选择命令后，命令能加载/引用对应 Skill 的完整工作流，并保留用户附加请求和参数。 | 对每个命令执行代表性调用，核对提示内容/模型响应 | 目标 Skill ID/路径匹配；附加参数未丢失；无其它插件 Skill 被误路由。 |
| A-04 | 命令入口没有复制一份与 `SKILL.md` 冲突的完整流程。 | 内容/引用审查 | 权威内容唯一；命令是短路由说明或官方支持的 Skill 引用形式。 |
| A-05 | 各仓库原有 manifest、Skill catalog、打包与链接校验通过。 | 各仓库已有 validate/test 流程 | 无新增注册错误、断链或包漏文件。 |
| A-06 | Codex 侧核心 Skill 可显式调用。 | 对照 OpenAI 官方 Skills 文档并在 Codex 中逐核心 ID 调用 | 使用 `$skill-id` 能指向正确 Skill；不依赖 Codex 未支持的自定义命令目录。 |
| A-07 | 原工作树已有改动完整保留，六仓库变更可逐仓审查。 | 实施前后 `git status`、diff 与基线清单对比 | 未触碰本需求范围外的预存改动；每仓库均有可审查 diff。 |

## 质疑与门禁结论

- **目的：** 用户希望在 Codex 和 Cursor 中显式启动插件的核心 Skills。目标明确，但当前缺少“无法使用”发生在哪个宿主/版本/安装方式的复现证据。
- **可行性：** Cursor 支持 slash command 文件；Codex 官方文档支持通过 `$skill-id` 显式调用 Skill。两者需采用不同宿主入口；不将 Cursor 命令文件当作 Codex 插件能力。
- **范围：** 暂以 staging 六个独立插件为准，插件中按上文核心候选列表为第一批命令范围；“常用”Skill 按使用场景/用户优先级证据增补。候选目录状态需以各 `skill-map`/catalog 逐仓核实。
- **未决项：** Cursor command 文件随插件自动发现的打包机制、对应 Cursor 目标版本、Codex `$skill-id` 调用和 Cursor `/` 命令的宿主实测、以及各插件入口/出口候选是否准确；常用项通过实际调用逐步收集。
- **放行结论：** `approved; proceed to Plan (H-03 review required)`。Spec 用户审查已通过；可生成待 H-03 审查的计划草案，未批准 Plan 前不得交给 Task Breakdown 或实施。

### 用户审查问题

已确认目标范围为六个 THEM 插件。尚需确认：

1. 表内入口/出口候选是否合适？常用 Skills 不必现在列举，会按实际调用逐步纳入。

### 参考资料

- OpenAI：[Skills – Plugins](https://developers.openai.com/plugins/concepts/skills)
- OpenAI：[Testing Agent Skills Systematically with Evals](https://developers.openai.com/blog/eval-skills)（记录 Codex 可通过 `/skills` 或 `$` 前缀显式激活）
- OpenAI：[Submit your Claude Code plugin to OpenAI](https://developers.openai.com/plugins/guides/submit-claude-plugin)
- Cursor：[Cursor 1.6 changelog – Custom slash commands](https://cursor.com/changelog/page/15)

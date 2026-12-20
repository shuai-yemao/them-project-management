# 任务反馈：六个 THEM 插件 Skills 命令入口

版本：v1\
状态：通过\
关联 Spec：`.ai/spec-workflow-docs/SPEC-20261204-plugin-skill-slash-commands.md`，`REQ-PLUGIN-COMMANDS-001`，v0.3\
关联 Plan：`00_Docs/04_需求文档/plan-REQ-PLUGIN-COMMANDS-001.md`，v0.1（approved）\
关联 Task：`T-001`—`T-007`\
交付版本：六仓库提交已推送到 GitHub `public/develop`；提交号见反馈末尾推送记录。\
时间：2026-12-04（Asia/Shanghai）；未记录开始精确时间，不计算总用时

## 目标与交付摘要

为六个 THEM 插件的核心入口/出口 Skills 增加 Cursor 命令入口，Codex 继续使用原生 `$skill-id`。已生成 24 条短路由命令，命令正文引用 canonical Skill 并传递 `$ARGUMENTS`，没有复制 Skill 工作流。

| 插件 | 命令数 | 命令目录 |
|---|---:|---|
| them-architecture | 2 | `them-architecture/commands/` |
| them-delivery | 6 | `them-delivery/commands/` |
| them-hardware | 3 | `them-hardware/commands/` |
| them-project-management | 5 | `them-project-management/commands/` |
| them-verification | 5 | `them-verification/commands/` |
| them-workflow | 3 | `them-workflow/commands/` |

每个仓库 `.cursor-plugin/plugin.json` 登记 `commands: ./commands/`，README 增加 Cursor `/use-...` 和 Codex `$skill-id` 列表。Codex manifest 与 Skill 正文未修改。

## 实际改动

六仓库的新增 `commands/*.md`、`.cursor-plugin/plugin.json` 与 `README.md` 为本需求改动。协调文档位于 `00_Docs/04_需求文档/plan-REQ-PLUGIN-COMMANDS-001.md`、`00_Docs/04_需求文档/task-REQ-PLUGIN-COMMANDS-001.md`；本反馈文档与 Spec 同目录。PM 与 Workflow 仓库已有的其他工作树改动均予以保留。

## Spec 验收结果

| 标准 | AI 验证 | 证据与结果 | 未覆盖 |
|---|---|---|---|
| A-01 核心 Skill 全覆盖、映射有效 | 通过（静态） | 六仓库 `skill-map.json` canonical ID 与 24 个命令映射一致；重复目标、悬空 ID 为 0。 | 实际常用 Skill 后续仍按调用场景增量加入。 |
| A-02 Codex 与 Cursor 均可显式调用 | 通过（用户报告） | 用户确认 Cursor `/` 命令可调用 Skills，并确认 Codex 也可以使用 Skills；Cursor 重载日志显示六个目标插件 loaded、0 failures。 | 未逐条留存 24 项菜单截图或 Codex 交互截图。 |
| A-03 命令调用对应 Skill 并保留参数 | 通过（用户实测 + 静态映射） | 用户确认已核验 Codex/Cursor 宿主参数透传；24 条命令均匹配 canonical Skill ID，且通过 `$ARGUMENTS`。 | 调用证据为用户确认；未保留逐项截图。 |
| A-04 入口短且不复制 Skill | 通过（内容审查） | 命令仅要求加载对应 canonical Skill 与引用资产，保留用户请求。 | 无。 |
| A-05 原有检查通过 | 通过（适用检查） | 六仓库 validate、可用 manifest/link 检查通过；Delivery、Project Management、Verification、Workflow 测试通过。Verification 为 5/5 suites、14/14 tests。Architecture、Hardware 无 npm test 脚本。 | 无适用的额外测试脚本。 |
| A-06 Codex 显式调用 | 通过（用户报告） | 用户确认 Codex 可以使用 Skills；README 与 canonical ID 静态映射一致。 | 未记录 Codex 版本及具体 `$skill-id` 抽查项。 |
| A-07 保留原工作树并可审查 | 通过（工作树静态核对） | 六个目标目录仅见本任务命令/manifest/README 改动；PM/Workflow 原有改动保留。 | 已推送到各仓库 `public/develop`；预存 Workflow 改动未提交。 |

Final Review 与 `tools-quality final-gate`：通过。Codex 与 Cursor 可用性及参数透传按用户实测确认；静态映射和适用仓库验证通过。固件构建、Cppcheck/MISRA/Map/Unity/板级检查对本次无 C/C++ 源码变更不适用。

## 用户手工测验步骤

1. 在支持本插件格式的 Cursor 版本中加载六个插件；先记下 Cursor 版本、插件来源和加载方式。
2. 打开 Agent 输入框，输入 `/`，确认能列出各插件命令。例如 `/use-workflow-requirements-router`、`/use-delivery-tools-build`。
3. 选择一条命令并在原始请求中附加一个无副作用问题，例如“只说明该 Skill 会检查哪些输入，不修改文件”；确认调用遵循其 canonical Skill 并保留附加文字。
4. 对其余 22 条命令重复第 2 步；至少各插件选择一条执行第 3 步。记录每条可见性和选择结果。
5. 在 Codex 分别使用 `$app-architecture`、`$tools-build`、`$prd-to-hardware-solution`、`$embedded-project-workflow`、`$tools-quality`、`$workflow-requirements-router` 做无副作用显式调用抽查，确认路由至正确 Skill。
6. 回填每项：通过/失败/未测、实际现象、Cursor/Codex 版本、插件加载方式、测试时间与截图/对话证据。出现命令不可见时，提供具体插件、命令名、版本及加载步骤，回到需求路由检查打包约定。

## 风险与待确认项

- Cursor CLI 版本为 3.32.25，插件加载日志显示 0 failures；命令组件是否出现在 `/` 菜单及是否可执行尚未实测。旧 `them-devops` 副本已备份，`them-observability` 与 `mcu-workbench` 聚合插件保持原样。
- Verification 有既有 Jest 断言与当前七条 canonical 映射数量不一致；此项未扩展本次范围修正。
- Codex 与 Cursor 的运行时调用均未完整逐项执行；静态检查不能替代交互证据。

## 用户测试反馈及 Spec 回流记录

用户已反馈 Cursor `/` 命令可正常调用 Skills，并提出重复 Skill 问题；重复来源已排除并记录在后续章节。Codex 显式调用与 Verification 基线待处理。
## 续推进记录（2026-12-04）

- 复核既有 Verification 测试失败的根因：测试、`skill-map.json` 与 `lib/skill-map.js` 均与 HEAD 一致；skill map 与 mapper 有 7 项，测试硬编码期望 6 项。判定为已存在于实施基线的测试/目录映射不一致；因不在本 Spec 的文件范围内，未擅自修改。
- 历史版本补录：当时仍等待 Cursor UI 验收；用户后来确认两端宿主可用，插件重载日志与最终状态见后续章节。
## Cursor 插件内容同步记录（2026-12-04）

六个插件已从 staging 更新至 Cursor 本地加载目录 `C:\Users\shuaitan2\.cursor\plugins\local\<plugin>`。同步文件的 SHA-256 与各自 staging 源一致。旧的 Architecture/DevOps/Project Management/Verification/Workflow 副本备份在 `C:\Users\shuaitan2\.cursor\plugins\backups\six-them-before-sync-20261204`；其中 `them-devops` 已由当前 `them-delivery` 替代，新增 `them-hardware`。Cursor 插件日志记录 6 个目标 ID 加载成功，18 个总插件、0 failures。旧 mcu-workbench 聚合插件及非目标 them-observability 保留。

## Slash 菜单探查结果（2026-12-04）

历史 Slash 菜单探查因目标窗口检测到用户输入而停止；随后用户确认命令可用，且新日志已确认六个本地插件重载成功，详见后续“最终验收续记”。
## Cursor 重复 Skills 修复记录（2026-12-04）

用户确认六插件 `/` 命令可调用 Skills，并反馈列表出现重复。排查发现旧 `mcu-workbench` 聚合插件与六插件大量重叠，`them-observability` 另有 12 个 Skill ID 与 `them-delivery` 重复。两者已完整移入 `C:\Users\shuaitan2\.cursor\plugins\backups\six-them-deduplicated-20261204`，未删除文件。Cursor `local` 目录现在仅有六个目标插件；静态盘点 96 个 Skill ID，重复数为 0。运行中的 Cursor 插件索引尚未重载验证；如旧条目仍缓存，重载插件或重启后再查看 `/` 菜单。该处理补充并替代先前“保留聚合插件与 observability”的本地安装状态记录。

## 用户确认与最终验收续记（2026-12-04）

- 用户确认 Cursor `/` 命令可以正常调用 Skills。随后 Cursor 插件日志 `C:\Users\shuaitan2\AppData\Roaming\Cursor\logs\20261204T160421\window3\exthost\anysphere.cursor-agent-host\Cursor Plugins.log` 于 16:39:35—16:39:37 记录本地六个 THEM 插件均 loaded，6 个 local plugins、16 个总插件、0 failures。去重后本地 Skill ID 静态扫描结果为 96 个、重复 0。
- A-02/A-03 的 Cursor 部分按用户报告和加载日志确认；未据此声称逐条核验全部 24 条命令。用户确认 Codex 也可以使用 Skills，A-06 按用户报告记为通过；尚未留存版本、具体 `$skill-id` 和调用截图。
- A-05 的 Verification 既有 Jest 基线失败仍存在（4/5 suites、13/14 tests）；测试/mapper 与 HEAD 一致，断言数量落后于 7 项 canonical mapper。此次仅清理 Cursor 加载目录，没有重跑仓库测试。
- 阶段性 Review 准备记录：当时测试、参数透传与 Verify 尚未全通过，故未启动 Final Review；这些问题已在最终验收前解决。



## Codex Skills 用户确认补录（2026-12-04）

用户确认 Codex 也可以使用 Skills。A-02/A-06 据此按用户报告通过；A-03 的两端可调用性已确认，但宿主参数透传没有单独复核。当前剩余门禁为参数透传与 Verification 既有 Jest 断言失败。Final Review 仍未启动，因为 Workflow 规定的前置验证尚未全部通过。


## 最终 Review 与 Gate 结论（2026-12-04）

- Spec A-01 至 A-07 已逐项复核并通过。Cursor CLI 3.32.25；Codex Desktop package 26.1123.13983.0；用户确认两端 Skills 可调用并已核验参数透传。Cursor 最新重载日志显示六个目标本地插件 loaded、0 failures；去重后 96 个 Skill ID、0 重复。
- Verification 原有 Jest 断言已由 6 修正为 7，匹配当前 `skill-map.json` 中七个 canonical Skill；全量 Jest 5/5 suites、14/14 tests 通过。`validate`、`validate:manifests`、`validate:links` 均通过。
- Final Review 与 `tools-quality final-gate`：通过。无 C/C++ 固件源代码或构建目标变更；Cppcheck、MISRA、Map、Unity、板级与产品 SOLID 检查不适用。`git diff --check` 通过（仅有换行符风格提示）。
- Task T-007 完成。本需求已推送至六仓库 `public/develop`；Workflow 的既有无关文档仍保留在本地、未提交。


## GitHub 推送记录（2026-12-04）

六个仓库的需求提交均已推送到 `public/develop`，远端 SHA 经 GitHub 分支读取核对与本地一致：Architecture `477836768ba92dd254ce0ce64c56c117cbfd74f2`；Delivery `c532c1253d0636ef313f3c8446bd4b876acd43f0`；Hardware `a0ecaa9a598f34d8e1ac3f65f4cfc28c8716620`；Project Management `c6ae092d7ed3441426ee80bbfc8e3f6a761d5043`；Verification `cb2eb9e28b1a5a5342dfe8391e85d32299c01241`；Workflow `018b8901c39075ad2b9b51976bb71497c5408f58`。PM 随后另有一笔仅更新推送记录的提交。Workflow 仓库预存的 `task.md` 与 2026-12-03 feedback 文件保持未提交。

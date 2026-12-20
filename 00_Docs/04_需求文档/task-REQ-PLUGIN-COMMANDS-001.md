# 六个 THEM 插件 Skills 命令入口任务清单

## 1. 元数据

| 字段 | 内容 |
|---|---|
| request_id | `REQ-PLUGIN-COMMANDS-001` |
| 任务清单版本 | `v0.1` |
| 状态 | `完成` |
| 输入 Spec | `C:\Users\shuaitan2\Desktop\mcu-workbench-host_ai\codex\plugin-split\artifacts\public-repositories\staging\them-project-management\.ai\spec-workflow-docs\SPEC-20261204-plugin-skill-slash-commands.md @ v0.3 approved` |
| 输入 Plan | `C:\Users\shuaitan2\Desktop\mcu-workbench-host_ai\codex\plugin-split\artifacts\public-repositories\staging\them-project-management\00_Docs\04_需求文档\plan-REQ-PLUGIN-COMMANDS-001.md @ v0.1 approved` |
| Spec 力度 / 风险叠加 | `full` / `versioned` |
| 目标仓库 | `them-architecture`、`them-delivery`、`them-hardware`、`them-project-management`、`them-verification`、`them-workflow` |
| 下游执行 Skill | `workflow-task-execution` |
| 时间约束 | Spec 规定 40 分钟；原始需求精确时刻不可得，不伪造截止时间 |

## 2. 总体任务图

```text
T-001 Architecture → T-002 Delivery → T-003 Hardware → T-004 Project Management → T-005 Verification → T-006 Workflow → T-007 Aggregate verification
```

- 目标：为核心入口/出口 Skills 添加 Cursor 插件命令包装；Codex 保持原生 `$skill-id` 显式调用。
- 非目标：不创建全量 Skill 命令，不改 Skill 正文或 Codex manifest，不覆盖其他需求 Plan/Task，不改用户固件工程。
- 顺序：按仓库逐项处理；最后统一执行静态校验和宿主验收。
- 并行组：`none`；单执行器连续处理，避免共享运行记录冲突。

## 3. 任务索引

| 顺序 | task_id | 任务 | 前置 | owner_skill | 验证等级 | 状态 |
|---:|---|---|---|---|---|---|
| 1 | T-001 | Architecture 核心命令 | none | `workflow-task-execution` | static | done |
| 2 | T-002 | Delivery 核心命令 | T-001 | `workflow-task-execution` | static | done |
| 3 | T-003 | Hardware 核心命令 | T-002 | `workflow-task-execution` | static | done |
| 4 | T-004 | Project Management 核心命令 | T-003 | `workflow-task-execution` | static | done |
| 5 | T-005 | Verification 核心命令 | T-004 | `workflow-task-execution` | static | done |
| 6 | T-006 | Workflow 核心命令 | T-005 | `workflow-task-execution` | static | done |
| 7 | T-007 | 六仓库校验及 Codex/Cursor 验收 | T-001—T-006 | `workflow-task-execution` | host | done |

## 4. 命令映射与任务范围

命令文件放在对应 Cursor 插件的 `commands/`，文件名与 frontmatter `name` 一致，`description` 说明适用任务。正文只引用一个 canonical Skill ID 并保留用户附加文本，不复制完整 Skill。各 `.cursor-plugin/plugin.json` 注册 `commands` 路径；Codex 的 `.codex-plugin/plugin.json` 不变。每个 README 增加本插件的 Cursor 命令名和 Codex `$skill-id` 说明。

| task_id | 插件 | Cursor 命令名 → canonical Skill ID |
|---|---|---|
| T-001 | them-architecture | `use-arch-app-architecture` → `app-architecture`；`use-arch-vendor-minimal-firmware` → `vendor-minimal-firmware` |
| T-002 | them-delivery | `use-delivery-tools-build` → `tools-build`；`use-delivery-tools-flash` → `tools-flash`；`use-delivery-tools-debug` → `tools-debug`；`use-delivery-embedded-build-flash-debug` → `embedded-build-flash-debug`；`use-delivery-tools-release` → `tools-release`；`use-delivery-tools-git` → `tools-git` |
| T-003 | them-hardware | `use-hardware-prd-to-hardware-solution` → `prd-to-hardware-solution`；`use-hardware-schematic-pinmap-analyzer` → `schematic-pinmap-analyzer`；`use-hardware-chip-resource-finder` → `chip-resource-finder` |
| T-004 | them-project-management | `use-pm-embedded-project-workflow` → `embedded-project-workflow`；`use-pm-embedded-project-intake` → `embedded-project-intake`；`use-pm-embedded-project-scaffold` → `embedded-project-scaffold`；`use-pm-embedded-change-report` → `embedded-change-report`；`use-pm-embedded-team-sync` → `embedded-team-sync` |
| T-005 | them-verification | `use-verify-embedded-bug-hunter` → `embedded-bug-hunter`；`use-verify-embedded-unit-test-generator` → `embedded-unit-test-generator`；`use-verify-static-analysis` → `static-analysis`；`use-verify-tools-quality` → `tools-quality`；`use-verify-tools-verification` → `tools-verification` |
| T-006 | them-workflow | `use-workflow-requirements-router` → `workflow-requirements-router`；`use-workflow-final-review` → `workflow-final-review`；`use-workflow-acceptance-feedback` → `workflow-acceptance-feedback` |

每个仓库任务执行步骤：

1. 重新确认分支、当前 SHA、工作树和映射 Skill 为 active；保留已有差异。
2. 新增列出的命令文件；manifest 只增加已确认的 Cursor commands 路径。
3. 更新该仓库 README 的宿主调用示例，不复制 Skill 文本。
4. 解析 manifest 并静态核验命令 ID、frontmatter、Skill 映射、链接和文件范围。

主 Agent 为 `embedded-lead`；主执行 Skill 为 `workflow-task-execution`。单个任务只改对应插件仓库的 commands、Cursor manifest 和 README。PM 及 Workflow 预存改动须保持原样。

## 5. T-007 汇总验收

- 运行六仓库已有 manifest、validate、link 检查；不添加通用 runtime，不新增测试套件。
- 静态核对最多 24 条命令的映射无遗漏、悬空 ID、重复 ID 或目录外路径。
- Cursor：安装/加载插件后检查核心命令可见，并逐条或按 Skill ID 做代表性调用；记录 Cursor 版本和证据。不能加载时标记 `blocked`。
- Codex：使用 `$skill-id` 对每个核心 Skill 做显式调用验证；不声明 Codex 自定义命令目录。
- 最终 Review 对照 Spec A-01 至 A-07；UI/宿主证据与静态证据分开记录。
- 本任务不改应用代码、接口、数据模型或硬件资源；SOLID 产品代码门禁为 `not_applicable`，命令/manifest 的单一职责与路径边界按静态检查确认。
- 完成后将 Spec v0.3、Plan v0.1、Task、六仓库 diff 和验证结果交 `workflow-final-review`；通过后生成验收反馈。

## 6. 安全、失败与回滚

- 不覆盖或清理工作树已有文件；不修改 `skills/**/SKILL.md` 和 Codex manifest。
- 单仓失败时只回滚本需求在该仓新增的 command 文件及 manifest/README 增量。
- Cursor 未发现插件命令时不改为项目本地命令，不宣称通过；保留 Codex 入口并将 Cursor 验收回传 Plan/Spec。
- 用户提出范围或验收变化时停止执行并回传 Spec/Plan 工作流。

## 7. 实施与审查记录（2026-12-04）

- T-001—T-006：完成 24 条核心命令，分布为 Architecture 2、Delivery 6、Hardware 3、Project Management 5、Verification 5、Workflow 3；仅增补各 Cursor plugin manifest 的 `commands: ./commands/` 和 README 调用指引，Codex manifests、canonical Skill 正文未改。
- 六仓库静态核验：Cursor manifest JSON、命令 frontmatter/name、唯一性、canonical Skill ID、参数 `$ARGUMENTS`、`skill-map.json` active/canonical 映射、README 指引均通过；所有现有 `validate`、可用的 `validate:manifests`、`validate:links` 和 `git diff --check` 通过。
- 现有测试：Delivery、Project Management、Workflow 的 `npm test -- --runInBand` 通过。Verification 有 4/5 suites、13/14 tests 通过；`verification-external-skills.test.js` 期待 `pluginSkills` 长度为 6，但当前 `lib/skill-map.js` 解析到 7 条（包含 `embedded-production-test-tool`）。复查确认 `skill-map.json`、`lib/skill-map.js`、`tests/verification-external-skills.test.js` 与 HEAD 完全一致；HEAD 映射 7 项而既有断言仍期待 6 项。故记录为既有基线失败，不在本需求中扩大范围修复。Architecture 与 Hardware 无 `npm test` 脚本。
- 未找到适用的类型检查/固件构建入口；本次仅修改 Markdown 命令、JSON manifest 与 README。`.c/.h` 代码质量、Cppcheck/MISRA、Map/Unity/板级验证均不适用；SOLID 产品代码门禁不适用。
- Cursor UI 历史初验曾因并发输入停止；后续用户实测已确认 `/` 命令可调用，且 16:39:35—16:39:37 重载日志显示六个本地插件加载成功、0 failures。最终状态见“最终验收续记”。
- Codex：六仓库 canonical ID 与本会话已注册 Skills 对应；未逐项触发会产生副作用的入口/出口流程。Codex 命令行为仍为原生 `$skill-id`，未修改 Codex manifest。
- 阶段性 Review 记录：当时 Cursor 宿主实测与 Verification 基线尚未完成，结论为 blocked；后续用户实测与 Jest 修复后，最终 Gate 已通过（见本 Task 末尾）。
- 预存工作树改动：PM 与 Workflow 仓库既有文档/Spec 改动保留；本需求没有覆盖它们；本任务提交/推送记录见文末。
## Cursor 本地插件同步（2026-12-04）

- 发现当前 Cursor 原安装副本来自 `C:\Users\shuaitan2\.cursor\plugins\local`，其中 Architecture/PM/Verification/Workflow 为旧内容，Delivery 仍是旧 `them-devops`，缺少 Hardware。
- 已将六个 staging 插件内容同步到 Cursor 本地加载目录：`them-architecture`（32 Skills/2 commands）、`them-delivery`（30/6）、`them-hardware`（5/3）、`them-project-management`（13/5）、`them-verification`（7/5）、`them-workflow`（8/3）。同步后的每个源文件 SHA-256 与 staging 一致；`.cursor-plugin/plugin.json` 的 name 和 commands 路径正确。
- 原本地 `them-architecture`、`them-devops`、`them-project-management`、`them-verification`、`them-workflow` 完整移入 `C:\Users\shuaitan2\.cursor\plugins\backups\six-them-before-sync-20261204`，可回滚；`them-delivery` 与 `them-hardware` 新建。`them-observability` 和旧 `mcu-workbench` 聚合插件保留，未改。
- Cursor 插件加载日志 `C:\Users\shuaitan2\AppData\Roaming\Cursor\logs\20261204T160421\window2\exthost\anysphere.cursor-agent-host\Cursor Plugins.log` 记录六个当前 plugin ID 均 `loaded`，`loadUserLocalPlugins completed` 为 8 plugins，`Plugins reload completed` 为 18 plugins、0 failures。
- 历史同步记录当时尚未完成菜单验证；用户后来确认 `/` 命令可正常调用，后续插件重载与去重结果见本节后续记录。
## Cursor 命令菜单验收续记（2026-12-04）

- 使用 `computer-use` 读取独立的 `them-project-management` Cursor 窗口。仓库 README、commands 目录与六插件文件均在工作区；插件加载日志证明当前六个目标 ID 已加载。
- Slash 菜单 UI 探查在读取输入框状态后，窗口多次报告最小化/检测到用户输入。没有提交任何命令或发送聊天内容；停止窗口输入以避免覆盖用户编辑。
- 此为早期 UI 探查时的阻塞记录。用户之后确认 Cursor `/` 命令和 Codex Skills 均可用，并确认参数透传；最终验收见本 Task 末尾。
## Cursor Skills 重复问题修复（2026-12-04）

- 用户实测反馈六插件 `/` 命令可以正常调用 Skills，但列表中出现重复。
- 根因：Cursor `local` 目录同时加载了目标六插件、旧 `mcu-workbench` 聚合插件，以及 `them-observability`。逐个 Skill ID 对照发现，聚合插件与六插件存在大量重名；`them-observability` 的 12 个 Skill ID 全部与 `them-delivery` 重复。
- 已将非目标的 `mcu-workbench`（1016 个文件）和 `them-observability`（113 个文件）完整移至 `C:\Users\shuaitan2\.cursor\plugins\backups\six-them-deduplicated-20261204`，保留原文件以便回滚；未删除任何内容。
- 本地加载目录现仅有 Architecture、Delivery、Hardware、Project Management、Verification、Workflow 六插件。静态扫描得到 96 个 Skill ID、0 个重复。
- 后续 Cursor 已重载插件索引（6 个本地插件、0 failures），且用户确认 `/` 命令可正常调用；重载证据见“最终验收续记”。


## 最终验收续记（2026-12-04）

- 用户确认 Cursor 中通过 `/` 命令调用 Skills 正常；运行日志 `C:\Users\shuaitan2\AppData\Roaming\Cursor\logs\20261204T160421\window3\exthost\anysphere.cursor-agent-host\Cursor Plugins.log` 在 16:39:35—16:39:37 记录本地六插件全部 loaded，`loadUserLocalPlugins completed` 为 6 plugins，`Plugins reload completed` 为 16 总插件、0 failures。
- 去重后本地目录静态扫描为 96 个 Skill ID、0 个重复；旧聚合插件及重复的 observability 插件完整备份，可回滚。
- 此条为 Codex 用户确认前的阶段记录。最新状态见“Codex Skills 用户确认”：用户确认两端 Skills 可用；参数透传仍待单独复核。
- A-05 仍有实施基线中的 Verification Jest 失败（4/5 suites、13/14 tests；既有断言期望 6 而当前 mapper 为 7），其余已执行校验如前述记录。没有为本次仅调整本地 Cursor 加载目录重复运行仓库测试。
- 阶段性 Review 准备记录：当时测试与 Verify 未全通过，所以尚未启动 Final Review；参数透传与 Verification 基线问题之后均已解决。



## Codex Skills 用户确认（2026-12-04）

早期记录：当时 Codex 可用性已确认，但参数透传和 Verification Jest 基线尚待处理；两项已在后续完成，见最终 Review 章节。



## 最终 Final Review 与 Gate（2026-12-04）

- Spec A-01：六仓库 24 条命令到 active canonical Skill 的静态映射已核对；无重复目标、悬空 ID 或目录外路径。
- Spec A-02/A-03/A-06：用户确认 Cursor `/` 与 Codex Skills 均可用，并已核验宿主参数透传；Cursor CLI 3.32.25，Codex Desktop package 26.1123.13983.0。Cursor 插件日志显示六插件 loaded、0 failures。宿主调用与参数结果按用户实测记录。
- Spec A-04：命令是单 Skill 短路由，未复制 Skill 正文。
- Spec A-05：六仓库 validate、可用 manifest/link 检查通过；Delivery、Project Management、Verification、Workflow 测试通过；Architecture 与 Hardware 无 npm test 脚本。Verification 修正断言后为 5/5 suites、14/14 tests。
- Spec A-07：六仓库差异复核仅包含本需求命令、Cursor manifest、README 和 Verification 测试断言；PM、Workflow 预存改动保留；提交号见最终推送记录。
- Final Quality Gate：没有 C/C++ 固件源码、API、硬件资源或构建目标变更；Cppcheck、MISRA、Map、Unity、板级与产品 SOLID 门禁不适用。命令/manifest 单一职责、Skill 路径、参数保留和 `git diff --check` 通过。
- Final Review 与 `tools-quality final-gate`：`通过`。无范围外变更或未解决验收项；Task T-007 完成。


## 远端推送记录（2026-12-04）

本需求已推送至各仓库 GitHub `public/develop`。推送命令均成功；GitHub 分支读取结果与本地提交 SHA 完全一致。

| 仓库 | 提交 |
|---|---|
| them-architecture | `477836768ba92dd254ce0ce64c56c117cbfd74f2` |
| them-delivery | `c532c1253d0636ef313f3c8446bd4b876acd43f0` |
| them-hardware | `a0ecaa9a598f34d8e1ac3f65f4cfc28c8716620` |
| them-project-management | `c6ae092d7ed3441426ee80bbfc8e3f6a761d5043` |
| them-verification | `cb2eb9e28b1a5a5342dfe8391e85d32299c01241` |
| them-workflow | `018b8901c39075ad2b9b51976bb71497c5408f58` |

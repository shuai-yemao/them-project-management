# THEM Project Management 迁移与回退

历史基线 [6cb1f1a](https://github.com/shuai-yemao/them-project-management/tree/6cb1f1a) 为 `mcu-workbench-project-management@them-project-management`，正式身份为 `them-project-management@them-project-management`。原有 2 个入口，现有 21 个。下表给出每个旧入口的去向，拆分后的推荐起点只覆盖相应任务。

1. 记录来源 URL、分支、安装版本、启用状态和自定义改动。保留可恢复的旧版本副本或提交。已使用正式来源可直接升级。
2. 同名市场若固定在 develop，先在独立环境验证 main。保留开发来源的用户可跳过切换。若客户端拒绝同名来源，先备份并确认其他插件不依赖它，再手动移除旧注册，按安装页重新添加。
3. 核对新会话的版本、图标和下表中的常用技能。避免新旧身份同时响应，失败时停用新来源、恢复已保存的旧提交与启用状态。不要删除项目文件。

| 旧 ID | 迁移方式 | 当前入口 |
|---|---|---|
| `embedded-team-sync` | 本插件保留 | `embedded-team-sync` |
| `workflow-document-context` | 按任务选择新入口 | `embedded-project-governance` |
| `git-repository-audit` | 自 THEM Delivery 迁入本插件 | `git-repository-audit` |
| `git-branch-worktree` | 自 THEM Delivery 迁入本插件 | `git-branch-worktree` |
| `git-change-commit` | 自 THEM Delivery 迁入本插件 | `git-change-commit` |
| `git-integration` | 自 THEM Delivery 迁入本插件 | `git-integration` |
| `git-remote-sync` | 自 THEM Delivery 迁入本插件 | `git-remote-sync` |
| `git-tags` | 自 THEM Delivery 迁入本插件 | `git-tags` |
| `git-recovery` | 自 THEM Delivery 迁入本插件 | `git-recovery` |
| `embedded-project-scaffold` | 迁出至 THEM Architecture | `embedded-project-scaffold`（THEM Architecture） |
| `embedded-architecture-planner` | 迁出至 THEM Architecture | `embedded-architecture-planner`（THEM Architecture） |

新增入口和分工见[完整清单](skills.md)。

旧文档上下文功能的记录先保留，由文档治理入口核对归属。安装本插件不会自动清理项目。

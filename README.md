# THEM Project Management

**当前版本 1.3.0** · [自动发布与恢复](docs/release.md)

接手嵌入式项目，整理需求、里程碑和交接文档。

[安装](docs/installation.md) · [快速上手](docs/getting-started.md) · [技能清单](docs/skills.md) · [迁移](docs/migration.md) · [排障](docs/troubleshooting.md) · [开发](docs/development.md) · [更新记录](CHANGELOG.md) · [MIT 许可](LICENSE)

![功能示意 · 接手已有固件项目](assets/previews/project-management.png)

新项目从产品需求整理软件范围、阶段目标与验收条件。接手已有工程时，先核对目录、构建说明和项目文档，再列出未决事项、负责人及下一步。支持文档治理、团队同步和变更报告。

## 在 Codex 中安装

首次添加正式市场，只需运行一次。已有旧版请先看[迁移表](docs/migration.md)。

```sh
codex plugin marketplace add shuai-yemao/them-project-management --ref main
```

在「插件 → 浏览目录」搜索 **THEM Project Management**，确认开发者 TNSH，选择「安装插件」。新建会话，选择该插件并试试下面的请求。

> 只读接手这个工程，列出当前目标、可用构建入口和最需要核实的三个问题。

交接清单按已核实、待确认和下一步分组。每个里程碑列出交付物及验收依据。

[查看 21 个技能及适用场景](docs/skills.md) · [更多示例](docs/getting-started.md)

## 依赖与协作

以下组合由你按任务选择，不会自动安装其他插件。

| 任务 | 插件 | 能力依据 | 使用条件或缺少时的处理 |
|---|---|---|---|
| 接手已有固件项目 | 本插件可独立使用 | [embedded-project-intake](skills/embedded-project-intake/SKILL.md) | 接手工程需要可读的项目文件。生成报告或同步文档前确认写入范围，缺少资料时保留待核实项。 |
| 逐项澄清高风险需求 | [THEM Workflow](https://github.com/shuai-yemao/them-workflow#readme)（可选） | [workflow-requirements-challenge](https://github.com/shuai-yemao/them-workflow/blob/main/skills/workflow-requirements-challenge/SKILL.md) | 保留待决问题与决策人，手工确认范围 |
| 把验收条件转成系统测试 | [THEM Verification](https://github.com/shuai-yemao/them-verification#readme)（可选） | [embedded-test-documentation](https://github.com/shuai-yemao/them-verification/blob/main/skills/embedded-test-documentation/SKILL.md) | 手工维护需求与用例对照表 |

## 更新与常见问题

**如何更新？** 在「插件 → 市场」找到 THEM Project Management，点击「升级」，新建会话核对版本和技能。

**为何仍看到旧版？** 先核对市场是否固定在 develop，再检查是否选中了旧插件。参考[安装排障](docs/troubleshooting.md)。

THEM Project Management 为嵌入式产品与固件项目提供项目流程、文档治理和团队协作 Skills。仓库包含 21 个 Skills，以及本地注册表、插件清理工具、校验脚本和自动化测试。

## 项目模式

- **新项目开发**：从产品需求和软硬件方案开始，逐步建立产品资料仓库、最小固件工程、项目规范与验证入口。产品资料模板默认使用 [`embedded-product-project`](https://github.com/shuai-yemao/embedded-product-project)，固件工程模板默认使用 [`embedded_framework`](https://github.com/shuai-yemao/embedded_framework)。
- **旧项目接手**：先盘点仓库、文档、构建和团队规则，保留既有目录与已验证行为，再提出可追溯的补齐建议。

统一流程入口是 [`embedded-project-workflow`](skills/embedded-project-workflow/SKILL.md)；正式项目文档、索引和 README 政策由 [`embedded-project-governance`](skills/embedded-project-governance/SKILL.md) 负责。二者分别处理流程路由与文档治理。

## 主要能力

- **项目流程**：识别新旧项目模式，组织阶段顺序、输入输出、交接 Skills 和关键确认门禁。
- **文档治理**：定义项目文档类型、格式、来源、索引与生命周期；审查 README 是否适合作为读者入口。
- **团队与代码规范**：维护共享项目状态、AI 编辑边界、编码/注释规范、接手报告和变更报告。
- **需求与工程设计**：支持 MRD/PRD、应用逻辑和产品仓库模板接入。固件架构规划与最小固件脚手架由 THEM Architecture 承担。
- **Git 仓库操作**：提供仓库审计、分支与 worktree、变更提交、集成、远端同步、标签和受控恢复。
- **项目文档正文**：支持项目计划、软件需求规格（SRS）和合并用户/运维内容的用户手册；适用性、路径和索引由 Governance 管理。
- **旧数据清理**：Governance 提供单项目 Doc Context 清理 CLI，默认 dry-run；详细调用方式与安全前提见[清理契约](skills/embedded-project-governance/references/legacy-context-cleanup.md)。

## 仓库结构

| 路径 | 内容 |
| --- | --- |
| `skills/` | 各项能力的 canonical Skills 和参考文档 |
| `scripts/`、`lib/` | Skill 注册/投影、manifest 与链接校验等插件工具 |
| `tests/` | Skill、插件元数据、投影和工具的自动化测试 |
| `skill-map.json` | 本插件 Skill ID、canonical source 与 projection 路径 |
| `plugin.json`、`descriptor.json`、`.codex-plugin/`、`.cursor-plugin/` | 插件与宿主注册信息 |

## Cursor 安装

Cursor 本地安装：

```sh
git clone https://github.com/shuai-yemao/them-project-management.git ~/.cursor/plugins/local/them-project-management
```

更新本地 clone 后，在 Cursor 执行 **Developer: Reload Window**。插件不会在加载或更新时扫描、迁移或清理项目数据。

## 开发与验证

需要 Node.js 18 或更高版本。在仓库根目录运行：

```sh
npm ci
npm test
npm run validate
npm run validate:manifests
npm run validate:links
```

如需将本插件 Skills 投影到一个项目，显式指定项目根目录：

```sh
npm run sync:skills -- --project-root /absolute/path/to/project
```

## 许可证

MIT，见 [LICENSE](LICENSE)。

## 常用命令

Cursor 命令 /use-pm-embedded-project-workflow, /use-pm-embedded-project-intake, /use-pm-git-change-commit, /use-pm-embedded-change-report, /use-pm-embedded-team-sync

Codex 可直接调用 $embedded-project-workflow, $embedded-project-intake, $git-change-commit, $embedded-change-report, $embedded-team-sync

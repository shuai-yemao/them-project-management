# THEM Project Management

**当前版本 1.1.1** · [自动发布与恢复](docs/release.md)

THEM Project Management 为嵌入式产品与固件项目提供项目流程、文档治理和团队协作 Skills。仓库包含 16 个 Skills，以及本地注册表、插件清理工具、校验脚本和自动化测试。

## 项目模式

- **新项目开发**：从产品需求和软硬件方案开始，逐步建立产品资料仓库、最小固件工程、项目规范与验证入口。产品资料模板默认使用 [`embedded-product-project`](https://github.com/shuai-yemao/embedded-product-project)，固件工程模板默认使用 [`embedded_framework`](https://github.com/shuai-yemao/embedded_framework)。
- **旧项目接手**：先盘点仓库、文档、构建和团队规则，保留既有目录与已验证行为，再提出可追溯的补齐建议。

统一流程入口是 [`embedded-project-workflow`](skills/embedded-project-workflow/SKILL.md)；正式项目文档、索引和 README 政策由 [`embedded-project-governance`](skills/embedded-project-governance/SKILL.md) 负责。二者分别处理流程路由与文档治理。

## 主要能力

- **项目流程**：识别新旧项目模式，组织阶段顺序、输入输出、交接 Skills 和关键确认门禁。
- **文档治理**：定义项目文档类型、格式、来源、索引与生命周期；审查 README 是否适合作为读者入口。
- **团队与代码规范**：维护共享项目状态、AI 编辑边界、编码/注释规范、接手报告和变更报告。
- **需求与工程设计**：支持 MRD/PRD、应用逻辑、软硬件架构规划、最小固件工程构建及模板接入。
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

## 安装

Codex：

```sh
codex plugin marketplace add shuai-yemao/them-project-management
codex plugin add them-project-management@them-project-management
```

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

## Core Skill commands

Cursor: /use-pm-embedded-project-workflow, /use-pm-embedded-project-intake, /use-pm-embedded-project-scaffold, /use-pm-embedded-change-report, /use-pm-embedded-team-sync

Codex: invoke $embedded-project-workflow, $embedded-project-intake, $embedded-project-scaffold, $embedded-change-report, $embedded-team-sync

# THEM Project Management

THEM 是 **TNSH's Embedded** 的缩写。THEM Project Management 管理嵌入式项目的团队协作状态和文档上下文，包含 Team Sync 与 Doc Context 两项 Skills，并提供项目文档上下文 API/CLI。

本仓库独立维护十二个 Skills、Doc Context runtime/CLI、最小本地 contracts/link helper、Skill map、测试和校验工具。`workflow-document-context` 保持原 Skill ID 与项目数据格式；根仓库兼容命令会在 T-010 切换后委托给本仓库。

## 安装与更新

### Codex

```sh
codex plugin marketplace add shuai-yemao/them-project-management
codex plugin add mcu-workbench-project-management@them-project-management
```

刷新 GitHub 来源：

```sh
codex plugin marketplace upgrade them-project-management
```

之后在 Codex 插件管理界面更新已安装插件。

### Cursor 本地插件

```sh
git clone https://github.com/shuai-yemao/them-project-management.git ~/.cursor/plugins/local/them-project-management
```

更新时在本地仓库运行 `git pull`，然后在 Cursor 执行 **Developer: Reload Window**。

## 功能

- `embedded-team-sync`：初始化和维护 `.ai/TEAM_RULES.md`、`PROJECT_STATUS.md`、`SKILL_REGISTRY.md`、追加式 `TASK_LOG.md`，保护既有项目数据并记录任务状态、阻塞和验证证据。
- `workflow-document-context`：管理 README 受管区块、文档/需求/决策索引、生命周期、版本关系、对话 handoff 和按 request/conversation 选择的最小上下文。
- `embedded-change-report`、`embedded-llm-guardrails`、`embedded-project-intake`、`market-mrd-analyst`：维护工程变更报告、LLM 边界、工程接手分析及市场 MRD 流程。
- Doc Context runtime/CLI：项目扫描、初始化、同步、校验、文档/对话/决策登记、handoff、草稿提升和归档。
- Codex 与 Cursor 单插件注册、包内 Skill map、Markdown link validator、受保护 Skill 投影和 Jest/CI 验证。

## Doc Context CLI

从插件仓库根目录调用；所有项目操作都要明确指定目标工程路径：

```sh
node scripts/document-context-api.js design --root /absolute/path/to/project
node scripts/document-context-api.js scan --root /absolute/path/to/project
node scripts/document-context-api.js init --root /absolute/path/to/project --write
node scripts/document-context-api.js sync --root /absolute/path/to/project --write
node scripts/document-context-api.js validate --root /absolute/path/to/project
node scripts/document-context-api.js context --root /absolute/path/to/project --profile request --request-id REQ-001
```

README 只更新 `mcu-workbench:readme-managed` 标记区块。`TASK_LOG.md` 默认追加；过期 `base_revision` 会标记 stale，不会静默覆盖。Team Sync 与 Doc Context 分别维护总体项目状态和对话级 handoff，可用稳定 request/conversation ID 相互引用，不复制对方主数据。

## 开发与验证

需要 Node.js 18 或更高版本：

```sh
npm ci
npm test
npm run validate
npm run validate:manifests
npm run validate:links
npm run prepare:skill-links
```

显式投影 Skill 到目标工程：

```sh
npm run sync:skills -- --project-root /absolute/path/to/project
```

Doc Context 的兼容 npm aliases：`document-context:design`、`scan`、`init`、`sync`、`validate`、`context`、`promote` 和 `archive`。完整 CLI 还支持 `register-document`、`register-conversation`、`register-decision` 与 `handoff` actions。

## 更新记录

### 1.0.0 — 2026-12-02

- 从冻结源提交 `98cbc31ce23fafe41393599cd817d0e37d325d19` 拆分 Project Management 插件并保留原插件 Git 历史。
- 将 Team Sync、Doc Context、对应 runtime/CLI 与六个根级 Doc Context 测试纳入独立仓库；新增从 Claude layering 混合测试拆出的 README/Doc Context owner coverage。
- 增加本地 Skill map、契约/link helpers、受保护投影、双宿主 manifests、MIT 许可证和 CI。
- GitHub 更新入口和 Cursor 本地 clone/更新流程已记录；Codex/Cursor 宿主验证在发布证据中记录。

## 许可证

MIT，见 [LICENSE](LICENSE)。

## 硬件 Skills 迁移

`chip-driver-manual`、`chip-resource-finder` 已迁入 THEM Hardware 插件，Skill ID 保持原样。

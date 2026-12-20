# 旧 Doc Context 数据清理契约

仅在用户要求清理旧数据并指定一个项目根目录时使用。数据不迁移；不扫描或批量查找其他项目。

## 固定目标

- `<project-root>/.mcu-workbench/document-context/`
- `<project-root>/.mcu-workbench/document-context.json`

除此之外不得删除任何文件/目录，不得编辑 README。

## 命令

以下命令运行 T-006 提供的工具；插件 Skill 的 catalog 注册在后续集成任务完成后生效。

```text
node skills/embedded-project-governance/scripts/cleanup-legacy-doc-context.js --project-root <absolute-path>
node skills/embedded-project-governance/scripts/cleanup-legacy-doc-context.js --project-root <absolute-path> --apply
```

第一条命令仅 dry-run 并输出精确目标。`--apply` 是不可恢复的删除：运行期间必须是单写者，不能有其他进程修改、重命名、替换或创建项目根及目标路径组件；若无法确保这一前提，不要运行 `--apply`。工具每次输出该前置条件。工具不得由插件加载、升级或项目自动路由触发。

## 安全和结果要求

- 必须提供单一绝对项目根目录；拒绝相对路径、缺失根、非目录根和多目标输入。
- canonicalize 项目根及每个现存路径组件。拒绝项目根自身、祖先或目标路径中 `lstat().isSymbolicLink()` 可证明的名称代理链接（symlink/junction），并比较规范化路径；确认解析后的两个固定目标严格位于 canonical project root 内。任意非名称代理 reparse tag 不在本工具承诺范围。
- 不遍历项目树。不得跟随链接到根目录外；不得触碰 `.mcu-workbench` 的其他内容或任何 README。
- 输出 JSON 字段 `project_root`、`mode`、`apply_precondition`、`targets`、`errors`、`applied`。每个目标状态为 `would_delete`、`deleted`、`not_found`、`blocked` 或 `error`。
- 退出码：成功或目标不存在为 `0`；参数/用法错误为 `2`；安全校验或任一目标操作失败（包括部分 apply）为 `1`。失败时也输出逐项结果；不回滚已成功删除的目标。
- 通过临时目录测试 dry-run 无文件变化、apply 精准删除、相邻文件保留、非法根/链接拒绝、部分失败报告和重复运行行为。

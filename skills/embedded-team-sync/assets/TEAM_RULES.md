# 团队规则

## 开发协作约定

- 保持变更范围小而便于评审。
- 避免在单一任务中混入无关修改。
- 保留 `USER CODE BEGIN/END` 等生成代码保护区。

代码格式、命名、注释和分层约定以项目 `.ai/coding-standard.md` 为准；不要在本文件复制一份代码规范。

## 提交格式

使用简洁的工程提交格式：

```text
type(scope): summary
```

常见类型：`feat`、`fix`、`test`、`docs`、`build`、`refactor`、`chore`。

## 编辑边界

- 修改生产代码前先确认允许文件。
- 将 startup files、linker scripts、clock configuration、ISR、DMA、BSP、flash layout 和已验证硬件代码视为高风险区域。
- 未经明确确认，不要修改高风险区域。

## 验证规则

- 分别记录构建、测试、烧录和硬件验证。
- 不要把构建成功当作硬件验证。
- 不要把 mock 当作真实外设验证。
- 缺少证据时标记为 `未验证` 或 `待确认`。

## AI 使用规则

- 开始工作前读取 `.ai/TEAM_RULES.md` 和 `.ai/PROJECT_STATUS.md`。
- 面向硬件或生产代码编辑前，先生成任务确认说明。
- 每个任务后更新 `.ai/TASK_LOG.md`。
- 让 `.ai/PROJECT_STATUS.md` 保持足够新，便于交接。

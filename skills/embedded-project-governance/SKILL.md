---
name: embedded-project-governance
description: >-
  管理嵌入式产品和固件项目的正式文档类型、格式、归档映射、索引、来源与生命周期；审计既有项目文档并维护 README 的读者快速概览规则。适用于初始化新项目文档规范、接手旧项目时盘点文档、记录设计/需求/验证资料，或按用户确认更新项目 README。团队状态、代码风格和 AI 编辑边界分别交给对应 Skill。
---

# Embedded Project Governance

为嵌入式产品仓库与固件工程建立可追溯的正式文档治理规则。保持项目已有目录与权威文件；新项目按其所用模板映射，旧项目先审计再渐进补齐。

## 职责边界

- 本 Skill 唯一维护正式项目文档的分类、元数据、格式、索引、来源和生命周期规则，并检查 README 是否适合作为读者快速入口。
- `embedded-project-workflow` 决定新旧项目模式、阶段、门禁与调用顺序；本 Skill 不替代全局需求 Router、Challenge 或 Review Gate。
- `embedded-team-sync` 维护 `.ai/TEAM_RULES.md`、`PROJECT_STATUS.md`、`SKILL_REGISTRY.md`、追加式 `TASK_LOG.md` 和项目快照。
- `embedded-coding-standard` 维护 `.ai/coding-standard.md`、代码格式/命名/注释规范及格式化/静态检查配置。
- `embedded-llm-guardrails` 维护 AI 编辑规则与边界；`embedded-project-intake` 输出一次性旧工程接手报告；`embedded-change-report` 输出正式变更/发布报告。
- 正式项目文档记录批准事实和证据；AI 指令只链接正式文档，不复制完整正文，也不把推断写成已批准结论。

## 工作流程

1. 确认正在处理的项目根目录、项目模式、使用的产品/固件模板及其 branch/commit。无法确认的来源或版本标记为待核实。
2. 读取现有 README、项目文档、索引、模板结构和 `.ai/` 入口；先识别权威文件、已有路径、缺项、冲突和过期内容。
3. 新项目按 [文档类型与格式](references/document-model.md) 初始化类型映射、Markdown 元数据和 `DOCUMENT_INDEX.md`；旧项目保持现有树形结构，输出“已存在/缺失/冲突/未知”审计和渐进建议。
4. 依据实际项目类型映射文档到产品仓库或固件工程，不创建平行文档树；若模板没有文档根或多个根冲突，先向用户提出位置建议并等待确认。
5. 按 [README 政策](references/readme-policy.md) 审查项目 README。默认只报告问题和建议；任何 README 内容修改都必须先向用户展示修改目标并取得确认，保留有用的手写内容。
6. 按需将正式文档目录索引链接交给 Team Sync、Coding Standard、Guardrails 或 Change Report；各 Skill 自己创建和维护其权威产物。
7. 用户要求清理旧 Doc Context 数据时，按 [旧数据清理契约](references/legacy-context-cleanup.md) 为单个项目执行 dry-run；只有用户明确要求清理且提供目标项目根目录后，才运行 `--apply`。

## 关键约束

- 使用真实项目和模板证据。URL 可作为默认来源，本地 checkout 可覆盖；初始化时记录实际来源、分支或 commit。
- 正式 Markdown 文档使用稳定 ID、状态、版本、来源、owner 和关联项；具体字段见文档模型。
- 表格矩阵使用 CSV/XLSX；机器配置使用 YAML/JSON；架构/流程图使用 Mermaid 或保留原始设计格式；供应商手册、原理图、CAD 等保留原件并登记来源/版本。
- 项目 README 面向人类读者，提供项目画像、主要组成、高层架构、重要目录/工程入口、已确认的构建入口和详细资料链接。它不是文档注册表、任务日志或全量目录转储。
- 旧项目不搬迁文档树、不全仓重排格式、不自动重建模板。改动现有文件或覆盖冲突内容前先请求用户确认。
- 本 Skill 不自动清理项目文件，不在插件更新/加载时执行清理，不迁移旧 Doc Context 数据。

## 预期输出

- 新项目：文档类型/路径映射、所需索引/元数据约定、待确认来源列表及 README 快速入口建议。
- 旧项目：证据化文档清单、权威位置映射、缺失/冲突/未知项和渐进补齐建议；不将建议表述为已实施改动。
- 清理请求：单项目 dry-run 目标清单或显式 apply 的逐目标结果；不得宣称其他项目已清理。

## 参考资料

- [文档类型、格式和索引模型](references/document-model.md)
- [README 读者入口政策](references/readme-policy.md)
- [旧 Doc Context 清理契约](references/legacy-context-cleanup.md)

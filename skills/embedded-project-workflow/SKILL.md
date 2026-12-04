---
name: embedded-project-workflow
description: >-
  作为嵌入式产品项目的统一入口，识别新项目开发或既有项目接手，安排阶段顺序、关键确认门禁和 Project Management Skills 交接。适用于用户要求从零建立产品/固件项目、接手已有代码库或询问项目下一步流程。它只负责项目内流程，不代替 them-workflow 的需求路由、Challenge、Spec 或 Review Gate。
---

# Embedded Project Workflow

本 Skill 负责识别项目模式、给出阶段和所需输入输出、在关键决策点暂停，并将具体工作交给对应 Skill。它不是新的全局需求审批流程，也不复制项目文档、代码规范或团队状态规则。

## 路由流程

1. 确认项目路径/仓库、用户目标、是否已有源码，以及已有产品资料、硬件资料和构建材料。
2. 有既有代码/配置/项目历史时选 **旧项目接手**；尚无目标项目仓库且需要从需求开始建立时选 **新项目开发**。部分新旧混合时按旧项目接手保护已有资产，并只对用户明确的新子工程应用新项目步骤。
3. 输出所选模式、阶段顺序、各阶段负责 Skill、交付物和未确认项；不把项目扫描结论说成用户批准的需求或架构决定。
4. 按 [阶段与交接表](references/project-modes.md) 路由工作；门禁按 [阶段确认门禁](references/stage-gates.md) 执行。
5. 只读扫描、资料整理及不写入现有项目的草案可连续推进。需要写文件、创建仓库或对硬件执行操作时，先确认对应门禁。
6. 阶段完成后记录实际输出、证据、未验证项、风险和下一责任 Skill；验证与变更状态分别交给验证、Team Sync 和 Change Report 能力。

## 新项目与旧项目判断

- 新项目：用户目标需要从机会/需求基线推进到软硬件架构、产品仓库、最小固件工程、公共规则初始化和验证交接。
- 旧项目：存在既有源码、项目配置或长期资料；先做证据化 Intake 和治理审计，尊重现有目录、生成文件、已验证行为和团队记录，不自动改用模板或全仓格式化。
- 两种模式均使用 Governance 管正式项目文档规则；Team Sync、Coding Standard、Guardrails、Intake、Change Report 各维护自己的权威产物。

## 全局工作流边界

- `workflow-requirements-router`、`workflow-requirements-challenge`、`workflow-review-gate` 仍负责全局需求接收、澄清和 Spec 放行；本 Skill 不跳过或替代它们。
- 新项目需求由 MRD/PRD/应用逻辑 Skills 生成；本 Skill 只检查阶段交接输入是否具备。
- 架构与硬件能力按可用 Skill 路由；缺少硬件资料或硬件架构能力时列出缺口，不推测具体芯片、引脚、供电、时钟或器件参数。
- 模板默认来源、local path override、branch/commit 记录与目标确认规则由 Builder/Scaffold 执行；本 Skill 不复制模板使用细节。
- 本 Skill 不自动迁移或清理旧 Doc Context 数据，不执行批量项目发现，不直接修改模板仓库。

## 参考资料

- [新旧项目阶段、输入输出与负责 Skill](references/project-modes.md)
- [阶段门禁与放行条件](references/stage-gates.md)

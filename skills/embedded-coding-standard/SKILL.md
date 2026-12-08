---
name: embedded-coding-standard
description: >-
  嵌入式 C/C++ 编码规范查阅、本地规范符合性检查与第三方标准代码审查。当用户要初始化、查阅或对齐工程
  `.ai/coding-standard.md` 本地规范，或要求按 MISRA C、CERT C、BARR-C、华为 C
  语言编程规范、FreeRTOS 官方约束等外部标准审查 firmware、driver、HAL、BSP、ISR、
  RTOS task、DMA、寄存器访问或底层并发代码时使用。审查统一按第三方标准 review 流程
  执行，并在项目 `.em_skill.json` 中记录用户选择的 review 规则组合；内置
  `references/coding-standard.md` 只作为 init 模板，运行时本地规范以工程文件为准。
  中文优先，不编造规范条目或合规结论。
---

# Embedded Coding Standard

为嵌入式 C/C++ 项目提供三类能力：

1. **本地编码规范查阅**：基于内置模板，在工程 `.ai/coding-standard.md` 维护项目规范。
2. **第三方标准代码审查**：按 MISRA C、CERT C、BARR-C、华为 C 规范、FreeRTOS、
   安全规则、C 语言陷阱审查固件 / 驱动 / HAL / ISR / RTOS 代码。
3. **本地规范符合性检查**：按工程 `.ai/coding-standard.md` 检查本次变更的必要注释、公开 API Doxygen 和格式，并记录可复核证据。

## 项目流程接入

新项目在公共规则初始化阶段建立项目 `.ai/coding-standard.md`；旧项目先读取本地规范、工具配置和代表性相邻源码，再按证据渐进更新。代码规范正文由本 Skill 维护生成方法，由项目 `.ai/coding-standard.md` 持有运行时规则；正式文档类型、位置和索引遵循 [项目文档治理](../embedded-project-governance/SKILL.md)。

## 项目编码规范文档作为单一消费契约

- `.ai/coding-standard.md` 必须能脱离本插件独立使用。其它生成代码的 Skills 只需读取目标项目该文件即可获得适用的命名、排版、函数、注释、测试代码约定和例外规则；不得要求消费者额外读取本 Skill 私有模板、复制格式条文或维护平行规则。
- 初始化新项目规范时，先检查目标工程真实结构、语言、工具链、格式配置、模板/生成器以及代表性源码和测试；把确认事实、观察到的稳定基线、用户明确偏好、建议规则和未确认项分开标注。用户明确提出的约定优先于模板默认值。
- 新项目没有既有代码基线时，生成完整通用基线并列出适用范围。老项目的新生成文件遵循项目规范；既有无关代码只作为基线，不触发全仓格式化。既有项目规范存在时先补齐或建议，不覆盖用户编辑。
- 将适用的测试目录风格记录在项目规范中，例如测试文件命名、文件头、断言宏、fake/fixture 组织和测试入口；只记录仓库证据。测试行为和测试框架责任仍属于对应测试流程，不能从样例猜造。
- 规范文档必须明确规则优先级、适用源文件范围、第三方/生成代码排除项、格式工具与缺失状态，以及消费者遇到冲突、缺失或不适用条款时的处理方式。不得将未安装/未运行的 formatter 或 CI 门禁描述为已启用。
- 运行时查阅或检查一律以目标项目 `.ai/coding-standard.md` 为唯一权威；内置模板仅用于初始化或提出补充建议。下游 Skill 不应以本地规范缺项为由静默回退到插件私有规则。

## 如何路由

- **初始化本地规范**（首次为工程建立编码规范）：先按“项目编码规范文档作为单一消费契约”完成目标项目证据盘点，再运行
  `scripts/init-standard.sh <工程路径>` 生成规范文件。生成后按工程证据填写项目约定、工具配置、测试目录约定和未确认项；不能把未验证的模板默认值写作项目事实。目标文件已存在时脚本不覆盖，先审查差异并提出可审阅的增量更新。
  脚本从工程目录向上检索到 Git 仓库根目录；若路径上已有 `CLAUDE.md` / `AGENTS.md`，则写入幂等规范入口提示，不存在则不创建。
- **查阅规范**（写代码前对齐命名 / 分层 / 内存 / ISR / 错误处理等条目）：
  读工程的 `.ai/coding-standard.md`（不存在则引导用户先 init），按分类或规则原文引用要点，
  不展开整篇。[references/coding-standard.md](references/coding-standard.md)
  是生成本地规范的基线模板，不是消费者运行时规则；消费者读取项目 `.ai/coding-standard.md`。
- **检查本地规范符合性**（用户要求编码规范检查、注释/API 文档/格式检查，或 Workflow 请求这些证据）：
  读取工程 `.ai/coding-standard.md`；读取本次 diff 和适用的 `.clang-format`、`.editorconfig`，先确认文件范围、工具与版本。按规范检查必要注释与公开 API Doxygen 的语义完整性，再对适用文件运行仓库已配置的格式检查（优先 `clang-format --dry-run --Werror`；并运行 `git diff --check`）。缺配置或工具时如实记录为未执行并提出建议，不创建/覆盖格式配置，不做全仓格式化。报告检查范围、规范/配置来源、命令、工具版本、退出码、发现、例外和复检状态。此流程默认只读；修复需用户明确要求或调用流程授权，修复后审阅 diff 并复检。
- **代码审查**（文件 / diff / PR / 目录）：读
  [references/third-party-code-review.md](references/third-party-code-review.md)，**所有审查流程、
  规则选择、配置格式、输出规范均以该文件为准**。审查中 `Local coding standard` 只读
  `<工程>/.ai/coding-standard.md`，不存在则提示 init。

## 边界

- 第三方标准审查走专用流程；本地规范检查按独立的本地符合性流程执行。内置 `coding-standard.md` 是只读模板，运行时本地规范以工程
  `.ai/coding-standard.md` 为唯一权威，不另开 review 流程。
- 规范初始化/更新必须把必要规则写入项目本地文件，保证其他 Skills 无需加载本插件的内部资源即可消费；不要求、也不逐个改写其它插件的代码生成 Skill。
- 审查基于已加载规则库或明确项目上下文，不编造 rule ID、偏差编号、认证或合规结论。
- 只违反本地规范而不属第三方标准的问题，Standard 写 `Local coding standard` 并引用本地分类或规则原文；
  `coding-standard.md` 没有的规则不反向新增。
- 不替代构建 / 测试 / 烧录 / 硬件验证。
- 输出 findings 后，除非用户明确要求修复，不自动改代码。
- 输出语言跟随用户；中文请求默认中文。

## 资源

- 本地编码规范模板（只读，init 源）：[references/coding-standard.md](references/coding-standard.md)
- 第三方审查总入口（流程权威）：[references/third-party-code-review.md](references/third-party-code-review.md)
- 第三方规则库：`references/cert-c-rules.md`、`misra-c-rules.md`、`barr-c-rules.md`、
  `huawei-c-rules.md`、`freertos-rules.md`、`security-rules.md`、`c-pitfalls-rules.md`
- 扫描清单（含深度机理参考、ARM 原子性表、危险函数表）：[references/checklists.md](references/checklists.md)
- 调用示例：[references/prompt-examples.md](references/prompt-examples.md)
- 脚本：`scripts/prepare-diff.sh`（diff 预检）、`scripts/init-standard.sh`（生成工程规范）
- 安装与调用：[README.md](README.md)

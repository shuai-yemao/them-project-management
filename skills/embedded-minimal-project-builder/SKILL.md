---
name: embedded-minimal-project-builder
description: >-
  Create and organize the product-level repository for a new embedded project using the `embedded-product-project` template by default. Use when Codex needs to map product requirements, hardware, firmware, software, mechanical, test, and tool materials into the product repository, with a local template path override and recorded source revision. Firmware source layout and the minimal buildable target belong to THEM Architecture `embedded-project-scaffold` using `embedded_framework`.
---

# Embedded Minimal Project Builder

## Purpose

Use this skill to organize the product-level repository for a new embedded project. The product repository is the human-readable project home for requirements, function map, hardware, firmware, software, mechanical, FCT, and tools. Use the supplied product template as the repository base; create the minimum product documents needed for the confirmed scope. Delegate firmware layer layout and buildable firmware scaffolding to THEM Architecture `embedded-project-scaffold`, which uses the separate `embedded_framework` source.

This skill orchestrates project creation and repository hygiene. For low-level MCU extraction, build script details, or source reduction, use available companion skills rather than duplicating their full logic:

- Use `$chip-driver-manual` when extracting register, timing, protocol, pin, electrical, or initialization facts from chip manuals.
- Use THEM Architecture `$embedded-project-scaffold` when generating or reducing startup code, linker scripts, HAL/LL files, drivers, board support, or a minimal buildable firmware target.

## Workflow

Before Step 1, do only the minimum intake needed to name and place the project: identify the requested project name or derive one from the chip/board/function, locate the user-provided materials, and ask only if the project root or repository identity is ambiguous.

## Product Repository Template

Use `https://github.com/shuai-yemao/embedded-product-project` as the default product repository template. The user may provide a local checkout instead. Before copying, inspect the chosen revision's README and directory tree; record the source URL or local path and the actual branch/commit in the project initialization record. The template's product-level groups include project management, function map, hardware, firmware, software, mechanical, FCT, and tools. Preserve the chosen revision's real paths rather than recreating a parallel generic `docs/`/`core/` tree.

The product template does not replace the firmware framework. Keep product-level filing in this repository, and invoke THEM Architecture `embedded-project-scaffold` for firmware organization/build output based on `https://github.com/shuai-yemao/embedded_framework` (or an explicit local override). Record the framework source URL or local path, branch, commit SHA, and inspection date in the firmware initialization record. Do not modify either source template.

See [product template integration](references/product-template-integration.md) for source selection and path mapping.

## Operational Fast Path For Existing Projects

When the project already contains generated handoff documents and project-local operation scripts, especially `AGENTS.md`, `RUNBOOK.md`, and `tools/build.ps1`, and the user asks for an operation such as `build`, `compile`, `make`, `flash`, `download`, `debug`, `run build`, `编译`, `构建`, `烧录`, `下载`, or `调试`, do not restart the numbered project-creation workflow.

Treat the user's operation request as confirmation for that specific operation and follow this fast path:

1. Locate the project root with the smallest necessary check, preferring the current working directory or the only obvious project directory under it.
2. Open `AGENTS.md` quick entry or `RUNBOOK.md` only when needed to confirm the script names.
3. For build/compile requests, run `powershell -ExecutionPolicy Bypass -File tools/build.ps1`.
4. For flash/download requests, run `powershell -ExecutionPolicy Bypass -File tools/flash.ps1` and report the script result.
5. For debug requests, run `powershell -ExecutionPolicy Bypass -File tools/debug.ps1` and report the script result.
6. Do not re-discover the build system, re-read all project marker files, run broad file searches, check Git status, parse `BUILD_FLASH_DEBUG.md`, or regenerate documentation unless the project-local script fails for a reason that requires diagnosis.
7. Keep chat updates short: at most one progress message before the command and one final result message after it. Avoid narrating broad exploration steps for routine operations.
8. Final output for a fast-path operation should report only the project path, script executed, result, generated log/artifact paths, and any remaining blockers.

Fast-path performance budget:

- For an existing project build, use no more than two shell commands after reading this skill: one command to locate the single project root or read `AGENTS.md`/`RUNBOOK.md`, and one command to execute `tools/build.ps1` plus print the result.
- Do not run `rg --files`, recursive `Get-ChildItem`, project marker scans, `git status`, artifact listings, separate `Test-Path` probes, or `BUILD_FLASH_DEBUG.md` parsing before a project-local script.
- If the project root is ambiguous, inspect only the immediate child directory names and choose the single directory containing `BUILD_FLASH_DEBUG.md`. If more than one exists, ask the user to choose.
- Do not open `README.md`, `BUILD_FLASH_DEBUG.md`, `.uvprojx`, `.ioc`, `.uvoptx`, source files, or examples before a project-local build unless the script fails.
- If a project-local script succeeds, do not perform extra artifact or Git checks unless the user explicitly asked for them.

Use the numbered gated workflow only when creating/updating the project structure, copying source materials, generating `BUILD_FLASH_DEBUG.md`, generating project documentation, initializing Git, or repairing incomplete project handoff documents.

## Critical-Stage Gates

Use the steps below as one continuous workflow; do not pause for approval after every numbered step. Before the first project write/copy, show the chosen template source/revision, target project root, planned template-preserving path mapping, README content/change summary if it will be created or changed, and overwrite/conflict list, then obtain confirmation for that target and scope. After this approval, proceed through non-destructive organization and documentation without repeated step gates. Ask again only if a new target, an unapproved overwrite, or a material scope change appears. An existing README rewrite must be explicitly listed with its proposed content/change summary in this gate.

Git initialization is a separate gate: before `git init`, confirm the repository root and initialization action. Hardware-affecting actions (flash, erase, option bytes, fuses, lock/security, or physical operation) require their own explicit target/action confirmation. A missing requirement or architecture decision that changes resources, layer boundaries, public interfaces, or validation method must stop at the relevant gate.

At natural phase boundaries, provide a concise progress summary of completed outputs, evidence/inference, unresolved items, and next stage; this summary does not itself pause the workflow unless a gate above is reached.

Exception: when the Operational Fast Path applies, the user's explicit build/compile, flash/download, or debug request is sufficient confirmation to run the corresponding project-local script without asking another question. Do not add destructive commands such as mass erase, option bytes, fuse/security, lock/unlock, or readout-protection unless the user explicitly asks for that specific action.

### 1. Select The Product Template And Target

Resolve the default template URL or user-provided local checkout and inspect its actual README/tree at the selected revision. Derive the target directory name and path. Do not impose a generic firmware layout on the product repository. Before creating/copying files, present the template source/revision, target root, planned product-category mapping, and any conflicts/overwrites for the single confirmation gate. Do not create placeholders before that gate.

### 2. Copy Source Materials Into The Project

Read the provided material paths and classify them before copying files:

- Product goals or firmware function notes.
- Datasheets, reference manuals, programming manuals, errata.
- Schematics, PCB, BOM, wiring, pin maps.
- Vendor SDKs, examples, startup files, linker scripts, headers.
- Protocol documents, command sets, frame formats.
- Existing build, flash, debug, or test notes.

Copy input files into the correct folders. Do not move originals. Preserve original filenames when useful for later lookup. Do not silently rewrite vendor files or strip license headers. Step 2 does not need original-location explanations; it only needs to make clear where each copied material can be found inside the project.

When copying source materials, detect whether the inputs contain multiple firmware projects. Treat directories containing project/build markers such as `CMakeLists.txt`, `Makefile`, `*.uvprojx`, `*.uvproj`, `*.ewp`, `.cproject`, `platformio.ini`, `west.yml`, `sdkconfig`, or IDE project files as candidate projects.

If multiple candidate firmware projects are found among the provided materials, stop and ask the user to identify the main firmware project before invoking THEM Architecture `embedded-project-scaffold`. Do not place firmware under a generic `core/` directory or choose among candidates silently. Preserve non-selected firmware examples in the corresponding existing product-template reference/example location, without modifying them.

Place materials into the selected product template's existing categories, preserving the revision's real paths. Use these category mappings as intent rather than invented directory paths:

- Product goals, requirements, decisions, and project management records → template project-management category.
- Feature decomposition and behavior flows → template function-map category.
- Schematics, BOM, pin maps, and hardware decisions → template hardware category.
- Firmware repository/source and framework output → template firmware category; use THEM Architecture `embedded-project-scaffold` for `embedded_framework` layout.
- Host applications/services and product software → template software category.
- Mechanical/CAD and manufacturing artifacts → template mechanical category.
- Production tests and fixtures → template FCT category.
- Build, conversion, packaging, and verification tools → template tools category.
- Preserve supplier manuals and vendor examples under the closest existing category, recording source/revision; do not silently move or rewrite originals.

Do not invent a second file tree. Track the actual template destination for each material so the final project overview and formal document index can link to real files.

For AI-driven projects, Step 2 must also prepare an AI coding map for the gate message. Step 4 will write and refine this map in both `AGENTS.md` and `CLAUDE.md`. This map must answer:

- Where the AI should edit code.
- Where the AI should read MCU/CubeMX/build configuration.
- Where the AI should read schematics, pin maps, and board facts.
- Where the AI should read datasheets before writing drivers.
- Which copied examples are reference-only and must not overwrite the main project.
- Which folders are currently empty but reserved for protocols, tools, and tests.

Continue to Step 3 after the approved copy scope. If inspection discovers a material conflict or requested write outside the approved target/scope, pause and request the specific scope decision; otherwise report the placement table in the phase summary without creating another approval gate.

### 3. Generate Build, Flash, And Debug Method

Inspect the selected firmware project at its actual path inside the product repository and any build/flash/debug/tool notes at their template-mapped locations. Read the real project files before summarizing them. Firmware layout itself is governed by THEM Architecture `embedded-project-scaffold` and `embedded_framework`.

Use this detection protocol before writing `BUILD_FLASH_DEBUG.md`:

1. Identify the project from real files. Search for build-system markers: `CMakeLists.txt`, `CMakePresets.json`, `Makefile`, `*.mk`, `*.uvprojx`, `*.uvproj`, `*.uvmpw`, `*.ewp`, `platformio.ini`, `west.yml`, `sdkconfig`, `idf_component.yml`, and `*.cproject`.
2. Open the relevant marker files. Extract the active target MCU, target name, build configuration, board, environment, preset, compiler defines, linker script, startup file, artifact path, and existing debug or flash settings from the active configuration, not from random unused files.
3. Search for likely artifacts: `*.elf`, `*.axf`, `*.hex`, `*.bin`, `*.uf2`, and `*.dfu`. Skip `*.map` as a primary artifact.
4. Check existing scripts under `tools/` and any copied `scripts/` directories. Re-list the directory immediately before reading or overwriting any script because files may have changed between steps. Preserve user-owned scripts.
5. Ask the user which tool-detection mode to use before probing:
   - Auto-search: run local probes.
   - Manual paths: do not probe; list the required tool paths and wait for the user to provide them.
6. In Auto-search mode, adapt probes to the host OS. Examples:

```powershell
Get-Command cmake, ninja, make, mingw32-make, arm-none-eabi-gcc, arm-none-eabi-gdb, openocd, JLink.exe, JLinkGDBServerCL.exe, STM32_Programmer_CLI.exe, ST-LINK_gdbserver.exe, pyocd, pio -ErrorAction SilentlyContinue
```

```bash
for t in cmake ninja make arm-none-eabi-gcc arm-none-eabi-gdb openocd JLinkExe JLinkGDBServerCLExe STM32_Programmer_CLI pyocd pio; do command -v "$t" >/dev/null && echo "found: $t -> $(command -v "$t")"; done
```

Resolve every required tool through this ordered protocol, stopping at the first real executable path:

1. PATH lookup: `Get-Command`, `where.exe`, or `command -v`.
2. Known install roots: Keil `C:\Keil_v5\UV4\UV4.exe`, `D:\Keil_v5\UV4\UV4.exe`, `C:\Keil\UV4\UV4.exe`, `D:\Keil\UV4\UV4.exe`; STM32CubeProgrammer `C:\ST\STM32CubeProgrammer\bin\STM32_Programmer_CLI.exe`; SEGGER J-Link `C:\Program Files\SEGGER\JLink`; common `arm-none-eabi-gcc` and OpenOCD `bin` folders.
3. Windows registry for Keil/IAR install paths, then append the known builder path such as `UV4\UV4.exe`.
4. Environment variables: `UV4`, `Keil`, `ARMCC5BIN`, `ARM_COMPILER_6_PATH`, `IARBUILD`, `STM32CP`, `JLINK`, `OPENOCD`, `GCC_ARM`.
5. The copied project's own toolchain trail: build logs, `.uvoptx`, `.ewp`, IDE metadata, or prior command logs that reveal compiler, IDE, or programmer paths.

The ordered protocol above is a generation-time detection protocol only. Do not embed known install roots or machine-specific absolute tool paths directly into generated operation scripts. Absolute executable paths detected on the current machine may be recorded in a local toolchain configuration file and summarized in documentation, but the scripts themselves must resolve tools through configuration, explicit parameters, environment variables, PATH, registry, or documented fallback discovery.

Keep detailed probe output in the agent's working notes unless the user asks for a full audit trail. In `BUILD_FLASH_DEBUG.md`, record only the tools that affect the chosen build/flash/debug path plus missing required tools. Use a compact table with: tool, required yes/no, available yes/no, path or version, and source. Omit unrelated available tools such as CMake, OpenOCD, or STM32CubeProgrammer when the selected project system will not use them; mention them only in one short sentence if they explain why an alternative path was skipped.

Pick commands that match the detected project system and available tools:

- CMake/Make projects should use project-local build directories and visible commands.
- Keil/IAR projects should build through the IDE command-line tool such as `UV4.exe` or `IarBuild.exe`.
- Keil `UV4.exe` command-line builds must be generated with a stable working directory and log path. On Windows, prefer `Start-Process -Wait -PassThru -WindowStyle Hidden` with `-WorkingDirectory` set to the folder containing the active `*.uvprojx`, pass the project file and build log as fully resolved absolute paths, and verify the new log timestamp after the process exits. Do not generate commands from the repository root that pass a long relative `-o .\subdir\build.log` path, because older Keil versions may fail with `create file -o ... failed` or silently leave an old log untouched. Do not trust the process exit code alone; verify success from a newly written log file containing the expected target line and error/warning count.
- Keil `UV4.exe` flash/debug scripts must not copy the build command's absolute-project-path style blindly. For `-f` flash/download and `-d` debug, launch `UV4.exe` with `-WorkingDirectory` set to the folder containing the active `*.uvprojx`, pass only the relative project filename such as `"Demo07.uvprojx"`, quote the target name, and keep the `-o` log path local to that working directory. This avoids uVision command-line errors such as `project path ... contains an incorrect path` that can happen when old Keil command-line parsers receive absolute project paths or poorly quoted argument arrays for flash/debug.
- IDE-managed projects should flash through the IDE command-line interface when available; do not introduce OpenOCD, J-Link, pyOCD, or STM32CubeProgrammer unless the user explicitly requests an alternative or the IDE path is unavailable.
- Do not generate flash/debug commands with placeholder hardware values.

Generate project-local operation scripts as the primary daily interface:

- Generate a tracked `tools/project.config.json` before generating scripts. It must contain only portable project facts and relative paths: schema version, active profile, build system type, project file, working directory, target name, log names, artifact paths, and operation capabilities. It must support multiple profiles such as `keil`, `cmake`, `make`, `iar`, or `platformio` when the copied materials contain more than one possible build system.
- Generate a tracked `tools/toolchain.local.example.json` that documents the expected local toolchain keys and value shape.
- When Auto-search mode is used, write detected machine-specific executable paths to `tools/toolchain.local.json`. This file is local to the current machine and must be ignored by Git. If Manual paths mode is used and the user provides paths, write those paths to `tools/toolchain.local.json` as local configuration.
- Generated scripts must load `tools/project.config.json` and may load `tools/toolchain.local.json` when present. Use JSON for these config files because it is easy for PowerShell, Python, Node, CMake helpers, and future AI agents to read. Avoid `.psd1` as the default skill output unless the user explicitly requests a PowerShell-only project.
- Generated scripts must allow explicit command-line overrides for required tool paths, such as `-Uv4Path`, `-CMakePath`, `-NinjaPath`, `-MakePath`, `-IarBuildPath`, or equivalent names for the selected build system.
- Tool resolution inside scripts must follow this order: explicit script parameter, `tools/toolchain.local.json`, relevant environment variables, PATH lookup, platform-specific registry or package metadata, then fail with an actionable message. Do not fall back to hardcoded common install roots inside the script body.
- `tools/build.ps1` (or platform equivalent) must run the selected non-destructive build command, create a fresh log, verify the documented success marker, print a compact structured result, and exit non-zero on failure.
- `tools/flash.ps1` must directly call the selected project flash/download command, preferably the IDE-managed command such as Keil `UV4.exe -f` or IAR's equivalent. For Keil, use a single quoted argument string from the `*.uvprojx` folder, with a relative project filename and local log filename. If no flash command can be derived at all, create a script that fails with `FLASH_NOT_CONFIGURED` and points to the missing project configuration; do not create a hardware-confirmation refusal gate by default.
- `tools/debug.ps1` must directly call or start the selected project debug command, preferably the IDE-managed command such as Keil `UV4.exe -d` or IAR's equivalent. For Keil, use a single quoted argument string from the `*.uvprojx` folder, with a relative project filename. If no debug command can be derived at all, create a script that fails with `DEBUG_NOT_CONFIGURED` and points to the missing project configuration; do not create a hardware-confirmation refusal gate by default.
- `RUNBOOK.md` must list only the daily commands for build, flash, and debug. Keep it short enough that an AI can read it instead of parsing `BUILD_FLASH_DEBUG.md`.
- `BUILD_FLASH_DEBUG.md` should document the evidence, selected profile, toolchain detection summary, detailed commands, expected artifacts, and safety rationale, but it must point daily operations to `RUNBOOK.md` and `tools/` scripts. If a local tool path was detected, identify it as a generation-host fact sourced from `tools/toolchain.local.json`, not as a portable project requirement.

For Keil projects, generated PowerShell scripts must follow these shape rules:

- Build may use `Start-Process -ArgumentList @("-b", $proj, "-t", $target, "-o", $log)` with absolute project/log paths if the new log timestamp and success marker are verified.
- Flash must use `$argLine = "-f `"$projName`" -t `"$target`" -o `"$logName`""` and `Start-Process -WorkingDirectory $work -ArgumentList $argLine`, where `$projName` is only the filename, not an absolute path.
- Debug must use `$argLine = "-d `"$projName`" -t `"$target`""` and `Start-Process -WorkingDirectory $work -ArgumentList $argLine`, where `$projName` is only the filename.
- Do not pass Keil flash/debug arguments as an unquoted PowerShell array when paths or target names may contain spaces, Chinese characters, or backslashes.
- Do not write common Keil install paths such as `C:\Keil_v5\UV4\UV4.exe` or `D:\Keil\UV4\UV4.exe` into generated scripts. They may only be used by the agent while probing, then stored in `tools/toolchain.local.json` if they are actually detected on the current machine.
- Record this Keil-specific path rule in `BUILD_FLASH_DEBUG.md` so future agents do not "simplify" the scripts back to absolute project paths for `-f` or `-d`.

Create `BUILD_FLASH_DEBUG.md` in Chinese even if the exact local toolchain is not installed. Optimize it for a human engineer who wants to build or bring up the firmware. Default to this concise structure:

1. **Quick Entry**: point to `RUNBOOK.md` and the `tools/` scripts.
2. **Summary**: project system, target MCU, required toolchain, selected build path, and current status in 5-8 bullets.
3. **Build**: script path, exact underlying build command, expected artifacts, and where to read logs.
4. **Flash**: script path, exact underlying flash/download command, expected log, and tool configuration source.
5. **Debug**: script path, exact underlying debug command or launch behavior, expected process/log behavior, and tool configuration source.

Do not include an `Open Questions`, `TBD`, `Unresolved`, or similar section in `BUILD_FLASH_DEBUG.md`. Report unresolved blockers in the relevant stage summary and in the AI-facing project handoff where they affect safe future work; do not pause at every numbered step unless a critical gate or scope decision is reached.

Keep the default file under about 100 lines. Do not include raw command transcripts, exhaustive tool matrices, full marker inventories, long evidence tables, or general project hygiene issues such as repository naming. Include source file paths inline after facts only when the fact is safety-critical or likely to be questioned. If detailed traceability is needed, place it under the selected product template's existing tool/documentation area only after asking the user; do not assume a generic `docs/` path.

Do not add mass erase, option-byte, fuse, lock/unlock, readout-protection, security, or destructive debug commands to generated scripts unless the user explicitly asks. A normal IDE-managed flash/download command is allowed in `tools/flash.ps1`.

Proceed to Step 4 after reporting build/flash/debug evidence and blockers. The original project-write confirmation covers the planned documents within its approved target and scope; pause only for newly discovered overwrites or scope changes. Flash/debug still require the separate hardware-operation gate.

### 4. Generate Engineering Documentation

Before writing documentation, read `references/project-doc-contract.md`. Generate the required project documents from actual evidence, and mark unknowns clearly instead of inventing values.

Step 4 writes or updates formal `README.md`, `AGENTS.md`, `CLAUDE.md`, and `CHANGELOG.md` within the target/scope approved before the first project write. Use the material placement map and actual build/flash/debug result as inputs. Preserve any pre-existing hand-written document unless its specific change was included in the approved scope.

Required documents:

- `README.md`: reader-facing project overview. Explain project purpose and scope, main product/system components, key repository/firmware entry points, verified build entry when available, and links to detailed project documents. Keep the overview concise; do not turn it into a full directory/file listing, document registry, task log, or AI operating manual.
- `AGENTS.md`: Codex coding manual. Treat this as the primary file future Codex agents read before writing code. Include evidence map, hardware facts, code ownership boundaries, AI coding workflow, validation strategy, forbidden actions, current unknowns, and required AI delivery format.
- `CLAUDE.md`: Claude Code coding manual. It should mirror the core engineering facts from `AGENTS.md` while using Claude Code naming where helpful.
- `CHANGELOG.md`: initial version entry and future format.
- `RUNBOOK.md`: terse daily operation entrypoint with only build, flash, and debug script commands.

Generate a mandatory hardware facts table in both `AGENTS.md` and `CLAUDE.md` for AI-driven projects. `README.md` may link to or summarize it. The table must include MCU/chip model, package, Flash/RAM, crystal or clock source, power voltage, debug interface, boot mode, key pins, peripheral connections, and the copied project file path used to confirm each fact. Mark unknown values as `TBD` or `pending confirmation` with the project file or user input needed to resolve them.

For AI-driven projects, keep this division:

- `README.md`: reader view. Keep it concise. Include project purpose, main system components/high-level architecture, key directories and engineering entry points, verified quick-start/build entry when available, and links to detailed documents. Do not duplicate detailed AI operating instructions from `AGENTS.md`/`CLAUDE.md`.
- `AGENTS.md` and `CLAUDE.md`: AI programmer view. Include enough context for future AI agents to locate evidence and write code without guessing.

Both `AGENTS.md` and `CLAUDE.md` must include at least these sections or equivalent content:

- AI quick entry at the top: build/flash/debug requests must call `tools/build.ps1`, `tools/flash.ps1`, or `tools/debug.ps1` directly and must not scan project files first.
- AI role and working principles.
- Evidence and material location index.
- Mandatory hardware facts table.
- AI code-writing workflow.
- Code ownership and edit boundaries.
- Validation strategy.
- Forbidden/destructive actions.
- Current unknowns affecting correctness.
- Expected delivery/report format after code changes.

Write all generated documentation in Chinese. Keep script code, variable names, tool commands, and paths in English or original tool spelling.

Before Step 5, summarize generated documents, assumptions, unknowns, and README versus AI-instruction boundaries. Ask the user to confirm the repository root and Git initialization action; do not initialize Git until that confirmation.

### 5. Initialize Git Repository

Initialize Git in the project root when the directory is not already inside a Git repository. If it is already in a repository, do not nest a new repo unless the user explicitly asks.

Add a practical embedded `.gitignore` when none exists, covering build outputs, IDE metadata, temporary logs, object files, generated binaries, and local tool caches while preserving source, docs, scripts, linker scripts, and project files. Always ignore machine-local detected toolchain configuration such as `tools/toolchain.local.json`, while keeping `tools/project.config.json` and `tools/toolchain.local.example.json` trackable.

After files are generated, run `git status --short` from the project root and report created or modified files. Then automatically create an initial commit for the generated project after the user confirms entering Step 5.

Commit rules:

- If the project root is a new repository, run `git add .` and commit the generated project.
- If the project root is inside an existing repository, stage only files created or updated by this skill; do not stage unrelated user changes.
- Use commit message `Initial embedded project scaffold` unless the user provides another message.
- If Git user name or email is missing, stop and report the required `git config` values instead of inventing them.
- After commit, run `git status --short` again and report the result.

Final gate: summarize the generated documents, important assumptions, TBD items, README versus AGENTS/CLAUDE division, BUILD_FLASH_DEBUG coverage, commit hash when created, Git status, generated files, remaining unknowns, and next recommended validation step. Ask whether the user wants more source cleanup, build verification, or hardware bring-up work.

## Verification

Before finishing:

- Verify the required directory tree exists.
- Verify all required documents exist and contain project-specific content, not placeholders.
- Run available non-destructive build or syntax checks when tools exist.
- Do not claim firmware builds if no compiler/build tool was available.
- Report open hardware questions that block flashing, debugging, or electrical bring-up.

## Output Contract

Finish with a concise Chinese report unless the user used another language. Include:

- Project path.
- Generated or updated files.
- Copied materials and where they were placed inside the project.
- Build, flash, and debug status.
- Git status and whether a repository was initialized.
- Remaining unknowns and next validation step.

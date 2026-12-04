# Firmware Framework Integration

## Default source and revision

- Default framework: `https://github.com/shuai-yemao/embedded_framework`.
- An explicit local checkout path from the user overrides the URL; do not fetch a remote copy in that case.
- Before project writes, inspect the selected revision's README and real directory tree. Record the source URL or local path, branch, commit SHA, and inspection date in the firmware initialization record.
- Do not modify the source template checkout. Copy or initialize only into the user-confirmed target.

Use a `Firmware framework source` section in the firmware initialization record with these fields:

| Field | Value |
|---|---|
| Source URL or local path | Exact selected origin |
| Branch | Checked-out branch, or `detached` |
| Commit SHA | Full commit identifier |
| Inspected at | ISO 8601 date/time with timezone |
| Verified top-level paths | Paths present in the selected checkout |
| Unverified details | Any nested layout/API/build facts pending inspection |

## Confirmed structure contract

The framework README identifies these top-level groups: `00_Config`, `00_Docs`, `01_App`, `02_Service`, `03_Platform`, `04_Impl`, `05_Vendor`, `06_Toolchain`, and `99_Utils`. It also describes the MCU-Workbench five-layer model: App, Service, Platform, Impl, and Vendor.

Treat this as a top-level intent only. At the chosen commit, verify which directories exist, what is generated or optional, and how build/configuration files select a target. Do not infer nested paths, public APIs, examples, or build success from the README. Use the checked-out tree and files as evidence and report any mismatch.

## Minimal target and validation

- Preserve framework configuration, layer boundaries, and vendor attribution.
- Select one narrow requested target and implement it in the appropriate verified layer(s); do not copy all optional layers or examples without need.
- Resolve chip, board, pin, clock, memory, toolchain, and build settings from user materials or authoritative sources. Keep unresolved values explicitly pending.
- Before first copy/write, show the chosen framework source/revision, target firmware root, verified path mapping, proposed files, and overwrite/conflict list; obtain confirmation for the target and scope.
- Run the framework's documented build command when the required toolchain is present. Otherwise run `scripts/check_scaffold.mjs <project-dir>` when its contract applies and report the missing build evidence; never claim build-ready without a successful build.

#!/usr/bin/env node
"use strict";

const fs = require("node:fs");
const path = require("node:path");

const TARGETS = [
  { relative: path.join(".mcu-workbench", "document-context"), kind: "directory" },
  { relative: path.join(".mcu-workbench", "document-context.json"), kind: "file" },
];

function parseArgs(args) {
  let projectRoot;
  let apply = false;
  for (let i = 0; i < args.length; i += 1) {
    const arg = args[i];
    if (arg === "--project-root") {
      if (projectRoot !== undefined || !args[i + 1] || args[i + 1].startsWith("--")) {
        throw new Error("Provide exactly one value for --project-root.");
      }
      projectRoot = args[++i];
    } else if (arg === "--apply") {
      if (apply) throw new Error("--apply may be provided only once.");
      apply = true;
    } else {
      throw new Error(`Unknown or extra argument: ${arg}`);
    }
  }
  if (!projectRoot) throw new Error("Missing --project-root <absolute-path>.");
  if (!path.isAbsolute(projectRoot)) throw new Error("--project-root must be an absolute path.");
  if (projectRoot.split(/[\\/]+/).includes("..")) {
    throw new Error("--project-root must not contain '..' path segments.");
  }
  return { projectRoot, apply };
}

function comparablePath(value, platform = process.platform) {
  const resolved = path.resolve(value).replace(/[\\/]+$/, "");
  return platform === "win32" ? resolved.toLowerCase() : resolved;
}

function sameFilesystemObject(left, right) {
  return left.dev === right.dev && left.ino !== 0 && right.ino !== 0 && left.ino === right.ino;
}

function isStrictChild(parent, candidate, platform = process.platform) {
  const relative = path.relative(parent, candidate);
  if (!relative || path.isAbsolute(relative)) return false;
  const first = relative.split(/[\\/]/)[0];
  return first !== ".." && !(platform === "win32" && relative.toLowerCase() === "..");
}

function inspectComponents(absolutePath, fsImpl) {
  const resolved = path.resolve(absolutePath);
  const parsed = path.parse(resolved);
  const names = resolved.slice(parsed.root.length).split(/[\\/]+/).filter(Boolean);
  let current = parsed.root;
  let lastStat;

  for (const name of names) {
    current = path.join(current, name);
    let stat;
    try {
      stat = fsImpl.lstatSync(current);
    } catch (error) {
      if (error.code === "ENOENT" || error.code === "ENOTDIR") {
        return { exists: false, path: resolved };
      }
      return { exists: false, blocked: true, path: resolved, error: `Cannot inspect path component ${current}: ${error.message}` };
    }

    if (stat.isSymbolicLink()) {
      return { exists: true, blocked: true, path: resolved, error: `Name-surrogate link is not allowed in a protected path: ${current}` };
    }

    let canonical;
    try {
      canonical = fsImpl.realpathSync.native(current);
    } catch (error) {
      return { exists: true, blocked: true, path: resolved, error: `Cannot canonicalize path component ${current}: ${error.message}` };
    }
    if (comparablePath(canonical) !== comparablePath(current)) {
      let canonicalStat;
      try {
        canonicalStat = fsImpl.statSync(canonical);
      } catch (error) {
        return { exists: true, blocked: true, path: resolved, error: `Cannot verify canonical path component ${current}: ${error.message}` };
      }
      // Windows realpath expands valid 8.3 aliases; allow that spelling change only
      // when both names resolve to the same device/inode and lstat did not report a link.
      if (!sameFilesystemObject(stat, canonicalStat)) {
        return { exists: true, blocked: true, path: resolved, error: `Path component resolves through a name-surrogate link: ${current}` };
      }
    }
    lastStat = stat;
  }

  if (names.length === 0) {
    try {
      lastStat = fsImpl.lstatSync(parsed.root);
      if (lastStat.isSymbolicLink()) {
        return { exists: true, blocked: true, path: resolved, error: `Project root is a name-surrogate link: ${parsed.root}` };
      }
    } catch (error) {
      return { exists: false, blocked: true, path: resolved, error: `Cannot inspect filesystem root ${parsed.root}: ${error.message}` };
    }
  }
  return { exists: true, path: resolved, stat: lastStat };
}

function makeResult(projectRoot, apply) {
  return {
    project_root: projectRoot,
    mode: apply ? "apply" : "dry-run",
    apply_precondition: "For --apply, no other process may modify, rename, replace, or create the project root or path components during the command; if this cannot be ensured, do not run --apply.",
    targets: TARGETS.map(() => ({ path: null, status: "error" })),
    errors: [],
    applied: false,
  };
}

function run(args, fsImpl = fs) {
  let parsed;
  try {
    parsed = parseArgs(args);
  } catch (error) {
    const result = makeResult(null, args.includes("--apply"));
    result.errors.push(error.message);
    return { code: 2, result };
  }

  const absoluteRoot = path.resolve(parsed.projectRoot);
  const result = makeResult(null, parsed.apply);
  const rootInfo = inspectComponents(absoluteRoot, fsImpl);
  if (rootInfo.blocked) {
    result.errors.push(rootInfo.error);
    result.targets.forEach((target, index) => {
      target.path = path.join(absoluteRoot, TARGETS[index].relative);
      target.status = "blocked";
    });
    return { code: 1, result };
  }
  if (!rootInfo.exists || !rootInfo.stat.isDirectory()) {
    result.errors.push(`Project root does not exist or is not a directory: ${absoluteRoot}`);
    return { code: 2, result };
  }

  let canonicalRoot;
  try {
    canonicalRoot = fsImpl.realpathSync.native(absoluteRoot);
  } catch (error) {
    result.errors.push(`Cannot canonicalize project root: ${error.message}`);
    return { code: 1, result };
  }
  if (comparablePath(canonicalRoot) !== comparablePath(absoluteRoot)) {
    let rootTargetStat;
    try {
      rootTargetStat = fsImpl.statSync(canonicalRoot);
    } catch (error) {
      result.errors.push(`Cannot verify canonical project root: ${error.message}`);
      return { code: 1, result };
    }
    if (!sameFilesystemObject(rootInfo.stat, rootTargetStat)) {
      result.errors.push("Project root resolves through a name-surrogate link.");
      return { code: 1, result };
    }
  }
  result.project_root = canonicalRoot;

  for (let i = 0; i < TARGETS.length; i += 1) {
    const targetPath = path.resolve(canonicalRoot, TARGETS[i].relative);
    result.targets[i].path = targetPath;
    if (!isStrictChild(canonicalRoot, targetPath)) {
      result.targets[i].status = "blocked";
      result.errors.push(`Target is not strictly contained in project root: ${targetPath}`);
      continue;
    }
    const info = inspectComponents(targetPath, fsImpl);
    if (info.blocked) {
      result.targets[i].status = "blocked";
      result.errors.push(info.error);
    } else if (!info.exists) {
      result.targets[i].status = "not_found";
    } else if (TARGETS[i].kind === "directory" ? !info.stat.isDirectory() : !info.stat.isFile()) {
      result.targets[i].status = "blocked";
      result.errors.push(`Target has an unexpected type; expected ${TARGETS[i].kind}: ${targetPath}`);
    } else {
      result.targets[i].status = "would_delete";
    }
  }

  if (result.errors.length || !parsed.apply) {
    return { code: result.errors.length ? 1 : 0, result };
  }

  for (let i = 0; i < TARGETS.length; i += 1) {
    if (result.targets[i].status === "not_found") continue;
    const targetPath = result.targets[i].path;
    const recheck = inspectComponents(targetPath, fsImpl);
    if (recheck.blocked || !recheck.exists) {
      result.targets[i].status = recheck.blocked ? "blocked" : "not_found";
      if (recheck.error) result.errors.push(recheck.error);
      continue;
    }
    if (TARGETS[i].kind === "directory" ? !recheck.stat.isDirectory() : !recheck.stat.isFile()) {
      result.targets[i].status = "blocked";
      result.errors.push(`Target type changed before deletion: ${targetPath}`);
      continue;
    }
    try {
      fsImpl.rmSync(targetPath, { recursive: TARGETS[i].kind === "directory", force: false });
      result.targets[i].status = "deleted";
      result.applied = true;
    } catch (error) {
      result.targets[i].status = "error";
      result.errors.push(`Failed to delete ${targetPath}: ${error.message}`);
      for (let remaining = i + 1; remaining < TARGETS.length; remaining += 1) {
        if (result.targets[remaining].status === "would_delete") result.targets[remaining].status = "blocked";
      }
      break;
    }
  }

  return { code: result.errors.length ? 1 : 0, result };
}

if (require.main === module) {
  const output = run(process.argv.slice(2));
  process.stdout.write(`${JSON.stringify(output.result, null, 2)}\n`);
  process.exitCode = output.code;
}

module.exports = { TARGETS, comparablePath, inspectComponents, isStrictChild, parseArgs, run, sameFilesystemObject };

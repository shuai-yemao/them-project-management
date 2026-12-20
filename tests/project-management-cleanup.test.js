const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { spawnSync } = require('node:child_process');
const { run } = require('../skills/embedded-project-governance/scripts/cleanup-legacy-doc-context');
const cliPath = path.resolve(__dirname, '../skills/embedded-project-governance/scripts/cleanup-legacy-doc-context.js');

describe('legacy Doc Context cleanup', () => {
  let temp;
  let root;

  beforeEach(() => {
    temp = fs.mkdtempSync(path.join(os.tmpdir(), 'pm-doc-context-cleanup-'));
    root = path.join(temp, 'project');
    fs.mkdirSync(root);
  });

  afterEach(() => {
    jest.restoreAllMocks();
    fs.rmSync(temp, { recursive: true, force: true });
  });

  function target(relative) {
    return path.join(root, '.mcu-workbench', relative);
  }

  function createDirectoryLink(destination, linkPath) {
    fs.symlinkSync(destination, linkPath, process.platform === 'win32' ? 'junction' : 'dir');
  }

  test('dry-run reports only the two fixed paths and changes no files', () => {
    fs.mkdirSync(target('document-context'), { recursive: true });
    fs.writeFileSync(target('document-context/index.json'), '{"old":true}');
    fs.writeFileSync(target('document-context.json'), '{"old":true}');
    fs.writeFileSync(target('keep.json'), 'keep');
    const before = fs.readFileSync(target('document-context/index.json'), 'utf8');

    const { code, result } = run(['--project-root', root]);

    expect(code).toBe(0);
    expect(result.mode).toBe('dry-run');
    expect(result.applied).toBe(false);
    expect(result.targets.map(item => item.status)).toEqual(['would_delete', 'would_delete']);
    expect(fs.readFileSync(target('document-context/index.json'), 'utf8')).toBe(before);
    expect(fs.readFileSync(target('document-context.json'), 'utf8')).toBe('{"old":true}');
    expect(fs.readFileSync(target('keep.json'), 'utf8')).toBe('keep');
  });

  test('apply deletes only the two allowed targets and preserves README and siblings', () => {
    fs.mkdirSync(target('document-context'), { recursive: true });
    fs.writeFileSync(target('document-context/event.json'), '{}');
    fs.writeFileSync(target('document-context.json'), '{}');
    fs.mkdirSync(target('other-state'));
    fs.writeFileSync(target('other-state/keep.txt'), 'keep');
    fs.writeFileSync(path.join(root, 'README.md'), 'reader overview');

    const { code, result } = run(['--project-root', root, '--apply']);

    expect(code).toBe(0);
    expect(result.targets.map(item => item.status)).toEqual(['deleted', 'deleted']);
    expect(result.applied).toBe(true);
    expect(fs.existsSync(target('document-context'))).toBe(false);
    expect(fs.existsSync(target('document-context.json'))).toBe(false);
    expect(fs.readFileSync(target('other-state/keep.txt'), 'utf8')).toBe('keep');
    expect(fs.readFileSync(path.join(root, 'README.md'), 'utf8')).toBe('reader overview');
  });

  test('is idempotent when both targets are already absent', () => {
    const { code, result } = run(['--project-root', root, '--apply']);
    expect(code).toBe(0);
    expect(result.targets.map(item => item.status)).toEqual(['not_found', 'not_found']);
    expect(result.applied).toBe(false);
  });

  test('dry-run does not create a missing .mcu-workbench directory', () => {
    const { code, result } = run(['--project-root', root]);
    expect(code).toBe(0);
    expect(result.targets.map(item => item.status)).toEqual(['not_found', 'not_found']);
    expect(fs.existsSync(path.join(root, '.mcu-workbench'))).toBe(false);
  });

  test('CLI process emits parseable JSON and maps apply results to its exit code', () => {
    fs.mkdirSync(target('document-context'), { recursive: true });
    fs.writeFileSync(target('document-context/data.json'), '{}');
    fs.writeFileSync(target('document-context.json'), '{}');

    const dry = spawnSync(process.execPath, [cliPath, '--project-root', root], { encoding: 'utf8' });
    expect(dry.status).toBe(0);
    expect(dry.stderr).toBe('');
    const dryResult = JSON.parse(dry.stdout);
    expect(dryResult.targets.map(item => item.status)).toEqual(['would_delete', 'would_delete']);
    expect(dryResult.apply_precondition).toMatch(/no other process may modify/);
    expect(fs.existsSync(target('document-context.json'))).toBe(true);

    const apply = spawnSync(process.execPath, [cliPath, '--project-root', root, '--apply'], { encoding: 'utf8' });
    expect(apply.status).toBe(0);
    expect(apply.stderr).toBe('');
    const parsed = JSON.parse(apply.stdout);
    expect(parsed.applied).toBe(true);
    expect(parsed.apply_precondition).toBe(dryResult.apply_precondition);
    expect(parsed.targets.map(item => item.status)).toEqual(['deleted', 'deleted']);
  });

  test('rejects relative, missing, and multiple roots with usage exit code', () => {
    expect(run([]).code).toBe(2);
    expect(run(['--project-root', 'relative']).code).toBe(2);
    expect(run(['--project-root', root, '--project-root', root]).code).toBe(2);
    expect(run(['--project-root', path.join(temp, 'missing')]).code).toBe(2);
    expect(run(['--project-root', path.join(temp, '..', 'outside')]).code).toBe(2);
  });

  test('rejects a project root reached through a directory symlink or junction', () => {
    const alias = path.join(temp, 'alias');
    createDirectoryLink(root, alias);

    const { code, result } = run(['--project-root', path.join(alias, path.basename(root))]);

    expect(code).toBe(1);
    expect(result.targets.every(item => item.status === 'blocked')).toBe(true);
  });

  test('rejects an ancestor junction before inspecting or deleting target contents', () => {
    const realParent = path.join(temp, 'real-parent');
    const linkedParent = path.join(temp, 'linked-parent');
    const linkedRoot = path.join(linkedParent, 'project');
    fs.mkdirSync(path.join(realParent, 'project'), { recursive: true });
    createDirectoryLink(realParent, linkedParent);
    fs.mkdirSync(path.join(realParent, 'project', '.mcu-workbench', 'document-context'), { recursive: true });

    const { code } = run(['--project-root', linkedRoot, '--apply']);
    expect(code).toBe(1);
    expect(fs.existsSync(path.join(realParent, 'project', '.mcu-workbench', 'document-context'))).toBe(true);
  });

  test('rejects a target junction and leaves the other target untouched', () => {
    const outside = path.join(temp, 'outside');
    fs.mkdirSync(outside);
    fs.writeFileSync(path.join(outside, 'keep.txt'), 'outside');
    fs.mkdirSync(path.join(root, '.mcu-workbench'), { recursive: true });
    fs.writeFileSync(target('document-context.json'), 'keep');
    createDirectoryLink(outside, target('document-context'));

    const { code, result } = run(['--project-root', root, '--apply']);
    expect(code).toBe(1);
    expect(result.targets[0].status).toBe('blocked');
    expect(result.targets[1].status).toBe('would_delete');
    expect(fs.existsSync(path.join(outside, 'keep.txt'))).toBe(true);
    expect(fs.readFileSync(target('document-context.json'), 'utf8')).toBe('keep');
  });

  test('does not follow a nested directory junction while removing the allowed tree', () => {
    const outside = path.join(temp, 'outside');
    fs.mkdirSync(outside);
    fs.writeFileSync(path.join(outside, 'keep.txt'), 'outside');
    fs.mkdirSync(target('document-context'), { recursive: true });
    createDirectoryLink(outside, target('document-context/external'));

    const { code } = run(['--project-root', root, '--apply']);
    expect(code).toBe(0);
    expect(fs.existsSync(target('document-context'))).toBe(false);
    expect(fs.readFileSync(path.join(outside, 'keep.txt'), 'utf8')).toBe('outside');
  });

  test('reports partial apply failure without claiming full success', () => {
    fs.mkdirSync(target('document-context'), { recursive: true });
    fs.writeFileSync(target('document-context/index.json'), '{}');
    fs.writeFileSync(target('document-context.json'), '{}');
    const remove = fs.rmSync.bind(fs);
    jest.spyOn(fs, 'rmSync')
      .mockImplementationOnce((...args) => remove(...args))
      .mockImplementationOnce(() => { const error = new Error('denied'); error.code = 'EACCES'; throw error; });

    const { code, result } = run(['--project-root', root, '--apply']);
    expect(code).toBe(1);
    expect(result.targets.map(item => item.status)).toEqual(['deleted', 'error']);
    expect(result.applied).toBe(true);
    expect(fs.existsSync(target('document-context'))).toBe(false);
    expect(fs.existsSync(target('document-context.json'))).toBe(true);
    expect(result.errors).toHaveLength(1);
  });
});

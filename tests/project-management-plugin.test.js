const fs = require('fs');
const path = require('path');
const root = path.resolve(__dirname, '..');

describe('Project Management independent plugin package', () => {
  test('package, descriptors and host manifests share the source plugin ID', () => {
    const descriptor = require('../descriptor.json');
    const plugin = require('../plugin.json');
    const pkg = require('../package.json');
    const codex = require('../.codex-plugin/plugin.json');
    const cursor = require('../.cursor-plugin/plugin.json');
    expect([descriptor.id, plugin.id, pkg.name, codex.name, cursor.name]).toEqual(Array(5).fill('mcu-workbench-project-management'));
    expect(plugin.hosts).toEqual(['codex', 'cursor']);
    expect(pkg.private).toBe(false);
    for (const script of ['document-context:design', 'document-context:scan', 'document-context:init', 'document-context:sync', 'document-context:validate', 'document-context:context', 'document-context:promote', 'document-context:archive']) {
      expect(pkg.scripts[script]).toBeDefined();
    }
  });

  test('local validator closes the seven Skill sources and link graph', () => {
    const { validateProjectManagementPlugin } = require('../scripts/validate');
    const result = validateProjectManagementPlugin();
    expect(result.valid).toBe(true);
    expect(result.skillCount).toBe(7);
    expect(result.missingSkills).toHaveLength(0);
    expect(result.linkErrors).toBe(0);
    expect(result.sharedFileCount).toBe(0);
  });

  test('runtime, CLI and helpers use package-local dependencies only', () => {
    for (const file of ['lib/document-context.js', 'lib/document-context-context-selector.js', 'lib/document-context-readme.js', 'lib/document-context-store.js', 'scripts/document-context-api.js']) {
      expect(fs.existsSync(path.join(root, file))).toBe(true);
    }
    for (const file of ['scripts/validate.js', 'scripts/sync-skills.js', 'scripts/prepare-skill-links.js', 'lib/skill-links.js', 'lib/contracts.js']) {
      const source = fs.readFileSync(path.join(root, file), 'utf8');
      expect(source).not.toMatch(/skills\/catalog|packages\/contracts|mcu-workbench-host_ai|plugins\/mcu-workbench-project-management/);
    }
  });
});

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
    const cursorMarketplace = require('../.cursor-plugin/marketplace.json');
    expect([descriptor.id, plugin.id, pkg.name, codex.name, cursor.name]).toEqual(Array(5).fill('them-project-management'));
    expect(plugin.hosts).toEqual(['codex', 'cursor']);
    expect(pkg.private).toBe(false);
    expect(Object.keys(pkg.scripts).filter(script => script.startsWith('document-context:'))).toEqual([]);
    expect(descriptor.capabilities[0].permissions).not.toContain('document-context');
    expect(descriptor.capabilities[0].permissions).toEqual(expect.arrayContaining(['project-workflow', 'project-governance']));
    const descriptions = [pkg.description, plugin.description, descriptor.description, codex.description, cursor.description,
      cursorMarketplace.metadata.description, cursorMarketplace.plugins[0].description];
    expect(descriptions.join('\n')).not.toMatch(/document context|workflow-document-context|Doc Context/i);
  });

  test('local validator closes the twenty-one Skill sources and link graph', () => {
    const { validateProjectManagementPlugin } = require('../scripts/validate');
    const result = validateProjectManagementPlugin();
    expect(result.valid).toBe(true);
    expect(result.skillCount).toBe(21);
    expect(result.missingSkills).toHaveLength(0);
    expect(result.linkErrors).toBe(0);
    expect(result.sharedFileCount).toBe(0);
  });

  test('governance cleanup and helpers use package-local dependencies only', () => {
    for (const file of ['skills/embedded-project-workflow/SKILL.md', 'skills/embedded-project-governance/SKILL.md', 'skills/embedded-project-governance/scripts/cleanup-legacy-doc-context.js']) {
      expect(fs.existsSync(path.join(root, file))).toBe(true);
    }
    for (const file of ['scripts/validate.js', 'scripts/sync-skills.js', 'scripts/prepare-skill-links.js', 'lib/skill-links.js', 'lib/contracts.js']) {
      const source = fs.readFileSync(path.join(root, file), 'utf8');
      expect(source).not.toMatch(/skills\/catalog|packages\/contracts|mcu-workbench-host_ai|plugins\/them-project-management/);
    }
  });
});

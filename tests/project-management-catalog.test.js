const fs = require('fs');
const path = require('path');
const { pluginSkills, resolveSkillId } = require('../lib/skill-map');

const expected = ['embedded-team-sync', 'workflow-document-context', 'embedded-change-report', 'embedded-llm-guardrails', 'embedded-project-intake', 'market-mrd-analyst', 'chip-driver-manual', 'chip-resource-finder', 'embedded-architecture-planner', 'embedded-coding-standard', 'embedded-minimal-project-builder', 'embedded-prd-to-logic', 'embedded-project-scaffold', 'mrd-to-prd'];

describe('Project Management local Skill map', () => {
  test('registers only the fourteen project-management Skills from package-local paths', () => {
    expect(pluginSkills.map(skill => skill.id)).toEqual(expected);
    expect(pluginSkills.every(skill => skill.kind === 'canonical' && skill.sourcePath.startsWith('skills/'))).toBe(true);
    for (const skill of pluginSkills) {
      expect(fs.existsSync(path.join(__dirname, '..', skill.sourcePath, 'SKILL.md'))).toBe(true);
    }
  });

  test('resolves the two local Skill IDs without a monorepo catalog', () => {
    expect(resolveSkillId('embedded-team-sync')).toBe('embedded-team-sync');
    expect(resolveSkillId('workflow-document-context')).toBe('workflow-document-context');
    expect(resolveSkillId('workflow-requirements-router')).toBeNull();
  });
});

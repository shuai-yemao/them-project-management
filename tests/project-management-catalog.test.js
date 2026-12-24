const fs = require('fs');
const path = require('path');
const { pluginSkills, resolveSkillId } = require('../lib/skill-map');

const expected = ['embedded-team-sync', 'embedded-project-workflow', 'embedded-project-governance', 'embedded-project-plan', 'embedded-change-report', 'embedded-llm-guardrails', 'embedded-project-intake', 'market-mrd-analyst', 'embedded-coding-standard', 'embedded-minimal-project-builder', 'embedded-prd-to-logic', 'embedded-software-requirements', 'embedded-user-manual', 'mrd-to-prd', 'git-repository-audit', 'git-branch-worktree', 'git-change-commit', 'git-integration', 'git-remote-sync', 'git-tags', 'git-recovery'];

describe('Project Management local Skill map', () => {
  test('registers only the twenty-one project-management Skills from package-local paths', () => {
    expect(pluginSkills.map(skill => skill.id)).toEqual(expected);
    expect(pluginSkills.every(skill => skill.kind === 'canonical' && skill.sourcePath.startsWith('skills/'))).toBe(true);
    for (const skill of pluginSkills) {
      expect(fs.existsSync(path.join(__dirname, '..', skill.sourcePath, 'SKILL.md'))).toBe(true);
    }
  });

  test('resolves the two local Skill IDs without a monorepo catalog', () => {
    expect(resolveSkillId('embedded-team-sync')).toBe('embedded-team-sync');
    expect(resolveSkillId('embedded-project-workflow')).toBe('embedded-project-workflow');
    expect(resolveSkillId('embedded-project-governance')).toBe('embedded-project-governance');
    expect(resolveSkillId('workflow-requirements-router')).toBeNull();
  });
});

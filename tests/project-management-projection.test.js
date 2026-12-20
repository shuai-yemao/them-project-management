const fs = require('fs');
const os = require('os');
const path = require('path');
const { syncSkillProjections } = require('../scripts/sync-skills');
const { validateProjectManagementPlugin } = require('../scripts/validate');

describe('Project Management protected Skill projections', () => {
  let projectRoot;
  beforeEach(() => { projectRoot = fs.mkdtempSync(path.join(os.tmpdir(), 'project-management-projection-')); });
  afterEach(() => { fs.rmSync(projectRoot, { recursive: true, force: true }); });

  test('projects the registered local Skills, writes an owner marker and stays idempotent', () => {
    const first = syncSkillProjections({ projectRoot });
    expect(first.status).toBe('created');
    expect(first.fileCount).toBeGreaterThan(2);
    const validation = validateProjectManagementPlugin({ projectRoot });
    expect(validation.valid).toBe(true);
    expect(validation.projectionFileCount).toBe(first.fileCount);
    expect(syncSkillProjections({ projectRoot }).status).toBe('unchanged');
  });

  test('refuses edits to a package-managed projection', () => {
    syncSkillProjections({ projectRoot });
    const file = path.join(projectRoot, 'skills/embedded-team-sync/SKILL.md');
    fs.appendFileSync(file, '\nmanual edit\n');
    expect(() => syncSkillProjections({ projectRoot })).toThrow(/drift/i);
  });
});

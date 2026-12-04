const fs = require('fs');
const path = require('path');

const readme = fs.readFileSync(path.join(__dirname, '..', 'README.md'), 'utf8');

describe('Project Management reader README', () => {
  test('explains the package, both project modes and main responsibilities', () => {
    expect(readme).toMatch(/^# THEM Project Management/m);
    expect(readme).toMatch(/## 项目模式/);
    expect(readme).toMatch(/新项目开发/);
    expect(readme).toMatch(/旧项目接手/);
    expect(readme).toMatch(/embedded-project-workflow/);
    expect(readme).toMatch(/embedded-project-governance/);
    expect(readme).toMatch(/## 仓库结构/);
  });

  test('points readers to live validation commands and contains no retired usage', () => {
    expect(readme).toMatch(/npm test/);
    expect(readme).toMatch(/npm run validate/);
    expect(readme).not.toMatch(/workflow-document-context|document-context-api\.js|document-context:(design|scan|init|sync|validate|context|promote|archive)|T-010/);
  });
});

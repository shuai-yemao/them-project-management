const fs = require('fs');
const os = require('os');
const path = require('path');
const { runDocumentContext } = require('../lib/document-context');

describe('Doc Context architecture README compatibility', () => {
  test('manages project and two-level architecture READMEs while preserving manual content and exclusions', () => {
    const root = fs.mkdtempSync(path.join(os.tmpdir(), 'claude-readme-'));
    try {
      for (const directory of [
        '00_文档/04_需求文档',
        '00_Docs/04_需求文档',
        '03_Platform/platform_mcu/inc/deep',
        '05_Vendor/lvgl/src/core',
        'build/generated'
      ]) fs.mkdirSync(path.join(root, directory), { recursive: true });
      fs.writeFileSync(path.join(root, '03_Platform', 'README.md'), '# 手写 Platform 说明\n', 'utf8');
      fs.writeFileSync(path.join(root, '03_Platform', 'platform_mcu', 'inc', 'platform_demo.h'), [
        '/** @brief Platform demo capability contract. */',
        '#pragma once',
        '#include "platform_type.h"',
        'int platform_demo_read(void);',
        '#define PLATFORM_DEMO_READY 1',
        ''
      ].join('\n'), 'utf8');

       const readmeScan = runDocumentContext({ action: 'scan', root });
       const readmePaths = readmeScan.scan.readme.entries.map((entry) => entry.path);
      expect(readmePaths).toEqual(expect.arrayContaining([
        '',
        '00_Docs',
        '00_Docs/04_需求文档',
        '03_Platform',
        '03_Platform/platform_mcu',
        '03_Platform/platform_mcu/inc',
        '05_Vendor',
        '05_Vendor/lvgl',
        '05_Vendor/lvgl/src'
      ]));
      expect(readmePaths).not.toEqual(expect.arrayContaining([
        '00_文档',
        '00_文档/04_需求文档',
        'build',
        '05_Vendor/lvgl/src/core',
        '03_Platform/platform_mcu/inc/deep'
      ]));

      const result = runDocumentContext({ action: 'init', root, write: true });
      expect(result.exitCode).toBe(0);
      expect(fs.readFileSync(path.join(root, '03_Platform', 'README.md'), 'utf8')).toContain('# 手写 Platform 说明');
      expect(fs.readFileSync(path.join(root, '03_Platform', 'README.md'), 'utf8')).toContain('mcu-workbench:readme-managed:start');
      expect(fs.readFileSync(path.join(root, '03_Platform', 'README.md'), 'utf8')).toContain('### 这是什么');
      expect(fs.readFileSync(path.join(root, '03_Platform', 'README.md'), 'utf8')).toContain('```mermaid');
      expect(fs.readFileSync(path.join(root, '03_Platform', 'README.md'), 'utf8')).toContain('当前目录：03_Platform');
      expect(fs.readFileSync(path.join(root, '03_Platform', 'README.md'), 'utf8')).toContain('禁止依赖');
      expect(fs.existsSync(path.join(root, '00_Docs', '04_需求文档', 'README.md'))).toBe(true);
      expect(fs.existsSync(path.join(root, '05_Vendor', 'lvgl', 'src', 'README.md'))).toBe(true);
      expect(fs.readFileSync(path.join(root, '03_Platform', 'platform_mcu', 'inc', 'README.md'), 'utf8'))
        .toContain('公共头文件目录');
      const detailedReadme = fs.readFileSync(path.join(root, '03_Platform', 'platform_mcu', 'inc', 'README.md'), 'utf8');
      expect(detailedReadme).toContain('#### 文件/模块说明');
      expect(detailedReadme).toContain('platform_demo.h');
      expect(detailedReadme).toContain('Platform demo capability contract.');
      expect(detailedReadme).toContain('platform_demo_read()');
      expect(detailedReadme).toContain('platform_type.h');
      expect(detailedReadme).toContain('源码注释');
      expect(fs.readFileSync(path.join(root, '05_Vendor', 'lvgl', 'src', 'README.md'), 'utf8'))
        .toContain('实现源码目录');
      expect(fs.existsSync(path.join(root, '05_Vendor', 'lvgl', 'src', 'core', 'README.md'))).toBe(false);
      expect(fs.existsSync(path.join(root, '00_文档', '04_需求文档', 'README.md'))).toBe(false);
      expect(fs.existsSync(path.join(root, 'build', 'generated', 'README.md'))).toBe(false);

      fs.appendFileSync(path.join(root, '03_Platform', 'README.md'), '\n## 手写补充\n', 'utf8');
      expect(runDocumentContext({ action: 'validate', root }).exitCode).toBe(0);
      const readmePath = path.join(root, '03_Platform', 'README.md');
      const readmeContent = fs.readFileSync(readmePath, 'utf8');
      fs.writeFileSync(readmePath, readmeContent.replace(
        '<!-- mcu-workbench:readme-managed:end -->',
        'manual edit inside managed block\n<!-- mcu-workbench:readme-managed:end -->'
      ), 'utf8');
      const drift = runDocumentContext({ action: 'validate', root });
      expect(drift.exitCode).toBe(1);
      expect(drift.errors).toEqual(expect.arrayContaining([
        expect.objectContaining({ code: 'MANAGED_ARTIFACT_DRIFT', file: '03_Platform/README.md' })
      ]));
    } finally {
      fs.rmSync(root, { recursive: true, force: true });
    }
  });

});

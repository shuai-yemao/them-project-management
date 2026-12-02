'use strict';
const path=require('path');
const { validateSkillLinks }=require('../lib/skill-links');
const root=path.resolve(__dirname,'..');
const result=validateSkillLinks({root,boundaryRoot:root});
if(result.summary.errors){console.error(result.findings.map(x=>x.file+':'+x.line+' '+x.ruleId+' '+x.message).join('\n'));process.exitCode=1;}else console.log('Local Project Management Skill links valid across '+result.summary.files+' Markdown files.');

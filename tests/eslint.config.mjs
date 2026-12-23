// 빠진 이름(오타 · 파일 나누다 빠뜨린 것)만 잡는 검사 · 글 모양은 보지 않음
import globals from 'globals';
const g = { ...globals.browser, TEXT: 'readonly', YullEditor: 'readonly', YullAudit: 'readonly', FBAPI: 'readonly' };
const rules = { 'no-undef': 'error', 'no-dupe-keys': 'error', 'no-unreachable': 'error', 'no-const-assign': 'error' };
export default [
  { files: ['app.js', 'scenario.js', 'editor.js', 'audit.js', 'texts-editor.js'], languageOptions: { sourceType: 'script', ecmaVersion: 'latest', globals: g }, rules },
  { files: ['texts.js'], languageOptions: { sourceType: 'script', ecmaVersion: 'latest' }, rules },
  { files: ['fb.js'], languageOptions: { sourceType: 'module', ecmaVersion: 'latest', globals: g }, rules }
];

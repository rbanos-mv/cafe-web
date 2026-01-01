module.exports = {
  parser: '@typescript-eslint/parser',
  extends: ['eslint:recommended', '@typescript-eslint/recommended'],
  env: { browser: true, es2022: true },
  rules: { '@typescript-eslint/no-unused-vars': 'warn' }
};
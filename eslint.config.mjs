import tseslint from 'typescript-eslint';
export default [
  { ignores: ['**/dist/**', '**/dist-development/**', '**/dist-site/**', '**/node_modules/**'] },
  ...tseslint.configs.recommended,
  { files: ['**/*.{mjs,ts}'], rules: { 'no-eval': 'error', 'no-implied-eval': 'error', 'no-new-func': 'error', '@typescript-eslint/no-explicit-any': 'error' } }
];

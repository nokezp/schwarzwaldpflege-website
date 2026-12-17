import eslint from '@eslint/js';
import stylistic from '@stylistic/eslint-plugin';
import prettier from 'eslint-config-prettier';
import astro from 'eslint-plugin-astro';
import globals from 'globals';
import tseslint from 'typescript-eslint';

export default tseslint.config(
  {
    ignores: [
      'node_modules/**',
      '.yarn/**',
      '.astro/**',
      'dist/**',
      'coverage/**',
      'design/stitch/**',
    ],
  },
  eslint.configs.recommended,
  ...tseslint.configs.recommended,
  ...astro.configs['flat/recommended'],
  {
    files: ['**/*.{js,mjs,cjs,ts,astro}'],
    languageOptions: { globals: { ...globals.node, ...globals.browser } },
  },
  prettier,
  {
    files: ['**/*.{js,mjs,cjs,ts,astro}'],
    plugins: { '@stylistic': stylistic },
    rules: {
      curly: ['error', 'all'],
      'nonblock-statement-body-position': ['error', 'below'],
      '@stylistic/padding-line-between-statements': [
        'error',
        { blankLine: 'always', prev: 'function', next: '*' },
        { blankLine: 'always', prev: '*', next: 'function' },
      ],
      '@stylistic/lines-between-class-members': ['error', 'always'],
    },
  },
);

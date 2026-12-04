import js from '@eslint/js';
import tsPlugin from 'typescript-eslint';
import sonarjs from 'eslint-plugin-sonarjs';
import reactHooks from 'eslint-plugin-react-hooks';
import reactRefresh from 'eslint-plugin-react-refresh';

export default [
  { ignores: ['dist', 'build', 'node_modules', '.output', '.wrangler', '.vinxi', '.tanstack'] },
  
  js.configs.recommended,
  ...tsPlugin.configs.recommended,
  sonarjs.configs.recommended,
  
  {
    files: ['**/*.{js,jsx,ts,tsx}'],
    plugins: {
      'react-hooks': reactHooks,
      'react-refresh': reactRefresh,
    },
    rules: {
      // Complexidade
      'complexity': ['warn', 10],
      'sonarjs/cognitive-complexity': ['warn', 15],
      'max-depth': ['warn', 3],
      'max-nested-callbacks': ['warn', 3],
      
      // Duplicação
      'sonarjs/no-duplicate-string': ['warn', { threshold: 3 }],
      'sonarjs/no-duplicated-branches': 'warn',
      
      // React
      'react-hooks/rules-of-hooks': 'error',
      'react-hooks/exhaustive-deps': 'warn',
      'react-refresh/only-export-components': 'warn',
      
      // TypeScript
      '@typescript-eslint/no-explicit-any': 'warn',
      '@typescript-eslint/no-unused-vars': ['warn', { argsIgnorePattern: '^_' }],
      
      // Vulnerabilidade
      'sonarjs/code-eval': 'error',
      'sonarjs/slow-regex': 'warn',
    },
  },
];

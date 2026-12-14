const tsPlugin = require('@typescript-eslint/eslint-plugin');
const tsParser = require('@typescript-eslint/parser');
const sonarjs = require('eslint-plugin-sonarjs');
const jsdoc = require('eslint-plugin-jsdoc');
const js = require('@eslint/js');
const globals = require('globals');

module.exports = [
  {
    // 旧 .eslintignore と同じ対象を除外
    ignores: ['node_modules/', 'dist/', 'coverage/', 'docs/', '**/*.js', '**/*.cjs', 'tests/']
  },
  {
    files: ['**/*.ts'],
    languageOptions: {
      parser: tsParser,
      ecmaVersion: 2022,
      sourceType: 'module',
      parserOptions: {
        project: './tsconfig.json'
      },
      globals: {
        ...globals.node,
        ...globals.es2021
      }
    },
    plugins: {
      '@typescript-eslint': tsPlugin,
      sonarjs,
      jsdoc
    },
    rules: {
      ...js.configs.recommended.rules,
      ...tsPlugin.configs['eslint-recommended'].overrides[0].rules,
      ...tsPlugin.configs.recommended.rules,
      ...sonarjs.configs.recommended.rules,
      ...jsdoc.configs.recommended.rules,
      'sonarjs/cognitive-complexity': ['error', 10],
      '@typescript-eslint/no-unused-vars': ['warn'],
      '@typescript-eslint/no-explicit-any': ['error'],
      'jsdoc/require-jsdoc': [
        'error',
        {
          require: {
            FunctionDeclaration: true,
            MethodDefinition: true,
            ClassDeclaration: true,
            ArrowFunctionExpression: false,
            FunctionExpression: true
          },
          contexts: [
            'TSInterfaceDeclaration',
            'TSTypeAliasDeclaration'
          ]
        }
      ],
      'jsdoc/require-param': 'error',
      'jsdoc/require-returns': 'error',
      'jsdoc/require-param-type': 'off',
      'jsdoc/require-returns-type': 'off',
      'jsdoc/check-tag-names': ['error', {
        definedTags: ['処理名', '処理概要', '実装理由']
      }]
    }
  }
];

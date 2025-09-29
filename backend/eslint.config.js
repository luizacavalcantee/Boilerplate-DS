const path = require('path');

module.exports = [
  {
    ignores: ['node_modules/', 'dist/', 'build/', 'coverage/', '*.js'],
    languageOptions: {
      ecmaVersion: 2017,
      sourceType: 'module',
      parser: require('@typescript-eslint/parser'),
      globals: {
        process: 'readonly',
        __dirname: 'readonly',
        module: 'readonly',
        exports: 'readonly',
        require: 'readonly',
        Buffer: 'readonly',
        globalThis: 'readonly',
        describe: 'readonly',
        it: 'readonly',
        expect: 'readonly',
        beforeEach: 'readonly',
        afterEach: 'readonly',
        test: 'readonly',
        jest: 'readonly',
      },
    },
    plugins: {
      '@typescript-eslint': require('@typescript-eslint/eslint-plugin'),
      import: require('eslint-plugin-import'),
      node: require('eslint-plugin-node'),
      jest: require('eslint-plugin-jest'),
      security: require('eslint-plugin-security'),
    },
    settings: {
      'import/resolver': {
        typescript: {},
        alias: {
          map: [
            ['@controllers', './src/controllers'],
            ['@DTOs', './src/DTOs'],
            ['@repositories', './src/repositories'],
            ['@database', './src/database'],
          ],
          extensions: ['.ts', '.js'],
        },
      },
    },
    rules: {
      camelcase: 'off',
      'no-console': 'off',
      'import/extensions': [
        'error',
        'ignorePackages',
        {
          js: 'never',
          jsx: 'never',
          ts: 'never',
          tsx: 'never',
        },
      ],
      'import/no-unresolved': [
        2,
        { caseSensitive: false, commonjs: true, amd: true },
      ],
      'class-methods-use-this': 'off',
      'import/prefer-default-export': 'off',
      'linebreak-style': 'off',
      'no-underscore-dangle': ['error', { allow: ['_id', '_doc', '_update'] }],
      'object-curly-newline': 'off',
      'implicit-arrow-linebreak': 'off',
      'node/no-missing-require': 'off',
      'node/no-extraneous-import': 'off',
      'node/no-extraneous-require': 'off',
      'node/no-unpublished-require': 'off',
      'node/no-unpublished-import': 'off',
      'node/no-missing-import': 'off',
      'import/no-extraneous-dependencies': 'error',
    },
  },
];

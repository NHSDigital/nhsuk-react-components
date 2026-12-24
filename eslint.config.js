import { join } from 'node:path'

import { includeIgnoreFile } from '@eslint/config-helpers'
import eslint from '@eslint/js'
import pluginReact from '@eslint-react/eslint-plugin'
import { defineConfig, globalIgnores } from 'eslint/config'
import configPrettier from 'eslint-config-prettier/flat'
import pluginImportX from 'eslint-plugin-import-x'
import pluginJsxA11y from 'eslint-plugin-jsx-a11y-x'
import pluginNodeImport from 'eslint-plugin-node-import'
import globals from 'globals'
import pluginTypeScript from 'typescript-eslint'

const rootPath = import.meta.dirname
const gitignorePath = join(rootPath, '.gitignore')

export default defineConfig([
  {
    files: ['**/*.{js,ts,tsx}'],
    extends: [
      eslint.configs.recommended,
      pluginImportX.configs['flat/recommended'],
      pluginTypeScript.configs.recommended,
      pluginNodeImport.configs['flat/recommended'],
      configPrettier
    ],
    languageOptions: {
      parserOptions: {
        ecmaVersion: 'latest',
        projectService: true,
        tsconfigRootDir: rootPath
      }
    },
    rules: {
      // Turn off rules that are handled by TypeScript
      // https://typescript-eslint.io/troubleshooting/typed-linting/performance/#eslint-plugin-import
      'import-x/default': 'off',
      'import-x/named': 'off',
      'import-x/namespace': 'off',
      'import-x/no-cycle': 'off',
      'import-x/no-deprecated': 'off',
      'import-x/no-named-as-default': 'off',
      'import-x/no-named-as-default-member': 'off',
      'import-x/no-unresolved': 'off',
      'import-x/no-unused-modules': 'off',

      // Check import or require statements are A-Z ordered
      'import-x/order': [
        'error',
        {
          'alphabetize': {
            order: 'asc'
          },
          'groups': [
            'builtin',
            'external',
            'internal',
            ['parent', 'sibling'],
            'index'
          ],
          'named': true,
          'newlines-between': 'always'
        }
      ],

      // Prefer rules that are type aware
      'no-redeclare': 'off',
      'no-undef': 'off',
      'no-unused-vars': 'off',
      '@typescript-eslint/no-redeclare': 'error',
      '@typescript-eslint/no-unused-vars': [
        'error',
        {
          argsIgnorePattern: '^_',
          varsIgnorePattern: '^_',
          ignoreRestSiblings: true
        }
      ]
    },
    settings: {
      'import-x/internal-regex': '^#(components|patterns|util)(/|$)'
    }
  },
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      pluginJsxA11y.configs.recommended,
      pluginReact.configs['recommended-typescript']
    ],
    languageOptions: {
      globals: globals.browser,
      parserOptions: {
        ecmaFeatures: { jsx: true },
        sourceType: 'module'
      }
    },
    rules: {
      '@eslint-react/no-children-map': 'off',
      '@eslint-react/no-children-to-array': 'off',
      '@eslint-react/no-clone-element': 'off'
    },
    settings: {
      'react-x': {
        version: '18.2.0'
      }
    }
  },
  {
    files: ['**/*.{cjs,js}'],
    languageOptions: {
      globals: globals.node
    }
  },
  {
    files: ['**/*.cjs'],
    rules: {
      '@typescript-eslint/no-require-imports': 'off',
      '@typescript-eslint/no-var-requires': 'off'
    }
  },
  {
    files: ['**/*.test.{ts,tsx}'],
    languageOptions: {
      globals: globals.jest
    }
  },
  {
    files: ['**/*.stories.tsx'],
    rules: { '@typescript-eslint/no-unused-vars': 'off' }
  },
  globalIgnores(['**/coverage/', '**/dist/']),
  includeIgnoreFile(gitignorePath, 'Imported .gitignore patterns')
])

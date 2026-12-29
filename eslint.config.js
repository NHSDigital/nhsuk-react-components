import { join } from 'node:path'

import { includeIgnoreFile } from '@eslint/config-helpers'
import eslint from '@eslint/js'
import pluginReact from '@eslint-react/eslint-plugin'
import { defineConfig, globalIgnores } from 'eslint/config'
import configPrettier from 'eslint-config-prettier/flat'
import pluginESx from 'eslint-plugin-es-x'
import pluginImportX from 'eslint-plugin-import-x'
import pluginJest from 'eslint-plugin-jest'
import pluginJsxA11y from 'eslint-plugin-jsx-a11y-x'
import pluginNodeImport from 'eslint-plugin-node-import'
import pluginPromise from 'eslint-plugin-promise'
import pluginStorybook from 'eslint-plugin-storybook'
import pluginTestingLibrary from 'eslint-plugin-testing-library'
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
      pluginTypeScript.configs.strictTypeChecked,
      pluginTypeScript.configs.stylisticTypeChecked,
      pluginNodeImport.configs['flat/recommended'],
      pluginPromise.configs['flat/recommended'],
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
      // Allow void return shorthand in arrow functions
      '@typescript-eslint/no-confusing-void-expression': [
        'error',
        {
          ignoreArrowShorthand: true
        }
      ],

      // Allow context to contain empty arrow functions
      '@typescript-eslint/no-empty-function': [
        'error',
        { allow: ['arrowFunctions'] }
      ],

      // Allow examples to contain unused expressions
      '@typescript-eslint/no-unused-expressions': 'off',

      // Allow unused vars with expected names only
      '@typescript-eslint/no-unused-vars': [
        'error',
        {
          argsIgnorePattern: '^_',
          varsIgnorePattern: '^_',
          ignoreRestSiblings: true
        }
      ],

      // Allow logical `||` for falsy boolean and string fallbacks
      '@typescript-eslint/prefer-nullish-coalescing': [
        'error',
        {
          ignoreBooleanCoercion: true,
          ignorePrimitives: {
            boolean: true,
            string: true
          }
        }
      ],

      // Check type support for template string implicit `.toString()`
      '@typescript-eslint/restrict-template-expressions': [
        'error',
        {
          allowBoolean: true,
          allowNumber: true
        }
      ],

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

      // Automatically use template strings
      'no-useless-concat': 'error',
      'prefer-template': 'error',

      // Flow control – avoid continue and else blocks after return statements
      // in if statements
      'no-continue': 'error',
      'no-else-return': 'error',

      // Avoid hard to read multi assign statements
      'no-multi-assign': 'error',

      // Prefer rules that are type aware
      'no-redeclare': 'off',
      'no-undef': 'off',
      'no-unused-vars': 'off'
    },
    settings: {
      'import-x/internal-regex': '^#(components|patterns|util)(/|$)'
    }
  },
  {
    files: ['**/*.{ts,tsx}'],
    ignores: [
      'src/setupTests.ts',
      'src/util/components/index.tsx',
      '.storybook/**/*.{ts,tsx}',
      '**/*.test.{ts,tsx}'
    ],
    extends: [pluginESx.configs['flat/restrict-to-es2015']],
    languageOptions: {
      globals: globals.browser,
      parserOptions: {
        // Note: Allow ES2015 for import/export syntax
        ecmaVersion: 2015
      }
    },
    rules: {
      // Promise.prototype.catch() errors cannot be typed in JavaScript
      // '@typescript-eslint/use-unknown-in-catch-callback-variable': 'off',

      // ES modules include ES2016 '[].includes()' coverage
      // https://browsersl.ist/#q=supports+es6-module+and+not+supports+array-includes
      'es-x/no-array-prototype-includes': 'off',

      // Allow dynamic import for bundlers
      'es-x/no-dynamic-import': 'off',

      // Babel transpiles ES2020 `??` nullish coalescing
      'es-x/no-nullish-coalescing-operators': 'off',

      // Babel transpiles ES2020 optional chaining
      'es-x/no-optional-chaining': 'off',

      // TypeScript runtime library supports ES2018 rest/spread properties
      'es-x/no-rest-spread-properties': 'off'
    }
  },
  {
    files: ['**/*.tsx'],
    extends: [
      pluginJsxA11y.configs.recommended,
      pluginReact.configs['recommended-typescript']
    ],
    languageOptions: {
      parserOptions: {
        ecmaFeatures: { jsx: true }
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
    extends: [
      pluginJest.configs['flat/recommended'],
      pluginJest.configs['flat/style'],
      pluginTestingLibrary.configs['flat/react']
    ],
    languageOptions: {
      globals: {
        ...globals.browser,
        ...pluginJest.environments.globals.globals
      }
    },
    rules: {
      'testing-library/no-node-access': 'off'
    }
  },
  {
    files: ['**/*.stories.tsx'],
    extends: [pluginStorybook.configs['flat/recommended']],
    rules: { '@typescript-eslint/no-unused-vars': 'off' }
  },
  globalIgnores(['**/coverage/', '**/dist/']),
  includeIgnoreFile(gitignorePath, 'Imported .gitignore patterns')
])

import { fileURLToPath } from 'node:url'

import { defineMain } from '@storybook/react-vite/node'
import preserveDirectives from 'rollup-preserve-directives'
import { type InlineConfig, mergeConfig } from 'vite'

export default defineMain({
  addons: ['@storybook/addon-docs'],
  features: {
    actions: false,
    interactions: false
  },
  framework: '@storybook/react-vite',

  staticDirs: ['../node_modules/nhsuk-frontend/dist/nhsuk'],
  stories: ['../stories/**/*.stories.@(ts|tsx)', '../stories/**/*.mdx'],

  viteFinal(config) {
    return mergeConfig(config, {
      build: {
        rolldownOptions: {
          plugins: [preserveDirectives()]
        }
      },
      oxc: {
        jsx: {
          runtime: 'automatic'
        }
      },
      resolve: {
        alias: [
          {
            find: /^#(components|patterns|util)\//,
            replacement: fileURLToPath(new URL('../src/$1/', import.meta.url))
          }
        ],
        tsconfigPaths: true
      }
    } satisfies InlineConfig)
  },
  storySorts: [
    {
      order: [
        'Welcome',
        'Migration Guides',
        'Form Elements',
        'Content Presentation',
        'Navigation',
        'Layout',
        'Patterns'
      ]
    }
  ]
})

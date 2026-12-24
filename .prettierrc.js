/**
 * @type {Config}
 */
export default {
  importOrder: ['<BUILTIN_MODULES>', '<THIRD_PARTY_MODULES>', '^#(.*)$', '^[./]'],
  importOrderSeparation: true,
  importOrderSortSpecifiers: true,
  plugins: ['@trivago/prettier-plugin-sort-imports'],
  printWidth: 100,
  quoteProps: 'consistent',
  semi: true,
  singleQuote: true,
  tabWidth: 2,
  trailingComma: 'all',
};

/**
 * @import { Config } from 'prettier'
 */

/**
 * @type {Config}
 */
export default {
  quoteProps: 'consistent',
  semi: false,
  singleQuote: true,
  trailingComma: 'none',
  overrides: [
    {
      files: '*.md',
      options: {
        embeddedLanguageFormatting: 'off',
        singleQuote: false,
      },
    },
    {
      files: '*.tsx',
      options: {
        printWidth: 100,
      },
    },
  ],
};

/**
 * @import { Config } from 'prettier'
 */

/**
 * Jest config
 *
 * @type {Config}
 */
export default {
  cacheDirectory: '<rootDir>/.cache/jest',
  collectCoverageFrom: ['<rootDir>/src/**/*.{js,ts,tsx}'],
  extensionsToTreatAsEsm: ['.ts', '.tsx'],
  setupFilesAfterEnv: ['<rootDir>/src/setupTests.ts'],
  testEnvironment: 'jsdom',
  transform: {
    '^.+\\.(js|ts|tsx)$': ['babel-jest', { rootMode: 'upward' }],
  },
};

/**
 * @import { Config } from 'jest'
 */

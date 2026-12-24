
// @ts-check
const { defineConfig, devices } = require('@playwright/test');

const authFile = 'playwright/.auth/user.json';

module.exports = defineConfig({
  testDir: './tests',

  // Test execution timeout
  timeout: 60_000,

  // Assertion timeout
  expect: {
    timeout: 10_000,
  },

  // Run independent tests in parallel
  fullyParallel: true,

  // Prevent accidental test.only in CI
  forbidOnly: !!process.env.CI,

  // Retry failed tests in CI
  retries: process.env.CI ? 2 : 0,

  // Use one worker in CI; default workers locally
  workers: process.env.CI ? 1 : undefined,

  // Store test results and artifacts
  outputDir: 'test-results/',

  // Test reporters
  reporter: [
    ['list'],
    ['html', { open: 'never' }],
  ],

  use: {
    // Application URL
    baseURL: 'https://www.saucedemo.com',

    // Custom test ID attribute
    testIdAttribute: 'data-test',

    // Capture trace on test failure
    trace: 'retain-on-failure',

    // Capture screenshot on test failure
    screenshot: 'only-on-failure',

    // Record video and retain it on failure
    video: 'retain-on-failure',
  },

  projects: [
    // Authentication setup
    {
      name: 'setup',
      testMatch: /.*\.setup\.js/,
    },

    // Chromium browser tests
    {
      name: 'chromium',
      use: {
        ...devices['Desktop Chrome'],
        storageState: authFile,
      },
      dependencies: ['setup'],
    },
  ],
});


// @ts-check
import { defineConfig, devices } from '@playwright/test';

export default defineConfig({

  testDir: './tests',

  timeout: 60000,

  // Run test files in parallel
  fullyParallel: true,

  // Prevent test.only from accidentally passing in CI
  forbidOnly: !!process.env.CI,

  // Retry failed tests in CI
  retries: process.env.CI ? 2 : 0,

  // Use one worker in CI
  workers: process.env.CI ? 1 : undefined,

  // Store test execution artifacts
  outputDir: 'test-results/',

  // Generate HTML report
  reporter: [
    ['html', { open: 'never' }]
  ],

  use: {

    // Capture screenshot when a test fails
    screenshot: 'only-on-failure',

    // Record video and retain it when a test fails
    video: 'retain-on-failure',

    // Capture trace when retrying failed tests
    trace: 'on-first-retry',

  },

  projects: [

    // Authentication setup
    {
      name: 'setup',
      testMatch: /.*\.setup\.js/,
    },

    // Chromium browser
    {
      name: 'chromium',
      use: {
        ...devices['Desktop Chrome'],
        storageState: 'playwright/.auth/user.json',
      },
      dependencies: ['setup'],
    },

  ],

});

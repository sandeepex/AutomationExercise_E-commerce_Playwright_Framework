import { defineConfig } from '@playwright/test';
import { EnvironmentConfig } from './src/config/EnvironmentConfig';

const env = new EnvironmentConfig();

export default defineConfig({
  testDir: './tests',
  timeout: env.values.timeout,
  expect: { timeout: env.values.expectTimeout },
  fullyParallel: true,
  workers: env.values.workers,
  retries: process.env.CI ? 1 : 0,
  forbidOnly: Boolean(process.env.CI),
  reporter: [
    ['list'],
    ['html', { outputFolder: 'reports/html-report', open: 'never' }],
    ['allure-playwright', { resultsDir: 'reports/allure-results' }],
  ],
  outputDir: 'reports/test-results',
  use: {
    baseURL: env.values.baseUrl,
    browserName: env.values.browser,
    headless: env.values.headless,
    actionTimeout: 10_000,
    navigationTimeout: env.values.navigationTimeout,
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    trace: 'on-first-retry',
  },
  
});

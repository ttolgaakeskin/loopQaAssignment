import type { PlaywrightTestConfig } from '@playwright/test';
import { config as appConfig } from './tests/config.ts';

const config: PlaywrightTestConfig = {
  testDir: './tests',
  timeout: appConfig.timeouts.test,
  expect: {
    timeout: appConfig.timeouts.expect
  },
  use: {
    headless: true,
    viewport: { width: 1280, height: 720 },
    ignoreHTTPSErrors: true,
    actionTimeout: appConfig.timeouts.action,
    navigationTimeout: appConfig.timeouts.navigation
  },
  reporter: [['list'], ['html', { outputFolder: 'playwright-report', open: 'never' }]]
};

export default config;

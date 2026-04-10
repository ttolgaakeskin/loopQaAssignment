import { test } from '@playwright/test';
import { LoginPage } from './pageObjects/LoginPage.ts';
import { BoardPage } from './pageObjects/BoardPage.ts';
import { testCases } from './testData.ts';
import { config } from './config.ts';

test.describe('Asana demo app data-driven tests', () => {
  for (const testCase of testCases) {
    test(testCase.name, async ({ page }) => {
      const loginPage = new LoginPage(page);
      const boardPage = new BoardPage(page);

      await loginPage.goto();
      await loginPage.login(config.credentials.email, config.credentials.password);

      await boardPage.navigateToSection(testCase.appSection);
      await boardPage.verifyTaskInColumn(testCase.taskTitle, testCase.column);
      await boardPage.verifyTaskTags(testCase.taskTitle, testCase.expectedTags);
    });
  }
});

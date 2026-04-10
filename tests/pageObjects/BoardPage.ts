import { Locator, Page, expect } from '@playwright/test';
import { config } from '../config.ts';

export class BoardPage {
  readonly page: Page;
  readonly navSectionButtons: Locator;

  constructor(page: Page) {
    this.page = page;
    this.navSectionButtons = page.locator('nav button, nav a');
  }

  async navigateToSection(name: string) {
    const section = this.navSectionButtons.filter({ hasText: name }).first(); 
    await expect(section).toBeVisible({ timeout: config.timeouts.expect });
    await section.click();
    await this.page.waitForLoadState('networkidle', { timeout: config.timeouts.navigation });
  }

  async verifyTaskInColumn(taskTitle: string, columnName: string) {
    const column = this.page.locator('div.flex.flex-col.w-80', {
      has: this.page.locator(`h2:has-text("${columnName}")`)
    }).first();  //to do section
    await expect(column).toBeVisible({ timeout: config.timeouts.expect });

    const taskCard = column.locator(`h3:has-text("${taskTitle}")`).first(); 
    await expect(taskCard).toBeVisible({ timeout: config.timeouts.expect }); 
    return taskCard;
  }

  async verifyTaskTags(taskTitle: string, expectedTags: string[]) {
    const taskCard = this.page.locator('div.bg-white', { 
      has: this.page.locator(`h3:has-text("${taskTitle}")`)
    }).first();
    await expect(taskCard).toBeVisible({ timeout: config.timeouts.expect });

    for (const tag of expectedTags) {
      const tagLocator = taskCard.locator(`span:has-text("${tag}")`); 
      await expect(tagLocator).toBeVisible({ timeout: config.timeouts.expect });
    }
  }
}

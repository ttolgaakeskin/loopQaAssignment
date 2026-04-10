import { Locator, Page } from '@playwright/test';
import { config } from '../config.ts';

export class LoginPage {
  readonly page: Page;
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly submitButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.usernameInput = page.locator('#username');
    this.passwordInput = page.locator('#password');
    this.submitButton = page.locator('button[type="submit"], button:has-text("Sign in"), button:has-text("Login")');
  }

  async goto() {
    await this.page.goto(config.baseUrl, { timeout: config.timeouts.navigation });
  }

  async login(email: string, password: string) {
    await this.usernameInput.fill(email, { timeout: config.timeouts.action });
    await this.passwordInput.fill(password, { timeout: config.timeouts.action });
    await this.submitButton.click();
    await this.page.waitForLoadState('networkidle', { timeout: config.timeouts.navigation });
  }
}

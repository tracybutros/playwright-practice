import { Page } from '@playwright/test';

export class HeaderPage {
  constructor(private page: Page) {}

  async getHeadingText(): Promise<string | null> {
    return this.page.locator('h2').textContent();
  }

  async logout() {
    await this.page.locator('a.button').click();
  }
}

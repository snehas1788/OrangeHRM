import { expect } from '@playwright/test';

export class HomePage {
    constructor(page) {
        this.page = page;
        this.welcomeMessage = page.locator('.oxd-userdropdown-name');
    }

    async getWelcomeMessage() {
        return await this.welcomeMessage.textContent();
    }

    async verifyWelcomeMessage() {
        await expect(this.welcomeMessage).toHaveText('John Doe');
    }
}
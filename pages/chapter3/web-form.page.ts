import { expect, Locator, Page } from '@playwright/test';

export class WebFormPage {
    readonly page: Page;

    // Locators
    readonly textInput: Locator;
    readonly passwordInput: Locator;
    readonly textArea: Locator;
    readonly submitButton: Locator;

    constructor(page: Page) {
        this.page = page;

        this.textInput = page.getByLabel('Text input');
        this.passwordInput = page.getByLabel('Password');
        this.textArea = page.getByLabel('Textarea');
        this.submitButton = page.getByRole('button', { name: 'Submit' });
    }

    async isLoaded() {
        await expect(this.textInput).toBeVisible();
    }

    async enterText(text: string) {
        await this.textInput.fill(text);
    }

    async enterPassword(password: string) {
        await this.passwordInput.fill(password);
    }

    async enterDescription(description: string) {
        await this.textArea.fill(description);
    }

    async submit() {
        await this.submitButton.click();
    }

    async waitTenSeconds() {
        await this.page.waitForTimeout(10_000);
    }

    async completeForm(
        text: string,
        password: string,
        description: string
    ) {
        await this.enterText(text);
        await this.enterPassword(password);
        await this.enterDescription(description);
        await this.submit();
    }
}
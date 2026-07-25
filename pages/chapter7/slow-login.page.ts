import { expect, Locator, Page } from '@playwright/test';

export class SlowLoginPage {
    readonly page: Page;

    constructor(page: Page) {
        this.page = page;
    }

}
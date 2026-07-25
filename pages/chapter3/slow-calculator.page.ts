import { expect, Locator, Page } from '@playwright/test';

export class SlowCalculatorPage {
    readonly page: Page;

    constructor(page: Page) {
        this.page = page;
    }

}
import { expect, Locator, Page } from '@playwright/test';

export class DrawInCanvasPage {
    readonly page: Page;

    constructor(page: Page) {
        this.page = page;
    }

}
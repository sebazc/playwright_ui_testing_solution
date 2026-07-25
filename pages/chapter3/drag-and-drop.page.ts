import { expect, Locator, Page } from '@playwright/test';

export class DragAndDropPage {
    readonly page: Page;

    constructor(page: Page) {
        this.page = page;
    }

}
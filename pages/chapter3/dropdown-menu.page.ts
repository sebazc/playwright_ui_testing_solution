import { expect, Locator, Page } from '@playwright/test';

export class DropdownMenuPage {
    readonly page: Page;

    constructor(page: Page) {
        this.page = page;
    }

}
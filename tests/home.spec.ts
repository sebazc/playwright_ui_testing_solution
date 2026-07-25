import { test } from '@playwright/test';
import { HomePage } from '../pages/home.page';

test.describe('Home Page', () => {

    test('Verify WebDriver Fundamentals section', async ({ page }) => {

        // Arrange
        const homePage = new HomePage(page);

        // Act
        await homePage.goTo();

        // Assert
        await homePage.verifyWebDriverFundamentalsSection();

        // Act
        const webFormPage = await homePage.goToWebForm();

        // Assert
        await webFormPage.isLoaded();
        await webFormPage.waitTenSeconds();
    });

});
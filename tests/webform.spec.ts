import { test } from '../fixtures/test.fixture';

test.describe('Web Form Test', () => {

    test('Verify WebDriver Fundamentals section', async ({ homePage }) => {
        await homePage.goToPage();
        await homePage.goToPage();
        await homePage.verifyWebDriverFundamentalsSection();
        const webFormPage = await homePage.goToWebForm();
        await webFormPage.isLoaded();
        await webFormPage.waitFiveSeconds();
    });

});
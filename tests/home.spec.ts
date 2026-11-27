import { test } from '../fixtures/test.fixture';

test.describe('Home Test', () => {

    test('Verify WebDriver Fundamentals section', async ({ homePage }) => {
        await homePage.goToPage();
        await homePage.verifyWebDriverFundamentalsSection();

        const webFormPage = await homePage.goToWebForm();
        await webFormPage.isLoaded();
        await webFormPage.waitFiveSeconds();
    });

});
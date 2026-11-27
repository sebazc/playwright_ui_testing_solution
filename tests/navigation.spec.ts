import { test } from '../fixtures/test.fixture';

test.describe('Navigation Test', () => {

    test('Verify Navigation section', async ({ homePage }) => {
        await homePage.goToPage();
        await homePage.verifyWebDriverFundamentalsSection();

        const webFormPage = await homePage.goToWebForm();
        await webFormPage.isLoaded();
        await webFormPage.waitFiveSeconds();
    });

});
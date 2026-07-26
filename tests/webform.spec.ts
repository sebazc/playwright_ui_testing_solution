import { test } from '../fixtures/test.fixture';

test.describe('Web Form Test', () => {

    test('Verify WebDriver Fundamentals section', async ({ homePage }) => {
        await homePage.goTo();
        await homePage.goTo();
        await homePage.verifyWebDriverFundamentalsSection();
        const webFormPage = await homePage.goToWebForm();
        await webFormPage.isLoaded();
        await webFormPage.waitFiveSeconds();
    });

});
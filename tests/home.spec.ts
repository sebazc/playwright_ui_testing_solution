import { test } from '../fixtures/test.fixture';

test('Verify WebDriver Fundamentals section', async ({ homePage }) => {

    await homePage.goTo();
    await homePage.verifyWebDriverFundamentalsSection();

    const webFormPage = await homePage.goToWebForm();
    await webFormPage.isLoaded();
    await webFormPage.waitTenSeconds();
});
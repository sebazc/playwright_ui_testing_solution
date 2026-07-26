import { test } from '../fixtures/test.fixture';

test.describe('Dropdown Menu Test', () => {

    test('Verify Dropdown Menu section', async ({ homePage }) => {
        await homePage.goTo();
        await homePage.verifyWebDriverFundamentalsSection();

        const webFormPage = await homePage.goToWebForm();
        await webFormPage.isLoaded();
        await webFormPage.waitFiveSeconds();
    });

});
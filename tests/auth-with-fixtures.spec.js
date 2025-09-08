import { test, expect } from './fixtures/authFixtures.js';
import { TEST_DATA } from './fixtures/testData.js';

test.describe('Authentication with Fixtures', () => {

    test('should display correct homepage title', async ({ homePage, page }) => {
        await homePage.navigate();
        await expect(page).toHaveTitle(TEST_DATA.titles.homepage);
    });

    test('should successfully login', async ({ homePage, loginPage, page }) => {
        const username = process.env.USERNAME;
        const password = process.env.PASSWORD;

        test.skip(!username || !password, 'Credentials not provided');

        await homePage.navigate();
        await homePage.openAccountMenu();
        await homePage.clickLoginLink();
        await expect(page).toHaveTitle(TEST_DATA.titles.loginPage);

        await loginPage.login(username, password);
        await expect(page).toHaveTitle(TEST_DATA.titles.homepage);

        const username_displayed = await homePage.getUserName();
        expect(username_displayed?.trim()).toBe(TEST_DATA.expectedUsername);
    });

    test('should access authenticated area', async ({ authenticatedPage }) => {
        await expect(authenticatedPage).toHaveTitle(TEST_DATA.titles.homepage);
    });
});
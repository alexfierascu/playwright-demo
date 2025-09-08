import { test, expect } from '@playwright/test';
import { HomePage } from './pages/HomePage.js';
import { LoginPage } from './pages/LoginPage.js';

const TITLES = {
    homepage: 'Bilete la concerte, spectacole, teatru, sport și standup - iaBilet.ro',
    loginPage: 'iaBilet - Intră în cont'
};

test.describe('Authentication Tests', () => {

    test('should display correct homepage title', async ({ page }) => {
        const homePage = new HomePage(page);

        await homePage.navigate();
        await expect(page).toHaveTitle(TITLES.homepage);
    });

    test('should successfully login with valid credentials', async ({ page }) => {
        const homePage = new HomePage(page);
        const loginPage = new LoginPage(page);

        const username = process.env.USERNAME;
        const password = process.env.PASSWORD;

        if (!username || !password) {
            test.skip('Username or password not provided in environment variables');
        }

        // Navigate to homepage and verify title
        await homePage.navigate();
        await expect(page).toHaveTitle(TITLES.homepage);

        // Navigate to login page
        await expect(homePage.accountMenuButton).toBeVisible();
        await homePage.openAccountMenu();

        await expect(homePage.loginLink).toBeVisible();
        await homePage.clickLoginLink();

        // Verify login page loaded
        await expect(page).toHaveTitle(TITLES.loginPage);

        // Perform login
        await expect(loginPage.usernameField).toBeVisible();
        await expect(loginPage.passwordField).toBeVisible();
        await loginPage.login(username, password);

        // Verify successful login
        await expect(page).toHaveTitle(TITLES.homepage);

        // Verify user is logged in
        const displayedUsername = await homePage.getUserName();
        expect(displayedUsername?.trim()).toBe('Andra');
    });
});
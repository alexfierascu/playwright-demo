import {test as base} from '@playwright/test';
import {HomePage} from "../pages/HomePage"
import {LoginPage} from '../pages/LoginPage';

export const test = base.extend({
    homePage: async ({page}, use) => {
        const homePage = new HomePage(page);
        await use(homePage);
    },

    loginPage: async ({page}, use) => {
        const loginPage = new LoginPage(page);
        await use(loginPage);
    },

    authenticatedPage: async ({page, homePage, loginPage}, use) => {
        const username = process.env.USERNAME;
        const password = process.env.PASSWORD;

        if (username && password) {
            await homePage.navigate();
            await homePage.openAccountMenu();
            await homePage.clickLoginLink();
            await loginPage.login(username, password);
        }

        await use(page);
    }
});

export {expect} from '@playwright/test';
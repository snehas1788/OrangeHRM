import {test} from "@playwright/test";
import {expect} from "@playwright/test";

import {LoginPage} from "../pages/LoginPage";
import {HomePage} from "../pages/HomePage"; 

test.describe('Login Tests', () => {
    let loginPage;
    let homePage;      
    test.beforeEach(async ({page}) => {
        loginPage = new LoginPage(page);
        homePage = new HomePage(page);
        await loginPage.navigate();
    });
    test('should login with valid credentials', async ({page}) => {
        await page.waitForLoadState('networkidle');
        await loginPage.login('Admin', 'admin123');
        await expect(page).toHaveURL('/web/index.php/dashboard/index');
        await homePage.getWelcomeMessage();
    }); 

    test('should not login with invalid credentials', async ({page}) => {   
     await page.waitForLoadState('networkidle');
        await loginPage.login('invalidUser', 'invalidPass');
        const errorMessage = await loginPage.getErrorMessage();
        await expect(errorMessage).toContain('Invalid credentials');
    });      
});
import { test, expect } from '../../fixtures/appFixtures';
import { LoginPage } from '../../pages/loginPage';

test.describe('Login Page Tests',() => {
    test('Verify whether Swag labs login is display in login page', async ({loginPage}) => {
        await loginPage.navigateTo();
        const Logo = await loginPage.isSwaglabsLogoVisible();
        await expect(Logo).toBeTruthy();
    }) 

    test('should be login with valid credentils', {tag: '@smoke'}, async ({loginPage, productPage}) => {
        await loginPage.navigateTo();
        await loginPage.login('STANDARD_USER');
        await expect(productPage.getProductTitle()).resolves.toBe(true);
        await productPage.logout();
    })

    test('should show error message with invalid user', {tag: '@sanity'}, async ({loginPage}) => {
        await loginPage.navigateTo();
        await loginPage.login('INVALID_USER');
        const errorMessage = await loginPage.getErrorMessage();
        await expect(errorMessage).toBe('Epic sadface: Username and password do not match any user in this service');
    });

    test('Verify the error message with locked out user', {tag: '@regression'}, async ({loginPage}) => {
        await loginPage.navigateTo();
        await loginPage.login('LOCKED_OUT_USER');
        const errorMessage = await loginPage.getErrorMessage();
        await expect(errorMessage).toBe('Epic sadface: Sorry, this user has been locked out.');
    });

    test('Should be login with problem user', {tag:'@sanity'}, async ({loginPage, productPage}) => {
        await loginPage.navigateTo();
        await loginPage.login('PROBLEM_USER');
        await expect(productPage.getProductTitle()).resolves.toBe(true);
        await productPage.logout();
    })

})
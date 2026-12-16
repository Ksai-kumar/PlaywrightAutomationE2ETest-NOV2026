import { test, expect } from '../../fixtures/appFixtures';
import { readTestData } from "../../utils/dataReader";

//define the type for the checkout data
type CheckoutData = {
    firstName: string,
    lastName : string,
    postalCode : string
};

//rad the checkout ata from the JSON file
const checkoutdata: CheckoutData= readTestData<CheckoutData>('./testdata/checkoutData.json');

test.describe('Checkout page test',() => {
    test.beforeEach(async ({ page, loginPage, productPage, cartPage, checkoutPage}) => {
        await loginPage.navigateTo();
        await loginPage.login('STANDARD_USER');
        await expect(productPage.getProductTitle()).resolves.toBe(true);
        await productPage.addProductToCartByIndex(1);
        await productPage.addProductToCartName('Sauce Labs Backpack');
        await productPage.navigateToShoppingCart();
        await expect(cartPage.isCartPageisLoaded()).resolves.toBe(true);
        await cartPage.clickCheckoutButton();
        await expect(checkoutPage.isCheckoutPageIsVisible()).resolves.toBe(true);
    })

    test('Verify order completion flow', async ({checkoutPage}) => {
        console.log(checkoutdata.firstName,checkoutdata.lastName,checkoutdata.postalCode)
        await checkoutPage.fillCheckoutInformation(checkoutdata.firstName,
            checkoutdata.lastName,checkoutdata.postalCode);
        await checkoutPage.clickContinueButton();
        await expect(checkoutPage.isCheckoutOverviewPageIsVisible()).resolves.toBe(true);
        await checkoutPage.clickFinishButton();
        await expect(checkoutPage.isCheckoutCompletePageLoaded()).toBeTruthy();
        await expect(checkoutPage.isSuccessfullMessage()).resolves.toBe(true);
        await checkoutPage.clickBackHomeButton();
        await expect(checkoutPage.isCheckoutPageIsVisible()).resolves.toBe(false);
    })

    test('Verify the cancel button in checkout page', async ({cartPage, checkoutPage}) => {
        await checkoutPage.clickCancelButton();
        await expect(cartPage.isCartPageisLoaded()).resolves.toBe(true);
    })

    test('Verify cancel button in overview navigate to product page', async ({checkoutPage}) => {
        await checkoutPage.fillCheckoutInformation(checkoutdata.firstName,
            checkoutdata.lastName,checkoutdata.postalCode);
        await checkoutPage.clickContinueButton();
        await checkoutPage.clickCancelButton();
    })

    test.afterEach(async({ productPage, loginPage}) => {
        await productPage.logout();
        await expect(loginPage.isSwaglabsLogoVisible()).resolves.toBe(true);

    })

})
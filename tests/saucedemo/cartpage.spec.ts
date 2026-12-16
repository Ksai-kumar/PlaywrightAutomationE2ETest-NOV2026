import { test, expect } from "../../fixtures/appFixtures";
import { FileWriter } from "../../utils/fileWriter";


test.describe('Cart page test', () => {
        test.beforeEach(async ({ page,loginPage, productPage, cartPage}) => {
        await loginPage.navigateTo();
        await loginPage.login('STANDARD_USER');
        await expect(productPage.getProductTitle()).resolves.toBe(true);
        await productPage.addProductToCartByIndex(1);
        await productPage.addProductToCartName('Sauce Labs Backpack');
        //get number of  productin the cart
        const numberOfProductsInCart= await productPage.getNumberOfProductInCart()
        await expect(numberOfProductsInCart).toBe(2)
        //write product count to the file
        FileWriter.writeToFile('./testdata/cartProductCount.txt', numberOfProductsInCart.toString());
        await productPage.navigateToShoppingCart();
        await expect(cartPage.isCartPageisLoaded()).resolves.toBe(true)

    });

    test('verify the product in the cart', async ({ cartPage}) => {
        const productsName= await cartPage.getProductsInCart();
        console.log(productsName);
        expect(productsName).toContain('Sauce Labs Backpack');
        expect(productsName).toContain('Sauce Labs Bike Light');
    })

    test('Verify product price in the cart', async ({ cartPage }) => {
        const productPrice = await cartPage.getProductPriceInCartByName('Sauce Labs Backpack');
        expect(productPrice).toBe('29.99');
    });

    test('Verify the product quantity in cart', async ({ cartPage}) => {
        const productQuantity= await cartPage.getProductQuantityInCartByName('Sauce Labs Backpack');
        expect(productQuantity).toBe(1)
    })

    test('Remove product from the cart', async ({ cartPage }) => {
        await cartPage.removeProductFromCartByName('Sauce Labs Backpack');
        const isProductInCart = await cartPage.isProductInCart('Sauce Labs Backpack');
        expect(isProductInCart).toBe(false);
    });

    test('click checkout button navigates to checkout page', async ({ cartPage, checkoutPage }) => {
        await cartPage.clickCheckoutButton();
        await expect(checkoutPage.isCheckoutPageIsVisible()).resolves.toBe(true);
    });

    test('click continue shopping button navigates back to product page', async ({ cartPage, productPage }) => {
        await cartPage.clickContinueShopping();
        await expect(productPage.getProductTitle()).resolves.toBe(true);
    }); 

    // Postcondition: Logout after every test
    test.afterEach(async ({ loginPage, productPage }) => {
        await productPage.logout();
        await expect(loginPage.isSwaglabsLogoVisible()).resolves.toBe(true);
    });

})
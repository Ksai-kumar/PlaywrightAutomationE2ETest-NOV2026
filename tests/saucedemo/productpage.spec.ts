import { test, expect } from '../../fixtures/appFixtures'
import { ProductPage } from '../../pages/productPage';


test.describe('Product page test', () => {
    test.beforeEach('Login to the application',async ({ loginPage, productPage}) => {
        // await loginPage.navigateTo();
        // await expect(loginPage.isSwaglabsLogoVisible()).toBeTruthy();
        // await loginPage.login('STANDARD_USER');
        // await expect(productPage.getProductTitle()).resolves.toBe(true);
        await loginPage.navigateTo();
        await expect(loginPage.isSwaglabsLogoVisible()).resolves.toBe(true);
        await loginPage.login('STANDARD_USER');
        await expect(productPage.getProductTitle()).resolves.toBe(true);
    });

    test('Should display product page and verify product list', async ({ productPage}) =>{
        await expect(productPage.getProductItems()).toHaveCount(6);
        const count = await productPage.getProductItems().count();
        expect(count).toBeGreaterThan(0);
        console.log('Total products:', count);
    })

    test('Should add all products in add to cart and verify the count', async ({ productPage}) => {
        await productPage.addAllProductsToCart();
        const cartCount= productPage.getNumberOfProductInCart();
        await expect(cartCount).toBeTruthy();
    })

    test('Should add products and verify the count', async ({productPage}) => {
        await productPage.addProductToCartByIndex(1);
        await productPage.addProductToCartByIndex(3);
        const count= await productPage.getNumberOfProductInCart();
        await expect(count).toBe(2);
    })

    test('Should add products by cart name and verify the count', async ({productPage}) => {
        await productPage.addProductToCartName('Sauce Labs Backpack');
        const count= await productPage.getNumberOfProductInCart();
        await expect(count).toBe(1);
    })
    test('Should add and remove the product', async ({productPage}) =>{
        await productPage.addProductToCartName('Sauce Labs Backpack');
        await productPage.removeProductFromCartByName('Sauce Labs Backpack');
        const count= await productPage.getNumberOfProductInCart();
        await expect(count).toBe(0);
    })
    test('Sort products by Name A to Z', async ({ productPage }) => {
        
        await productPage.sortProductsBy('Name (A to Z)');
        const names = await productPage.getProductNames();
        expect(names).toEqual([...names].sort());
        console.log('Name (A to Z)', names)
    });

    test('Sort products by Name Z to A', async ({ productPage }) => {
        await productPage.sortProductsBy('Name (Z to A)');
        const names = await productPage.getProductNames();
        expect(names).toEqual([...names].sort().reverse());
        console.log('Name (Z to A)', names)
    });

    test('Sort products by Price low to high', async ({ productPage }) => {
        await productPage.sortProductsBy('Price (low to high)');
        const prices = await productPage.getProductPrices();
        expect(prices).toEqual([...prices].sort((a, b) => a - b));
    });

    test('Sort products by Price high to low', async ({ productPage }) => {
        await productPage.sortProductsBy('Price (high to low)');
        const prices = await productPage.getProductPrices();
        expect(prices).toEqual([...prices].sort((a, b) => b - a));
        console.log('Price (high to low)', prices)
    });

    test('Should add product and navigate the cart page', async({productPage,cartPage}) => {
        await productPage.addProductToCartByIndex(2)
        await productPage.navigateToShoppingCart();
        const title = await cartPage.isCartPageisLoaded();
        console.log(title);
        expect(title).toBe(true);
    })

    test.afterEach('Logout product page', async({productPage})=> {
        await productPage.logout();
    })

})
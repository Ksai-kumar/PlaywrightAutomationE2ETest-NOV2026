import {test as base} from "@playwright/test"
import { LoginPage } from "../pages/loginPage";
import { CartPage } from '../pages/cartPage';
import { ProductPage } from '../pages/productPage'
import { CheckoutPage } from "../pages/checkoutPage";

type pageFixtures = {
    //ref.variable for thar class
    loginPage: LoginPage;
    cartPage: CartPage;
    checkoutPage: CheckoutPage;
    productPage: ProductPage
};

export const test= base.extend<pageFixtures> ({
    loginPage: async ({page}, use) => {
        await use(new LoginPage(page)); // we are creating object for that base class
    },
    cartPage: async ({page}, use) => {
        await use(new CartPage(page));
    },
    checkoutPage: async ({page}, use) => {
        await use(new CheckoutPage(page));
    },
    productPage: async ({page}, use) => {
        await use(new ProductPage(page));
    },

});

export { expect } from '@playwright/test';

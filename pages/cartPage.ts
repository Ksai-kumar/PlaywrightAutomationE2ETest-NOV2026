import { expect, Locator, Page } from "@playwright/test"
import { BasePage } from "./basePage"

export class CartPage extends BasePage {
    private cartTitle: Locator;
    private cartItems: Locator;
    private continueshoppingButton: Locator;
    private checkoutButton:Locator;
    private quantityItem: Locator;
    private priceItem: Locator;
    private removeButtonItem: Locator;

    constructor(page : Page) {
        super(page);
        this.cartTitle= page.locator('.title');
        this.cartItems=page.locator('.cart_item');
        this.continueshoppingButton= page.locator('#continue-shopping')
        this.checkoutButton= page.getByRole('button', { name: 'Checkout' })
        this.quantityItem= page.locator('.cart_quantity')
        this.priceItem= page.locator('.inventory_item_price');
        this.removeButtonItem= page.getByText('Remove');

    }
    //check cart page is loaded by checking the title
    async isCartPageisLoaded() {
        // const txt =await this.cartTitle.textContent();
        // return await expect(txt).toEqual('Your Cart');
        return await this.cartTitle.isVisible();

    }

    //check product in the cart by name
    async isProductInCart(productName:string) {
         const productLocator = this.cartItems.filter({ has: this.page.getByText(productName) });
         await productLocator.count() >0;
    }

    //remove the product from the crt by name
    async removeProductFromCartByName(productName: string) {
        const removeCart= this.removeButtonItem.click();
    }

    //get number of products in the cart
    async numberOfProductsInCart() {
        return this.cartItems.count();
    }

     //get the price of a product in the cart by name
    async getProductPriceInCartByName(): Promise<string> {
        const priceTxt = await this.priceItem.textContent();
        return parseFloat(priceTxt?.replace('$', '') || '0').toFixed(2);    
    }

    //click on continue shoppping button
    async clickContinueShopping() {
        await this.continueshoppingButton.click();
    }

    //click the checkout button
    async clickCheckoutButton(): Promise<void> {
        await this.checkoutButton.click();
    }

    //get product quantity in cart
    async getProductQuantityInCartByName() {
        const quantityTxt = await this.quantityItem.textContent();
        return quantityTxt ?parseInt(quantityTxt.trim()) : 0;

    }
    
}
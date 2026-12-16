import { expect, Locator, Page } from "@playwright/test"
import { BasePage } from "./basePage"

export class CartPage extends BasePage {
    private cartTitle: Locator;
    private cartItems: Locator;
    private cartItemName: Locator;
    private continueshoppingButton: Locator;
    private checkoutButton:Locator;
    private quantityItem: Locator;
    private priceItem: Locator;
    private removeButtonItem: Locator;

    constructor(page : Page) {
        super(page);
        this.cartTitle= page.locator('.title');
        this.cartItems=page.locator('.cart_item');
        this.cartItemName = page.locator('.inventory_item_name');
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
    // async isProductInCart(productName:string) {
    //      const productLocator = this.cartItems.filter({ has: this.page.getByText(productName) });
    //      await productLocator.count() >0;
    // }

    async isProductInCart(productName: string): Promise<boolean> {
    const product = this.page.getByText(productName, { exact: true });
    return (await product.count()) > 0;
}
    //remove the product from the crt by name
    async removeProductFromCartByName(productName: string): Promise<void> {
        //this.removeButtonItem.click();
        const productLocator = this.cartItems.filter({ has: this.page.getByText(productName) });
        const removeButton = productLocator.getByRole('button', { name: 'Remove' });
        await removeButton.click();
    }

    //get number of products in the cart
    async numberOfProductsInCart() {
        return this.cartItems.count();
    }

     //get the price of a product in the cart by name
    async getProductPriceInCartByName(productName: string): Promise<string> {
        // const priceTxt = await this.priceItem.textContent();
        // return parseFloat(priceTxt?.replace('$', '') || '0').toFixed(2); 
        const productLocator = this.cartItems.filter({ has: this.page.getByText(productName) });
        const priceLocator = productLocator.locator('.inventory_item_price');
        const priceTxt = await priceLocator.textContent();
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
    async getProductQuantityInCartByName(productName: string) {
        // const quantityTxt = await this.quantityItem.textContent();
        // return quantityTxt ?parseInt(quantityTxt.trim()) : 0;
         const productLocator = this.cartItems.filter({ has: this.page.getByText(productName) });
        const quantityLocator = productLocator.locator('.cart_quantity');
        const quantityTxt = await quantityLocator.textContent();
        return quantityTxt ? parseInt(quantityTxt.trim()) : 0;
    }

     async getProductsInCart(): Promise<string[]> {
        const productNames = await this.cartItemName.allTextContents();
        return productNames.map(name => name.trim());
    }
    
}
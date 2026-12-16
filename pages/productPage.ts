import {Locator, Page,expect} from "@playwright/test";
import {BasePage} from "./basePage";


export class ProductPage extends BasePage {
   private productTitle: Locator;
   private productName: Locator;
    private productPrice: Locator;
    private addToCartButton: Locator;
    private removeFromCartButton: Locator;
    private shoppingCartLink: Locator;
    private hamburgerMenu: Locator;
    private logoutButton: Locator;
    private productItem: Locator; 
    private productImage: Locator;
    private productSortDropdown: Locator;  

    constructor(page: Page) {
        super(page);
        this.productTitle = page.locator('.title');
        this.productName = page.locator('.inventory_item_name');
        this.productPrice = page.locator('.inventory_item_price');
        this.addToCartButton = page.getByText('Add to cart');
        this.removeFromCartButton = page.locator('button:has-text("Remove")');
        this.shoppingCartLink = page.locator('.shopping_cart_link');
        this.hamburgerMenu = page.locator('#react-burger-menu-btn');
        this.logoutButton = page.locator('#logout_sidebar_link');
        this.productItem = page.locator('.inventory_item');
        this.productImage = page.locator('.inventory_item_img');
        this.productSortDropdown = page.locator('.product_sort_container');    
    }

    getProductItems(): Locator {
        return this.productItem;
    }

    // check product page is loaded by checking the title is visible
    async getProductTitle(): Promise<boolean> {
        const txt = await this.productTitle.textContent();
        return txt?.trim() === 'Products';
    }

    async getProductNames(): Promise<string[]> {
    return await this.productName.allTextContents();
}

    // adda product to the cart by index
    async addProductToCartByIndex(index : number): Promise<void> {
        const addToCartButtons = await this.addToCartButton.elementHandles();
        if (index < addToCartButtons.length) {
            await addToCartButtons[index].click();
            
        }else{
            throw new Error(`Invalid product index: ${index}`);
        }
    }

    //add a product to the cart by name
    async addProductToCartName(productName: string)  {
        //const productLocator =this.productList.locator(`.inventory_item_name:has-text("${productName}")`);
        const productLocator = this.productItem.filter({ has: this.page.getByText(productName) });
        const addToCartButton = productLocator.getByRole('button', { name: 'Add to cart' });
        await addToCartButton.click();
    }

    //remove a productfrom the cart by name
    async removeProductFromCartByName(productName: string) {
        const productLocator = this.productItem.filter({ has: this.page.getByText(productName) });
        const removeCartButton = productLocator.getByRole('button', { name: 'Remove' });
        await removeCartButton.click();
    }
    
    //add all products to the cart
    async addAllProductsToCart(){
        const addToCartButtons = await this.addToCartButton.elementHandles();
        for(const button of addToCartButtons) {
            await button.click();  
        }
    }

    //navigate to shopping cart
    async navigateToShoppingCart() {
        await this.shoppingCartLink.click();
    }

    //get the number of products in the cart
    async getNumberOfProductInCart() {
        const cartCount= await this.shoppingCartLink.textContent();
        return cartCount? parseInt(cartCount.trim()) : 0; //parseint means string convert to integer
    }

    // Logout from the application
    async logout(): Promise<void> {

        // Check whether the page is still available
        if (this.page.isClosed()) {
            console.log('Page already closed. Skipping logout.');
            return;
        }

        // Check whether hamburger menu is available
        if (await this.hamburgerMenu.isVisible().catch(() => false)) {
            await this.hamburgerMenu.click();

            // Verify logout link
            await expect(this.logoutButton).toBeVisible();
            await this.logoutButton.click();
            console.log('Successfully logged out.');

        } else {
            console.log('Hamburger menu not available. Skipping logout.');
        }

    }

    // sort products by option
    async sortProductsBy(option : string) :Promise<void>{
        await this.productSortDropdown.selectOption({ label: option});
    }

    //get product price
     async getProductPrices(): Promise<number[]> {
        const priceElements = await this.productPrice.elementHandles();
        const prices: number[] = [];
        for (const element of priceElements) {
            const text = await element.textContent();
            const price = parseFloat(text?.replace('$', '').trim() || '0');
            prices.push(price);
          
        }
        return prices;
    }   
}
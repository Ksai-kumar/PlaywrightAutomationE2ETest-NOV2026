import { Locator, Page } from "@playwright/test";
import { BasePage } from "./basePage";
import { getCredentials } from '../utils/auth';

export class LoginPage extends BasePage{
    private usernameInput:Locator;
    private passwordInput:Locator;
    private loginButton:Locator;
    private errorMessage:Locator;
    private swaglabsLogo:Locator;

    constructor(page:Page) {
        super(page);
         this.usernameInput = page.locator('#user-name');
        //this.usernameInput = page.getByPlaceholder('Username');
        this.passwordInput = page.locator('#password');
        //this.passwordInput = page.getByPlaceholder('Password');
        this.loginButton = page.locator('#login-button');
       // this.loginButton = page.getByRole('button', { name: 'Login' });
        this.errorMessage = this.page.getByRole('alert');
        this.swaglabsLogo = page.locator('div.login_logo');
    }

    async logn(userType: string): Promise<void>{
        const Credentials = getCredentials(userType);
        await this.usernameInput.fill(Credentials.username);
        await this.passwordInput.fill(Credentials.password);
        await this.loginButton.click();

    }
    
    async getErrorMessage() : Promise<string> {
        return await this.errorMessage.textContent() || '';

    }
    // Await expressions onl allowed in async function
            //method name           return type
    async isSwaglabsLogoVisible(): Promise<boolean> {
        return await this.swaglabsLogo.isVisible();
    }

}
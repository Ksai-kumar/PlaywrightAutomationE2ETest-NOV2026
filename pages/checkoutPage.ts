import { expect, Locator, Page } from "@playwright/test";
import { BasePage } from "./basePage";

export class CheckoutPage extends BasePage{

    private checkoutTitle: Locator;
    private firstName : Locator;
    private lastName: Locator;
    private postalCode: Locator;
    private cancelButton: Locator;
    private continueButton: Locator;
    private finishButton: Locator;
    private confirmatonMessage:Locator;
    private backHomeButton: Locator;
    private generatePDFOrderButton: Locator;

    constructor(page:Page)  {
        super(page);
        this.checkoutTitle= page.locator('.title');
        this.firstName= page.locator('#first-name');
        this.lastName= page.getByPlaceholder('Last Name');
        this.postalCode= page.locator('#postal-code');
        this.continueButton=  page.locator('#continue');
        this.cancelButton= page.getByRole('button', { name: 'Cancel' });
        this.finishButton= page.getByText('Finish');
        this.confirmatonMessage= page.locator('.complete-header');
        this.backHomeButton= page.locator('//button[@name="back-to-products"]');
        this.generatePDFOrderButton= page.getByText('Generate PDF order');
    }

    //checkig checkout page is loaded or not
    async isCheckoutPageIsVisible(): Promise<boolean> {
        const txt = await this.checkoutTitle.textContent();
        return txt?.trim() === 'Checkout: Your Information';
    }

    async fillCheckoutInformation(firstName: string, lastName: string,postalCode:string): Promise<void>{
        await this.firstName.fill(firstName)
        await this.lastName.fill(lastName);
        await this.postalCode.fill(postalCode);
    }

    //click the continue button 
    async clickContinueButton(): Promise<void> {
        await this.continueButton.click();
    }

    //click the cancel button
    async clickCancelButton(): Promise<void> {
        await this.cancelButton.click();
    }

    // click the finish button
    async clickFinishButton(): Promise<void> {
        await this.finishButton.click();
    }

    //is checkout Overview page loaded by checking the title
    async isCheckoutOverviewPageIsVisible(): Promise<boolean> {
        const txt= await this.checkoutTitle.textContent();
        return txt?.trim() === "Checkout: Overview";
    }

    //is checkout complete page loaded by checking the title
    async isCheckoutCompletePageLoaded(): Promise<boolean> {
        const txt = await this.checkoutTitle.textContent();
        return txt?.trim() === 'Checkout: Complete!';
    }

    //is success page loaded by checking the success message
    async isSuccessfullMessage(): Promise<boolean> {
        return await this.confirmatonMessage.isVisible();
    }

    //able to click back home button
    async clickBackHomeButton(): Promise<void>  {
        await this.backHomeButton.click();
    }

    //able to click generate PDF order button
    async clickGeneratePDFOrderButton() : Promise<void> {
        await this.generatePDFOrderButton.click();
    }
}
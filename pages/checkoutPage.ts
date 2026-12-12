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
        this.postalCode= page.locator('[data-test="lastName"]');
        this.continueButton=  page.locator('#continue');
        this.cancelButton= page.getByRole('button', { name: 'Cancel' });
        this.finishButton= page.getByText('Finish');
        this.confirmatonMessage= page.locator('.complete-header');
        this.backHomeButton= page.locator('//button[@name="back-to-products"]');
        this.generatePDFOrderButton= page.getByText('Generate PDF order');
    }

    //checkig checkout page is loaded or not
    async isCheckoutPageIsVisible() {
        const txt= await this.checkoutTitle.textContent();
        await expect(txt).toEqual("Checkout: Your Information");
    }

    async fillCheckoutInformation(firstName: string, lastName: string,postalCode:string) {
        await this.firstName.fill(firstName)
        await this.lastName.fill(lastName);
        await this.postalCode.fill(postalCode);
    }

    //click the continue button 
    async clickContinueButton() {
        await this.continueButton.click();
    }

    //click the cancel button
    async clickCancelButton() {
        await this.cancelButton.click();
    }

    // click the finish button
    async clickFinishButton() {
        await this.finishButton.click();
    }

    //is checkout Overview page loaded by checking the title
    async isCheckoutOverviewPageIsVisible() {
        const txt= await this.checkoutTitle.textContent();
        return txt?.trim() === "Checkout: Overview";
    }

    //is checkout complete page loaded by checking the title
    async isCheckoutCompletePageLoaded(): Promise<boolean> {
        const txt = await this.checkoutTitle.textContent();
        return txt?.trim() === 'Checkout: Complete!';
    }

    //able to click back home button
    async clickBackHomeButton()  {
        await this.backHomeButton.click();
    }

    //able to click generate PDF order button
    async clickGeneratePDFOrderButton()  {
        await this.generatePDFOrderButton.click();
    }
}
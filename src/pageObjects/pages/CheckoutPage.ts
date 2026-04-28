import { ROUTES, step } from "@index";
import { BasePage } from "@pageObjects/base/BasePage";
import { CheckoutLocator } from "@pageObjects/locators/CheckoutLocator";
import { expect, type Page } from "@playwright/test";

export class CheckoutPage extends BasePage{

    readonly Locator: CheckoutLocator;


      constructor(page: Page) {
        super(page);
        this.Locator = new CheckoutLocator(page);
     }

@step((...args) => `Fill first Name  > ${args}`)
async fillFirstName(firstName: string): Promise<void> {
    await this.fillAndVerify(this.Locator.checkoutInForm.firstName, firstName);
}

@step((...args) => `Fill Last Name  > ${args}`)
async fillLastName(lastName: string): Promise<void> {
    await this.fillAndVerify(this.Locator.checkoutInForm.lastName, lastName);
}

@step((...args) => `Fill Postal Code  > ${args}`)
async fillPostalCode(postalCode: string): Promise<void> {
    await this.fillAndVerify(this.Locator.checkoutInForm.postalCode, postalCode);
}

@step((...args) => `Click Continue button  > ${args}`)
async clickContinue(): Promise<void> {
    await this.clickAndWait(this.Locator.checkoutInForm.continueButton);
}


@step((...args) => `Fill all checkout information and click Continue button  > ${args}`)
async fillCheckoutInfo(firstName: string, lastName: string, postalCode: string): Promise<void> {
    await this.fillFirstName(firstName);
    await this.fillLastName(lastName);
    await this.fillPostalCode(postalCode);
    await this.clickContinue();
}

@step("Verify checkout form is displayed")
async verifyCheckoutFormDisplayed(): Promise<void> {
    await expect(this.Locator.checkoutInForm.firstName).toBeVisible();
    await expect(this.Locator.checkoutInForm.lastName).toBeVisible();
    await expect(this.Locator.checkoutInForm.postalCode).toBeVisible();
}

@step("Verify checkout overview is displayed")
async verifyCheckoutOverviewDisplayed(): Promise<void> {
    await expect(this.Locator.title).toBeVisible();
    await expect(this.Locator.title).toHaveText(/Overview/i);
    await expect(this.Locator.finishButton).toBeVisible();
    await expect(this.Locator.cancelButton).toBeVisible();
    await expect(this.Locator.checkoutInForm.firstName).not.toBeVisible();
    await expect(this.Locator.checkoutInForm.lastName).not.toBeVisible();
    await expect(this.Locator.checkoutInForm.postalCode).not.toBeVisible();
}

@step("verify checkout step two page")
async verifyCheckoutStepTwoPage(): Promise<void> {
    await this.verifyURL(ROUTES.CHECKOUT_STEP_TWO);
}


}
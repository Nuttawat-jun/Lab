import { ROUTES, step } from "@index";
import { BasePage } from "@pageObjects/base/BasePage";
import { CheckoutOverviewLocator } from "@pageObjects/locators/CheckoutOverviewLocator";
import { expect, type Page } from "@playwright/test";

export class CheckoutOverviewPage extends BasePage {
    readonly locator: CheckoutOverviewLocator;

    constructor(page: Page) {
        super(page);
        this.locator = new CheckoutOverviewLocator(page);
    }

    @step("Verify checkout overview page is displayed")
    async verifyOverviewDisplayed(): Promise<void> {
        await expect(this.locator.title).toBeVisible();
        await expect(this.locator.title).toHaveText(/Overview/i);
        await expect(this.locator.finishButton).toBeVisible();
        await expect(this.locator.cancelButton).toBeVisible();
    }

    @step("Verify URL is checkout step two")
    async verifyURL(): Promise<void> {
        await super.verifyURL(ROUTES.CHECKOUT_STEP_TWO);
    }

    @step("Click Finish button")
    async clickFinish(): Promise<void> {
        await this.clickAndWait(this.locator.finishButton, true);
    }

    @step("Click Cancel button")
    async clickCancel(): Promise<void> {
        await this.clickAndWait(this.locator.cancelButton, true);
    }

    @step("Verify payment information is displayed")
    async verifyPaymentInfo(): Promise<void> {
        await expect(this.locator.checkoutSummary.paymentInfo).toBeVisible();
    }

    @step("Verify shipping information is displayed")
    async verifyShippingInfo(): Promise<void> {
        await expect(this.locator.checkoutSummary.shippingInfo).toBeVisible();
    }

    @step("Verify item total is displayed")
    async verifyItemTotal(): Promise<void> {
        await expect(this.locator.checkoutSummary.itemTotal).toBeVisible();
    }

    @step("Verify tax is displayed")
    async verifyTax(): Promise<void> {
        await expect(this.locator.checkoutSummary.tax).toBeVisible();
    }

    @step("Verify total is displayed")
    async verifyTotal(): Promise<void> {
        await expect(this.locator.checkoutSummary.total).toBeVisible();
    }

    @step("Verify item count")
    async verifyItemCount(count: number): Promise<void> {
        await expect(this.locator.inventoryItem.name).toHaveCount(count);
    }

    @step((...args) => `Verify item total equals > ${args[0]}`)
    async verifyItemTotalValue(expected: string): Promise<void> {
        await expect(this.locator.checkoutSummary.itemTotal).toHaveText(expected);
    }

    @step((...args) => `Verify tax equals > ${args[0]}`)
    async verifyTaxValue(expected: string): Promise<void> {
        await expect(this.locator.checkoutSummary.tax).toHaveText(expected);
    }

    @step((...args) => `Verify total equals > ${args[0]}`)
    async verifyTotalValue(expected: string): Promise<void> {
        await expect(this.locator.checkoutSummary.total).toHaveText(expected);
    }
}

import type { Locator, Page } from "@playwright/test";


export class CheckoutLocator {
    constructor(private readonly page: Page) {}

    get checkoutInForm() {
        return {
            firstName: this.page.locator('[data-test="firstName"]'),
            lastName: this.page.locator('[data-test="lastName"]'),
            postalCode: this.page.locator('[data-test="postalCode"]'),
            continueButton: this.page.locator('[data-test="continue"]')
        }
    }

    get cancelButton(): Locator {
        return this.page.getByTestId('cancel')
    }

    get continueButton(): Locator {
        return this.page.getByTestId('continue')
    }

    get finishButton(): Locator {
        return this.page.getByTestId('finish')
    }

    get title(): Locator {
        return this.page.getByTestId('title')
    }
}
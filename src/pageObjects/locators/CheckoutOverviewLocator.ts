import type { Locator, Page } from "@playwright/test";

export class CheckoutOverviewLocator {
    constructor(private readonly page: Page) {}

    get title(): Locator {
        return this.page.getByTestId("title");
    }

    get cancelButton(): Locator {
        return this.page.getByRole("button", { name: "Cancel" });
    }

    get finishButton(): Locator {
        return this.page.getByRole("button", { name: "Finish" });
    }

    get checkoutSummary() {
        return {
            paymentInfo: this.page.locator("text=Payment Information:"),
            shippingInfo: this.page.locator("text=Shipping Information:"),
            itemTotal: this.page.getByTestId("subtotal-label"),
            tax: this.page.getByTestId("tax-label"),
            total: this.page.getByTestId("total-label"),
        };
    }

    get inventoryItem() {
        return {
            name: this.page.locator('[data-test="inventory-item-name"]'),
            description: this.page.getByTestId("inventory-item-desc"),
            price: this.page.getByTestId("inventory-item-price"),
        };
    }
}

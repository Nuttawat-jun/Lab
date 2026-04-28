import { test } from "@index";
import { env } from "@index";
import { resource } from "@index";
import { ROUTES } from "@constants/routes";

const dataTest = resource.readJson("resources/dataTest/checkout/checkoutOverview.json") as any;
const expected = resource.readJson("resources/expectedResult/checkout/checkoutOverview.json") as any;
const checkoutInfo = resource.readJson("resources/dataTest/checkout/checkoutInfo.json") as any;

test.describe("Checkout Overview (Step Two)", () => {

    test.beforeEach(async ({ loginPage, inventoryPage, cartPage, checkoutPage }) => {
        await loginPage.goto(env.BASE_URL);
        await loginPage.login(env.USERNAME, env.PASSWORD);
        await inventoryPage.addFirstItemToCart();
        await cartPage.goto();
        await cartPage.clickCheckout();
        await checkoutPage.fillCheckoutInfo(
            checkoutInfo.checkoutInfo.firstName,
            checkoutInfo.checkoutInfo.lastName,
            checkoutInfo.checkoutInfo.postalCode
        );
    });
    

    test("Verify checkout overview page displays correctly", { tag: ["@regression", "@high"] }, async ({ checkoutOverviewPage }) => {
        await checkoutOverviewPage.verifyOverviewDisplayed();
        await checkoutOverviewPage.verifyURL();
    });

    test("Verify all summary info sections are displayed", { tag: ["@regression", "@high"] }, async ({ checkoutOverviewPage }) => {
        await checkoutOverviewPage.verifyPaymentInfo();
        await checkoutOverviewPage.verifyShippingInfo();
        await checkoutOverviewPage.verifyItemTotal();
        await checkoutOverviewPage.verifyTax();
        await checkoutOverviewPage.verifyTotal();
    });

    test("Verify item total for single item", { tag: ["@regression", "@medium"] }, async ({ checkoutOverviewPage }) => {
        await checkoutOverviewPage.verifyItemCount(dataTest.itemCount.single);
        await checkoutOverviewPage.verifyItemTotalValue(expected.itemTotal.single);
        await checkoutOverviewPage.verifyTaxValue(expected.tax.single);
        await checkoutOverviewPage.verifyTotalValue(expected.total.single);
    });

    test("Cancel button navigates back to inventory", { tag: ["@regression", "@low"] }, async ({ checkoutOverviewPage, inventoryPage }) => {
        await checkoutOverviewPage.clickCancel();
        await inventoryPage.verifyInventoryDisplayed();
    });

});

import { test } from "@fixtures/test";
import { env } from "@plugins/globalSetup";
import { readJson } from "@utils/ResourceLoader";

const dataTest = readJson("resources/dataTest/checkout/checkoutInfo.json") as any;

test.describe("Checkout", () => {
    test.beforeEach(async ({ loginPage, inventoryPage, topNav, cartPage }) => {
    await loginPage.goto(env.BASE_URL);
    await loginPage.login(env.USERNAME, env.PASSWORD);
    await inventoryPage.addFirstItemToCart();
    await cartPage.goto();


    await cartPage.clickCheckout();

  });
test.only("Verify user can checkout when input checkout valid info correctly", { tag: ["@smoke"] }, async ({ checkoutPage }) => {
 await checkoutPage.fillCheckoutInfo(dataTest.checkoutInfo.firstName, dataTest.checkoutInfo.lastName, dataTest.checkoutInfo.postalCode);
 await checkoutPage.verifyCheckoutStepTwoPage();
});

});

import {test,expect} from '@playwright/test';

test('Inputbox', async({page})=>{

    await page.goto('https://demo.nopcommerce.com/register');

    //Inputbox  -First name
    await expect(await page.locator("#FirstName")).toBeVisible();
    await expect(await page.locator("#FirstName")).toBeEmpty();
    await expect(await page.locator("#FirstName")).toBeEditable();
    await expect(await page.locator("#FirstName")).toBeEnabled();

    //await page.locator("#FirstName").fill("John");
    await page.fill("#FirstName","John");

    await page.waitForTimeout(5000); //Pause execution

})
import {test,expect} from '@playwright/test';

test('Radio button', async({page})=>{

    await page.goto('https://demo.nopcommerce.com/register');

    
    //await page.locator("//label[@for='gender-female']").check();
    await page.check("//label[@for='gender-female']");

    //Radio Button   -Female
    await expect(await page.locator("//label[@for='gender-female']")).toBeChecked();
    await expect(await page.locator("//label[@for='gender-female']").isChecked()).toBeTruthy();

    //Male Radio Button
    await page.locator("//label[@for='gender-male']");
    await expect(await page.locator("//label[@for='gender-male']").isChecked()).toBeFalsy();

    await page.waitForTimeout(5000); //Pause execution

})
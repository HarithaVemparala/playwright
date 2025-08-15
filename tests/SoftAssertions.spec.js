import {test,expect} from '@playwright/test';


test('Soft Assertions', async({page})=>{

    await page.goto("https://demoblaze.com/");

    /*
    //Hard Assertions
    //await expect(page).toHaveURL('https://demo.nopcommerce.com/index.html');    
    //await expect(page).toHaveTitle('STORE');
    //await expect(page.locator('.navbar-brand')).toBeVisible();
    */

    //Soft Assertions test
    await expect.soft(page).toHaveURL('https://demoblaze.com/index.html');    
    await expect.soft(page).toHaveTitle('STORE');
    await expect.soft(page.locator('.navbar-brand')).toBeVisible();

})


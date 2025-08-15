//const {test, expect} = require('@playwright/test')
import {test, expect} from '@playwright/test'

test('Locators', async({page})=>{ 
    await page.goto("https://demoblaze.com/");

    //click on login button
    //await page.locator('id=login2').click();
    await page.click('id=login2');

    //provide username - css
    //await page.locator('id=login2').fill('pavanol');
    //await page.fill('#loginusername','pavanol');
    await page.type('#loginusername','pavanol');

    //provide username
    await page.fill("input[id='loginpassword']",'test@123');

    //click login button - xpath
    await page.click("//button[normalize-space()='Log in']");

    //verify logout presence
    const logoutlink = await page.locator("//a[@id=logout2]");    
    //await expect(logoutlink).toBeVisible();
    console.log('Logout link is:', logoutlink);
    await page.close();
})
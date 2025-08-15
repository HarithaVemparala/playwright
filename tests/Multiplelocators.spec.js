import {test, expect} from '@playwright/test'

test('Multiplelocators', async({page})=>{
    
    await page.goto("https://demoblaze.com/");


    //Wait until all the products displayed on home page
    //page.waitForSelector("//div[@id='tbodyid']//h4/a");

    //Locate all the products displayed on home page
    const products = await page.$$("//div[@id='tbodyid']//h4/a");

    for (const product of products){
        const prodName = await product.textContent();
        console.log(prodName);
    }

})
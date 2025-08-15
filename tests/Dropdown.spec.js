import {test,expect} from '@playwright/test';

test('Handle Dropdowns',async({page})=>{

    await page.goto('https://testautomationpractice.blogspot.com/');

    //Multiple ways to select option from Dropdown
    //await page.locator("#country").selectOption({label:'India'}); //label visible text
    //await page.locator("#country").selectOption('India'); //visible text
    //await page.locator("#country").selectOption({value:'uk'}); //by using Value 
    //await page.locator("#country").selectOption({index:1}); //by unsing index    
    //await page.selectOption("#country",'India'); //by text
    
    //Assertions
    //1) Check no of options in dropdown  - Approach 1
    //const dropoptions = await page.locator('#country option');
    //await expect(dropoptions).toHaveCount(10);

    //2)check no of options in dropdown  - Approach 2
    //const options = await page.$$('#country option');
    //console.log('No of options:', options.length);
    //await expect(options.length).toBe(10);

    //3)Check presence of value in the dropdown - Approach 1
    //const content = await page.locator("#country").textContent();
   // await expect(content.includes('India')).toBeTruthy();

    //4)Check presence of value in the dropdown - Approach 2 - using loop
    // const options = await page.$$('#country option')
    // let status = false;
    // for(const option of options)
    // {
    //     //console.log(await option.textContent());
    //     let value = await option.textContent();
    //     if(value.includes('France'))
    //     {
    //         status='true'
    //         break;
    //     }
    // }
    // expect(status).toBeTruthy();
    

    //5) select option from drop down using loop 
    const options = await page.$$('#country option')    
    for(const option of options)
    {
        let value = await option.textContent();
        if(value.includes('France'))
        {
            await page.selectOption("#country", value);
            break;
        }
    }
    
    await page.waitForTimeout(5000);

})
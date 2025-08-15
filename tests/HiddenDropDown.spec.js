import {test,expect} from '@playwright/test';

test('Hidden Dropdown',async({page})=>{
    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
    
    await page.getByPlaceholder('Username').fill("Admin");
    await page.getByPlaceholder('Password').fill("admin123"); 
    await page.getByRole('button',{type:'submit'}).click();

    await page.locator("//span[normalize-space()='PIM']").click();
    //Click on Dropdown
    await page.locator("//div[6]//div[1]//div[2]//div[1]//div[1]//div[1]").click();

    //Waiting for options
    await page.waitForTimeout(3000);

    const options = await page.$$("//div[@role='listbox']//span");
    
    for(let option of options)
    {
        const jobTitle= await option.textContent();
        //console.log(jobTitle);
        if(jobTitle.includes('QA Engineer'))
        {
            await option.click();
            break;
        }
    }
    await page.waitForTimeout(5000);
})
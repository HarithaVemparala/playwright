import {test,expect} from '@playwright/test';

test('Handle Checkboxes',async({page})=>{

    await page.goto('https://demo.guru99.com/test/radio.html');

    //Single checkbox
    await page.locator("//input[@value='checkbox1']").check();
    //await page.check("//input[@value='checkbox1']");

    await expect(await page.locator("//input[@value='checkbox1']")).toBeChecked();
    await expect(await page.locator("//input[@value='checkbox1']").isChecked()).toBeTruthy(); 

    //Multiple Checkboxes
    const checkboxelocators = ["//input[@value='checkbox1']",
                        "//input[@value='checkbox2']",
                        "//input[@value='checkbox3']"
                        ];
    for(const locator of checkboxelocators)  //Select multiple checkboxes
    {
        await page.locator(locator).check();
    }

    for(const locator of checkboxelocators)  //UnSelect multiple checkboxes
    {
        if(await page.locator(locator).isChecked()) //check checkbox is checked
        {
            await page.locator(locator).uncheck();
        }
    }

    await page.waitForTimeout(5000);
})


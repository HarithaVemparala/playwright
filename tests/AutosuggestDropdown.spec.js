import {test,expect} from '@playwright/test';

test('Autosuggest Dropdown',async({page})=>{
    await page.goto('https://www.redbus.in/')

    await page.locator("//div[contains(text(),'From')]").fill('Delhi');

})
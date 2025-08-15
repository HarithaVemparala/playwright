/* Hard Assertions 
1) expect(page).toHaveURL()   Page has URL
2) expect(page).toHaveTitle()   Page has title
3) expect(locator).toBeVisible()  Element is visible
4) expect(locator).toBeEnabled()  Control is enabled
5) expect(locator).toBeChecked()  Radio/Checkbox is checked
6) expect(locator).toHaveAttribute() Element has attribute
7) expect(locator).toHaveText()  Element matches text
8) expect(locator).toContainText()  Element contains text
9) expect(locator).toHaveValue(value) Input has a value
10) expect(locator).toHaveCount()  List of elements has given length
*/

import {test,expect} from '@playwright/test'

test('AssertionsTest', async({page})=>{

    //Open app url
    await page.goto('https://demo.nopcommerce.com/register');

    //1)expect(page).toHaveURL()   Page has URL
    await expect(page).toHaveURL('https://demo.nopcommerce.com/register');

    //2)expect(page).toHaveTitle()   Page has title
    await expect(page).toHaveTitle('nopCommerce demo store. Register');

    //3) expect(locator).toBeVisible()  Element is visible
    const logoElement = await page.locator('.header-logo');
    await expect(logoElement).toBeVisible();

    //4) expect(locator).toBeEnabled()  Control is enabled
    const searchStoreBox = await page.locator('#small-searchterms');
    await expect(searchStoreBox).toBeEnabled();

    //5) expect(locator).toBeChecked()  Radio/Checkbox is checked
    //Radio button
    const maleRadioBtn = await page.locator('#gender-male');
    await maleRadioBtn.click(); //select radio button
    await expect(maleRadioBtn).toBeChecked();

    //Check box
    const newsLetterCheckbox = await page.locator('#Newsletter');
    await expect(newsLetterCheckbox).toBeChecked();

    //6) expect(locator).toHaveAttribute() Element has attribute
    const regBtn = await page.locator('#register-button');
    await expect(regBtn).toHaveAttribute('type','submit');

    //7) expect(locator).toHaveText()  Element matches text
    await expect(await page.locator('.page-title h1')).toHaveText('Register');

    //8) expect(locator).toContainText()  Element contains text
    await expect(await page.locator('.page-title h1')).toContainText('Reg');

    //9) expect(locator).toHaveValue(value) Input has a value - Verify input valu in textbox
    const emailInput = await page.locator('#Email')
    emailInput.fill('test@demo.com');
    await expect(emailInput).toHaveValue('test@demo.com')

    //10) expect(locator).toHaveCount()  List of elements has given length - Drop Down values


})
import{test,expect} from '@playwright/test';

test('Handle Frames', async({page})=>{

    await page.goto('https://ui.vision/demo/webtest/frames/');

    //total frames
    const allframes= await page.frames();
    console.log("Number of frames:",allframes.length);

    //Approach 1: using name or url
    //const var=await page.frame('name'); //if name is present
    //const frame1 = await page.frame({url:'https://ui.vision/demo/webtest/frames/frame_1.html'});
    //await frame1.fill('input[name="mytext1"]','Hello');

    //Approach 2: using frame locator
    //const frame1 = await page.frameLocator("//frame[@src='frame_1.html']");
    //await frame1.fill('input[name="mytext1"]','Hello');
    const inputbox =  await page.frameLocator("//frame[@src='frame_1.html']").locator('input[name="mytext1"]');
    await inputbox.fill('Hello');

    await page.waitForTimeout(5000);

})
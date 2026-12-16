
// handling screenshot in playwright::
/*
Screenshot can be configured in config file, but it will capture the image after performing all the actions only.
if we want to capture screen as we need we have different methods in playwright
There can be three different screenshot
1. Specific element.
2. Visible page
3. Full page including scroll

*/

import {test,expect} from '@playwright/test'

test('handling screenshot',async({page}) =>{

await page.goto('https://testautomationpractice.blogspot.com/')

// create the screenshot folder which will store the screenshot value
    // full page screenshot
    await page.screenshot({path:"screenshot/fillPage.png",fullPage:true})
    // visible page screenshot 
    await page.screenshot({path:'screenshot/page.png'})
    // specific element 
    await page.locator('#name').screenshot({path:'screenshot/element.png'})


})
import { test, expect } from '@playwright/test';
import path from 'path';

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

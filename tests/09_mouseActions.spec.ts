// Mouse and keyboard actions

/*
click/left click -- click()
right click -- click({button:'Right'})
double Click -- dblClick()
scroll ---scrollIntoViewIfNeeded()
mouse hover -- hover()
drag and drop -- find the source locator and destination locator then use down and up method.

*/

import {test,expect} from '@playwright/test'

test('right and double click',async({page}) =>{

await page.goto('https://demo.guru99.com/test/simple_context_menu.html')
await expect(page.getByText('Paste')).toBeVisible()
await page.getByText('Paste').click()                           //click
await page.getByText('right click me').click({button:'right'})  //right click
await page.getByText('Double-Click Me To See Alert').dblclick() // double click 
await page.waitForTimeout(3000)

})

// scroll 
test('scroll on page',async({page})=>{

await page.goto('https://testautomationpractice.blogspot.com/')
await page.locator('[class="submit-btn"]').scrollIntoViewIfNeeded() // scroll 
await page.waitForTimeout(3000)
await page.locator('[class="date-picker-box"]').click(); //left click
await page.waitForTimeout(3000)

const upload= await page.getByRole('button', {name:'Upload Single File'});
await upload.scrollIntoViewIfNeeded();
await upload.click({button:'right'}) //right click
await page.waitForTimeout(3000)

})

// Mouse hover
test('Mouse hover',async({page}) =>{

    await page.goto('https://www.spicejet.com/')
    await page.getByText('Travel Policies').hover() // Mouse hover
    await expect(page.getByText('Tariffs')).toBeVisible()
    await page.waitForTimeout(3000)
})

// drag and drop elements

test('drag and drop',async({page}) =>{

await page.goto('https://testautomationpractice.blogspot.com/')
// find the locator of source and target elements
const sourceLocator = await page.locator('#draggable')
const targetLocator = await page.locator('#droppable')

// if scroll is needed , write the code for scroll 
await sourceLocator.scrollIntoViewIfNeeded()
await page.waitForTimeout(2000)

await sourceLocator.hover()
await page.mouse.down() // it will drag the element towards target locator. 

await targetLocator.hover()
await page.mouse.up() // up method is used to drop the element on the target 
await page.waitForTimeout(3000)

await expect(page.locator('#droppable')).toHaveText('Dropped!')
})



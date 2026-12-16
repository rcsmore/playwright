// Alerts in playwright:: 

/*
Purpose of alert is to display some information on the webpage. 
By the time information is present on the page, we will not be able to perform any action on the page.

Alert is called as Dialog event in the playwright 

There are 3 types of alert displayed on page 
1. Simple Alert() -- Simple message box with one accept button 
2. Confirmation alert - alert with multiple button. (OK/Submit and cancel)
3. Prompt alert -- alert which accept the text value as well.

// How to handle the alert::
1. accept() -- it will accept the alert (Click on OK button)
2. dismiss() -- it will cancel/reject the alert (clicking on cancel button)
3. prompt alert -- it will accept the alert with some text value
*/
import {test,expect} from '@playwright/test'

test('Simple alert', async({page}) =>{
await page.goto('https://testautomationpractice.blogspot.com/')

// after page is launched, we need to write the default alert mechanism present in playwright.
// page.once() will execute once per alert present in one test
page.once('dialog',(dialog) =>{
    dialog.accept()
})
await page.getByRole('button',{name:'Simple Alert'}).click()
await page.waitForTimeout(3000)

 page.once('dialog',(dialog) =>{
 dialog.dismiss()
 })
await page.locator('[id="confirmBtn"]').click()
await page.waitForTimeout(3000)

page.once('dialog',(dialog) =>{
    dialog.accept('Rohit')
})
await page.locator('#promptBtn').click()
await page.waitForTimeout(3000)

})

test('alert', async({page}) =>{

await page.goto('https://testautomationpractice.blogspot.com/')

// page.on() will perform same action on multiple alerts present in test
page.on('dialog',(dialog) =>{
    dialog.accept('rohit')             // this will execute three time
})

await page.getByRole('button',{name:'Simple Alert'}).click()
await page.waitForTimeout(3000)

await page.locator('[id="confirmBtn"]').click()
await page.waitForTimeout(2000)

await page.locator('#promptBtn').click()
await page.waitForTimeout(3000)

})
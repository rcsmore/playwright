import {test,expect} from '@playwright/test'
// Keyboard actions : 
/*
    press enter, delete, insert, shift, tab, space, capslock .....
    control + A , control + Z, control + V , control + C ...
    Number and special character 
    window, print, function button, backspace tabs...
    arrow's 
*/

test('keyboard actions', async({page}) =>{

await page.goto('https://demoqa.com/automation-practice-form')

await page.locator('#firstName').fill('Ry')
await page.waitForTimeout(3000)
await page.keyboard.press('ArrowLeft')
await page.waitForTimeout(3000)
await page.keyboard.type('o')
await page.waitForTimeout(3000)
await page.keyboard.press('ArrowRight')
await page.waitForTimeout(3000)
await page.keyboard.press('Space')
await page.keyboard.type('S')
await page.waitForTimeout(3000)
await page.keyboard.press('Tab')
await page.keyboard.type('Robin')
await page.waitForTimeout(3000)

})
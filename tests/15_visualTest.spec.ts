// Visual testing in playwright::
// Comparing the image taken before the deployment and after the deployment.
// Visual testing will give the UI changes that has taken place on the page.
// Most of cases it will fail on any page. hence it is not recomended 

import {test,expect} from '@playwright/test'
import { format } from 'util'

test('visual testing', async ({page}) => {
// navigate to url
await page.goto('https://demoqa.com/text-box')
const form = await page.locator('#userForm')
await expect(form).toHaveScreenshot('Empty-form.png')
await page.waitForTimeout(3000)
await page.locator('#userName').fill('testing')
await page.locator('#userEmail').fill('test@test.com')
await page.locator('#currentAddress').fill('arena park lane')
await page.locator('#permanentAddress').fill('arena park new lane')
await page.waitForTimeout(3000)
await expect(page).toHaveScreenshot('filled-form.png')
await page.locator('#submit')
})
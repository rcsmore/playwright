import{test, expect} from '@playwright/test'

test ('textbox handling', async({page})=> 
{
    await page.goto('https://testautomationpractice.blogspot.com/');
    await page.waitForTimeout(3000);

    await page.locator('#name').fill('rohit');
    await page.waitForTimeout(3000);

    await page.getByPlaceholder('Enter EMail').fill('rohit@gmail.com');
    await page.waitForTimeout(3000);

    await page.locator('[id="phone"]').fill('9876543210');
    await page.waitForTimeout(3000);

    await page.locator('[id="textarea"]').fill('kolhapur')
    await page.waitForTimeout(3000);
})
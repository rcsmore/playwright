import {test, expect} from '@playwright/test'

test ('login with cred', async({page})=>{
 await page.goto ('https://www.saucedemo.com/');
 
 await page.locator('#user-name').fill('standard_user');
 await page.waitForTimeout(3000);

 await page.locator('[id="password"]').fill('secret_sauce');
 await page.waitForTimeout(3000);

 await page.getByRole('button', {name:'Login'}).click();
 await page.waitForTimeout(3000);

})
import{test,expect} from '@playwright/test'
test ('handling buttons', async({page})=>
{
    await page.goto('https://testautomationpractice.blogspot.com/')
    await page.waitForTimeout(3000);
    const radiobutton = await page.locator('[value="male"]'); //find element & store in veriable because to perform more then one action

    await radiobutton.scrollIntoViewIfNeeded()
    await page.waitForTimeout(3000);
  
    // await page.getByRole('button', {name: 'radio'}).first().click;
    await page.locator('[value="male"]').click (); 
    await page.waitForTimeout(3000);
   
    //await page.getByRole('radio', {name: 'radio'}).last().click();
    await page.locator('[value="female"]').click();
    await page.waitForTimeout(3000);

})


test ('Checkbox handling', async({page})=>
{
    await page.goto('https://testautomationpractice.blogspot.com/')
    await page.waitForTimeout(3000);
    
    await page.getByText('Days').scrollIntoViewIfNeeded();
    await page.waitForTimeout(3000);
    
    await page.getByRole('checkbox', {name:'sunday'}).click();// reguler method //click()
    await page.waitForTimeout(3000);    

    await page.getByRole('checkbox', {name:'monday'}).check(); // standerd method
    //check()- befor performing action check method verify option is selected or not, if selected not performing any action 
    await page.waitForTimeout(3000); 

    await page.getByRole('checkbox', {name:'monday'}).check(); // it will not perform any action (assertion does automatically)
    await page.waitForTimeout(3000);

    await page.getByRole('checkbox', {name:'sunday'}).uncheck();
    await page.waitForTimeout(3000);    
})

test ('assertion', async({page})=> {
    await page.goto('https://testautomationpractice.blogspot.com/')
    await page.waitForTimeout(3000);
    
    await page.getByText('Days').scrollIntoViewIfNeeded();
    await page.waitForTimeout(3000);
    
    const monday = await page.getByRole('checkbox', {name:'monday'}); 
    monday.check();
    await page.waitForTimeout(3000);
    const result = await expect(monday).toBeChecked();
    console.log(result)//?

    await page.getByRole('checkbox', {name:'friday'}).check();
    await page.waitForTimeout(3000);    
})
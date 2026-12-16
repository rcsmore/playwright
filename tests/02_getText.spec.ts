import{test, expect} from '@playwright/test'

test ('get singletext', async({page})=> 
{
    await page.goto('https://testautomationpractice.blogspot.com/');
    await page.waitForTimeout(3000);

    const text = await page.getByText('Data Entry Form').textContent();
    console.log(text)

    const Name= await page.getByText('Name:').textContent();
    console.log(Name);

    const email= await page.getByText('Email').textContent();
    console.log(email);

    const Phone= await page.getByText('Phone:').textContent();
    console.log(Phone);

})

test ('get Alltext', async({page})=> 
{
    await page.goto('https://testautomationpractice.blogspot.com/');
    await page.waitForTimeout(3000);

    const alltext1 = await page.locator('.title').allTextContents(); //IMP .allTextContents();
    console.log(alltext1)
                                                                                    
    const alltext = await page.locator('.title').allInnerTexts();   //IMP .allinnerTexts();// it is usefull for hidden text
    console.log(alltext)

    
})
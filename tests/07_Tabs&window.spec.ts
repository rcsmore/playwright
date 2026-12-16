// Handling multiple tabs and windows:: 
/*
    Window or tabs handling comes under 'popup event' in playwright. 
    to handle popup we havw=e method called page.waitForEvent('popup')

*/

import {test,expect} from '@playwright/test'

test('Handling multiple tabs',async({page}) =>{

    await page.goto('https://demo.automationtesting.in/Windows.html');
   
    const popUpPage = page.waitForEvent('popup'); //is only to store the promise 

    // click on the element that generate new tab
    await page.locator('[href="http://www.selenium.dev"]').click();

    // with the help of promise, we need to create the new page
    const newTab = await popUpPage
    await newTab.locator('[href="/downloads"]').click();

    await page.bringToFront();//shift the focus existing opend tab to another (it might be main tab or new tab)
  
    await page.getByText('WebTable').click();

    await newTab.bringToFront();
})

test('Handling multiple window',async({page}) =>{

    await page.goto('https://demo.automationtesting.in/Windows.html');

    await page.locator('[href="#Seperate"]').click();

    const popUpWindow = page.waitForEvent('popup');

    await page.locator('[onclick="newwindow()"]').click();

    const newWindow = await popUpWindow

    await newWindow.locator('[href="/downloads"]').click();
    await page.waitForTimeout(3000);

    await page.bringToFront();
    await page.waitForTimeout(3000);

    await page.getByText('WebTable').click();
    await page.waitForTimeout(3000);

    await newWindow.bringToFront();
    await page.waitForTimeout(3000);
})
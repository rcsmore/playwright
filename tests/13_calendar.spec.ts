// Handling calendar: 

import {test,expect} from '@playwright/test'

test('calendar handling',async({page}) =>{

await page.goto('https://www.hyrtutorials.com/p/calendar-practice.html')

await page.locator('.ui-datepicker-trigger').click()    // find the locator of the calendar:
//await page.waitForTimeout(3000)

// provide the target date, month and year 
const targetDate = '18'
const targetMonth = 'May'
const targetYear = '2027'

// find the locator of month, year and next button 
const month = await page.locator('.ui-datepicker-month')
const year = await page.locator('.ui-datepicker-year')
const nextButton = await page.getByText('Next')

// we need to capture all the month and year text value and compare with the target value 

while(true)
{
    if((await month.textContent() === targetMonth)&&(await year.textContent()=== targetYear))
    {
        //await page.getByText(targetDate,{exact:true}).click()
        await page.locator("//a[text()='18']").click();
        break
    }
    await nextButton.click()
}

})
// 
test('calendar handling new',async({page}) =>{

await page.goto('https://demoqa.com/automation-practice-form')

// find the locator where calendar is present 
await page.locator('#dateOfBirthInput').click()

// find the month and year loctor 
await page.locator('.react-datepicker__month-select').selectOption('7')
await page.waitForTimeout(3000)
await page.locator('.react-datepicker__year-select').selectOption('2035')
await page.waitForTimeout(3000)
await page.getByText('5',{exact:true}).first().click()
await page.waitForTimeout(3000)

})

/*
Assignment on codegen: 
Perform frame action 
calendar handling 
Drop down handling 
Alert/popup/multi tab
File upload and file download 
*/
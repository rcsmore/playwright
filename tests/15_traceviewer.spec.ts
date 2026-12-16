// trace viewer in playwright:::
/*
It provides all the action perfomed on the code
which will help us in debugging the code and understanding the error .
Trace need to be configured inside the configuration file.
*/

import {test, expect} from '@playwright/test'

test('single dropdown', async({page}) => {
await page.goto('https://testautomationpractice.blogspot.com/')

// find dropdown main element and store in to a dropdown varible
const country= await page.locator('#country')
await country.scrollIntoViewIfNeeded()

// To select any option from dropdown we use .selectoption method
await country.selectOption({index:1}) // Using index value 
await page.waitForTimeout(3000)

await country.selectOption('Australia')   // by text
await page.waitForTimeout(3000)

await country.selectOption({value:'india'}) // By using value as an attribute 
await page.waitForTimeout(3000)

await country.selectOption({label:'Japan'}) // by  label 
await page.waitForTimeout(3000)
})
   

// multi selectable dropdown with select tagname
test('multi selectable dropdown', async({page})=>{

await page.goto('https://demoqa.com/select-menu')
const multiCar = await page.locator('#cars')
await multiCar.scrollIntoViewIfNeeded()

await multiCar.selectOption(['Volvo' , 'Opel']) //by using values
await page.waitForTimeout(3000)

await multiCar.selectOption([{label:'Saab'},{index:3}]) //using index, label
await page.waitForTimeout(3000)
})



//single selectable dropdown without select tag

test('single selectable dropdown without select tag', async({page}) =>{

await page.goto('https://demoqa.com/select-menu')

await page.locator('#react-select-2-input').click() //by regurel methods
await page.waitForTimeout(3000)

await page.getByText('Group 2, option 1').click()
await page.waitForTimeout(3000)
})

//multi selectable dropdown without select tag
test('multi select drop down using non select', async({page}) =>{

await page.goto('https://demoqa.com/select-menu')

await page.locator('#react-select-4-input').click()
await page.waitForTimeout(3000)

await page.locator('#react-select-4-option-0').click()
await page.waitForTimeout(3000)

await page.locator('#react-select-4-option-1').click()
await page.waitForTimeout(3000)
})
// Annotation in playwright :: 
/*
 Special behaviour applied on the script that help us in controlling the execution of testcasse 
 it is a way to add meta data to the testcase 
 It will help us in controlling , categoriging ...and grouping the testcase . 

// Different types of Annotations: 
1. test.describe()** - used for grouping the testcase together 
2. test.only() - only one particular testcase will get executed. 
3. test.skip() - used to skip the execution of any testcase 
4. test.fixme()** - if there is bug present in the backlog then fixme annotations is applied. 
5. test.slow()- it is going to increase the execution time by triple. 
6. test.fail() -testcase will get failed, even if the steps are working fine. 

*/

// test.describe() - grouping the testcase together 

import {test,expect} from '@playwright/test'

test.describe('All login cases',() =>{

test('Valid login check', async({page}) =>{

    await page.goto('https://practicetestautomation.com/practice-test-login/')
    await page.locator('#username').fill('student')
    await page.locator('#password').fill('Password123')
    await page.locator('#submit').click()
    await expect(page).toHaveURL(/logged-in-successfully/)
    await page.waitForTimeout(3000)
})

test('Invalid login check', async({page}) =>{

    await page.goto('https://practicetestautomation.com/practice-test-login/')
    await page.locator('#username').fill('student')
    await page.locator('#password').fill('retretreyb')
    await page.locator('#submit').click()
    await page.waitForTimeout(3000)
})
})

// test.only('Invalid login check1', async({page}) =>{
//     await page.goto('https://practicetestautomation.com/practice-test-login/')
//     await page.locator('#username').fill('student')
//     await page.locator('#password').fill('retretreyb')
//     await page.locator('#submit').click()
//     await page.waitForTimeout(3000)
// })





//  Tags in playwright :: 
/*
 In order to categorize the testcase based on the certain criteria.
 Tags can be used to filter the testcase from the list of testcases. 

 what are different regression tags are present in playwright:: 
 Smoke 
 sanity 
 regression
 UI
 API
 highlevel 

 tags are represented in playwright as below
 @sanity 
 @regression 
 @API 
 @smoke

 how to execute the testcase based on the tags
 for single tags: 
 npx playwright test --grep "regression"

 for multiple tags execution : 
 npx playwright test --grep "regression|sanity"
*/
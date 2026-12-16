
// Test Parametarization:: 

/*
Performing the action with the different sets of data 
 
Login Page: 
Login scenario can be validated with the help of different combinations of data 

    Valid UN Valid PW
    invalid UN , Invalid PW
    valid PW, invalid UN
    Invalid PW Invalid UN
    Both are empty 

*/


import {test,expect} from '@playwright/test'

const Login_url = 'https://practicetestautomation.com/practice-test-login/'

// create the different sets of data in the file

const testdata = [
    {
        name:'Valid credentails',
        username:'student',
        password:'Password123',
        expectedError: null
    },
    {
        name:'InValid username',
        username:'cbvsdfgsb',
        password:'Password123',
        expectedError: 'Your username is invalid!'
    },
    {
        name:'InValid password',
        username:'student',
        password:'fdsgbvsdb',
        expectedError: 'Your password is invalid!'
    },
    {
        name:'Both Invalid',
        username:'afavadv',
        password:'fdsgbvsdb',
        expectedError: 'Your username is invalid!'
    },
    {
        name:'Empty username',
        username:'',
        password:'fdsgbvsdb',
        expectedError: 'Your username is invalid!'
    },
]


for(let data of testdata){
test(`Login check  ${data.name}`, async({page}) =>{

await page.goto(Login_url)
await page.locator('#username').fill(data.username)
await page.waitForTimeout(2000)
await page.locator('#password').fill(data.password)
await page.waitForTimeout(2000)
await page.locator('#submit').click()
await page.waitForTimeout(2000)

    if(data.expectedError){
        await expect(page).toHaveURL(Login_url)
        await expect(page.locator('#error')).toBeVisible()
        await expect(page.locator('#error')).toHaveText(data.expectedError)
    }
    else {
        await expect(page).toHaveURL(/logged-in-successfully/)
    }
})
}
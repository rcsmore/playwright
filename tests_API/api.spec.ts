// API automation using playwright::
/*
Use the below url to perform the API automation using playwright 
https://reqres.in/
after login we get API_KEY = 'free_user_3HE2Rmb19cz1w3BwMzkdErfZHiT'

API testing is an type of testing that is done on API's (Application programing interface)

// Different url to be used for API testing:
 
        for get:  https://reqres.in/api/users?page=2
        for post: https://reqres.in/api/users
        for put : https://reqres.in/api/users/2
        for delete:https://reqres.in/api/users/2
        for patch: https://reqres.in/api/users/2
*/

import {test,expect} from '@playwright/test'

const API_KEY = 'free_user_3HE2Rmb19cz1w3BwMzkdErfZHiT'

test('Get response', async({request}) =>{

const response = await request.get('https://reqres.in/api/users?page=2',{
    headers:{ 'x-api-key' : API_KEY }
})
    expect(response.status()).toBe(200)
    const jsonData = await response.json()
    console.log(jsonData);
})

// post request :: 
test('Post response', async({request}) =>{

const response = await request.post('https://reqres.in/api/users',{
    headers:{'x-api-key' : API_KEY },
    data:{
        "name":"Robin",
        "Job":'QA',
        "Company": 'XYZ'
        }
})
    console.log('Status to be', response.status());
    console.log(await response.json());
    expect(response.status()).toBe(201)
})

// put methods
test('Put response', async({request}) =>{

const response = await request.put('https://reqres.in/api/users/2',{headers:{'x-api-key' : API_KEY },
    data:{
        "name":"Peter",
        "Job":'Tutor',
        "Company": 'XYZ'
        }
})
    console.log('Status to be', response.status());
    console.log(await response.json());
    expect(response.status()).toBe(200)
})

test('delete response', async({request}) =>{
const response = await request.delete('https://reqres.in/api/users/2',{headers:{'x-api-key' : API_KEY}})

    console.log('Status to be', response.status());
    expect(response.status()).toBe(204)
})

// Patch is your assignment ::
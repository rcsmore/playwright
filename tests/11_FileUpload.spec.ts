// Understanding file uploads in playwright:: 

/*
File uploads are of two types: 
1. Single file uploads 
2. Multi file uploads
*/

import {test,expect} from '@playwright/test'
import path from 'node:path'

test('Single file upload',async({page}) =>{

await page.goto('https://testautomationpractice.blogspot.com/')
await page.locator('#singleFileInput').setInputFiles("C:/Users/rohit/Downloads/abc.txt")
await page.waitForTimeout(2000)
await page.getByText('Upload Single File').click()
await page.waitForTimeout(3000)
})

test('Multifile uploads',async({page}) =>{

await page.goto('https://testautomationpractice.blogspot.com/')
await page.locator('#multipleFilesInput').setInputFiles(["C:/Users/rohit/Downloads/capture.JPG",
"C:/Users/rohit/Downloads/abc.txt"])
await page.waitForTimeout(2000)
await page.getByText('Upload Multiple Files').click()
await page.waitForTimeout(3000)
})

/*
In above code the location is taken from the local system. which will fail in github and also in server and other system. 
 >> Error: No such file or directory found 
 In Real framework follow the below approach: 
 create a testdata folder at the project 
 drag and drop or create all the testdata that is required for the complete framework/project
*/

test('Single fileupload using testdata',async({page}) =>{

await page.goto('https://testautomationpractice.blogspot.com/')
console.log(__dirname);

const filePath = path.join(__dirname,'../testdata/abc.txt')    // join the current directory with the target directory. 
await page.locator('#singleFileInput').setInputFiles(filePath)
await page.getByText('Upload Single File').click()
await page.waitForTimeout(3000)
})

// Multi file uploads
 test('Multi file updalos using testdata',async({page}) =>{

await page.goto('https://testautomationpractice.blogspot.com/')
await page.waitForTimeout(3000)
console.log(__dirname);
// join both the file present inside the testdata folder using path.join 
const filePath1 = path.join(__dirname,'../testdata/abc.txt')
const filePath2 = path.join(__dirname,'../testdata/capture.JPG')

// find the locator of the button which accept the file
await page.locator('#multipleFilesInput').setInputFiles([filePath1, filePath2])
await page.waitForTimeout(2000)
await page.getByText('Upload Multiple Files').click()
await page.waitForTimeout(3000)

 })
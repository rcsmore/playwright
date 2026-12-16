// file downloads 
/*
1. Launch the url 
2. We will have to wait for download event on the page. 
    Const download = page.waitforEvent('download')
3. Find the locator of an element that is responsible for file download. 
4. Wait for download to complete. 
5. Join the path of the downloaded folder and current directory. 
6. Take the name of file from the download folder. 
7. Save the file in download folder. 
*/

import {test,expect} from '@playwright/test'
import path from 'node:path'

test('download file', async({page}) => {

// navigate to url 
await page.goto('https://testautomationpractice.blogspot.com/p/download-files_25.html') 

await page.locator('#generatePdf').click()           // find the locator of the file that is responsible for download

const downloadResult = page.waitForEvent('download') // Step1 provide the download event on the page 

await page.locator('#pdfDownloadLink').click()       // click on the link which start the download 

const download = await downloadResult                // wait for download to complete 

const downloadPath = path.join(__dirname,'../download') // we need to join the current directory with download directory 

const fileName = download.suggestedFilename()       // read the file that is present inside the downloded folder.
                                                    // it will capture the file that is present inside the folder.
const filePath = path.join(downloadPath,fileName)

download.saveAs(filePath)

await page.waitForTimeout(3000)

await expect(filePath).toContain(fileName)

})
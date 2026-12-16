import {test, expect} from '@playwright/test'

// CSS Locator -  #ID_Value
test('CSS_ID_locatore', async ({ page }) => {
  await page.goto('https://testautomationpractice.blogspot.com/p/playwrightpractice.html');
  await page.locator('#w-text').selectText

});

//CSS Locator - tagName#ID_Value
test('CSS Locator - tagName#ID_Value', async ({ page }) => {
  await page.goto('https://testautomationpractice.blogspot.com/p/playwrightpractice.html');
  await page.locator('main#main-content').selectText

});

// CSS Locator - .Class_Value
test('CSS_Class_Name_locatore', async ({ page }) => {
  await page.goto('https://testautomationpractice.blogspot.com/p/playwrightpractice.html');
  await page.locator('.widgets-section-anchor').selectText

});

// CSS Locator - tagName.Class_Value
test('CSS_locatore_tagName.Class_Value', async ({ page }) => {
  await page.goto('https://testautomationpractice.blogspot.com/p/playwrightpractice.html');
  await page.locator('a.widgets-section-anchor').selectText

});

// CSS Locator - [Attribut = 'attribute_Value']
test('CSS_Class_Attribut', async ({ page }) => {
  await page.goto('https://testautomationpractice.blogspot.com/p/playwrightpractice.html');
  await page.locator('[data-testid="inputs-output"]').click

});


// Getby Locator
test ('GetBy Locator', async ({page})=> {

    await page.goto('https://testautomationpractice.blogspot.com/');
    await page.getByText('Submit').click        // getbytext
    await page.getByLabel('Male').click         //getByLabel
    await page.getByLabel('Thursday').click     //getByLabel
    await page.getByTitle('Automation Testing Practice').click
//  await page.getByTestId('').click            //testid is one of attribute which have attribute value
//  await page.getByAltText('').click           //Alt is one of attribute which have attribute value in images
    page.getByPlaceholder ('Enter EMail').click

    page.getByRole('button',{name:'Point Me'}).click //getByRole is one of attribute which have attribute value in images
    page.getByRole('alert',{name:'Alerts'}).click
    page.getByRole('radio', {name: 'Female'}).click
})



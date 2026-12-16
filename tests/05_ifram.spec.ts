import {test, expect} from '@playwright/test'
// Handling Frames:: 
/*
Frames-- secondary page present on the main page 
In order to know if there is a frame on the webpage use below logic: 
in DOM search with iframe as a tag name 
*/
// iframe handling
test('iframe handling', async ({ page }) => {
  await page.goto('https://demo.automationtesting.in/Frames.html');

  await page.locator('input[type="text"]').first().fill('rohit'); 
  // this will not locate the element because it is not in main/ parent frame

});

test('child frame handling', async ({page}) => {
  await page.goto('https://demo.automationtesting.in/Frames.html');

  //To move focus from main/ parent frame to childframe, locate childframe by .frameLocator method 
  //and store the child frame address in variable
  const childframe = await page.frameLocator('[name="SingleFrame"]'); //imp .frameLocator

  //Then use address.locator
  await childframe.locator('input[type="text"]').first().fill('Rohit'); 
  await page.waitForTimeout(3000)

  // To click on any element from main frame, directly use page. no need to refocus from child to main frame
  await page.getByText('WebTable').click();
  await page.waitForTimeout(3000)
});

test('Nested Ifram handling', async ({ page }) => {
  await page.goto('https://demo.automationtesting.in/Frames.html');

  //
  await page.locator('[href="#Multiple"]').click();
  await page.waitForTimeout(3000)

  const childframe = await page.frameLocator('[src="MultipleFrames.html"]'); 
 
  const nestedframe = await childframe.frameLocator('[src="SingleFrame.html"]'); 
  await page.waitForTimeout(3000)

  await nestedframe.locator('input[type="text"]').last().fill('Rohit');
  await page.waitForTimeout(3000)

  // To click on any element from main frame, directly use page.
  await page.getByText('WebTable').click();
  await page.waitForTimeout(3000)
});
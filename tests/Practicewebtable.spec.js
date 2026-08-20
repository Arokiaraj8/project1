
import {test} from '@playwright/test'
test ('Handling webtable', async({page}) =>{
await page.goto('https://vinothqaacademy.com/iframe/')

const firstFrame = await page.frameLocator('//iframe[@name="employeetable"]')
const firstColumn = await firstFrame.locator('//table[@id="myTable"]//tbody//tr//td[2]').allTextContents()
console.log(firstColumn)    
})
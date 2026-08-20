
import {test} from '@playwright/test'
test ('MultiFrame Handling', async({page}) =>{
    await page.goto('https://vinothqaacademy.com/iframe/')

    const firstframe = await page.frameLocator('//iframe[@name="employeetable"]') 
    await firstframe.locator('//input[@id="nameInput"]').fill("Arokiaraj")
    await firstframe.locator('//input[@id="roleInput"]').fill("Automation Test Engineer")
    await firstframe.locator('//input[@id="emailInput"]').fill("arokia826@gmail.com")
    await firstframe.locator('//input[@id="locationInput"]').fill("Chennai")
    await firstframe.locator('//input[@id="departmentInput"]').fill("Testing")

    //simple alert
    
    await page.once('dialog', async (dialog) => {
        await dialog.accept()
        console.log("simplealert:", dialog.message())
    } )

await firstframe.locator('//button[@id="addBtn"]').click()

//calling webtable inside the first frame
const firstColumn = await page.locator('//table[@id="myTable"]//tbody//tr//td[2]').allTextContents()
console.log(firstColumn)

//second frame
const secondframe = await page.frameLocator('//iframe[@name="popuppage"]')
await page.once('dialog1', async (dialog) => {
await dialog.accept()
console.log("simplealert1:", dialog.message())    
})
await secondframe.locator('//button[@name="alertbox"]').click()

//confirm alert
await page.once('dialog', async(dialog) => {
await dialog.dismiss()
console.log("confirm alert:", dialog.message())    
})
await secondframe.locator('//button[@name="confirmalertbox"]').click()

//prompt alert
await page.once('dialog', async(dialog) =>{
await dialog.accept("yes or no")    
console.log("promptalert:", dialog.message())
})
await secondframe.locator('//button[@name="promptalertbox1234"]').click()


})
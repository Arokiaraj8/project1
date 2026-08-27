
//simple alert
import {test} from '@playwright/test'
test('Alert Handling', async ({page}) => {
await page.goto('https://demo.automationtesting.in/Alerts.html')

//simple alert

await page.once('dialog', async (dialog) => {
    await dialog.accept()
    console.log("Simple Alert:", dialog.message())
})

await page.locator('//button[@onclick="alertbox()"]').click()


//confirmation alert


await page.locator('(//a[@class="analystic"])[2]').click()
await page.once('dialog', async(dialog) => {
    await dialog.dismiss()
    console.log("confirmation alert:", dialog.message())
    })

await page.locator('//button[@onclick="confirmbox()"]').click()



//Prompt alert

await page.locator('(//a[@class="analystic"])[3]').click()
await page.once('dialog', async(dialog) => {
await dialog.accept("Hi Buddy")
console.log("prompt alert:", dialog.message())
})
// await page.pause()
await page.locator('//button[@onclick="promptbox()"]').click()
await page.waitForTimeout(3000)
})

//Practice

/*import {test} from '@playwrught/test'
test "validate", async({page}) => {
   await page.goto ('url')

   await page.once ('dialog', async(dialog) => {
    await dialog.accept()
    console.log("simple alert", dialog.message())
   })
   await page.locator('').click()
   
}*/

//i have corrected the error in this
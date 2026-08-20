/*import { test } from '@playwright/test'
test('Validate site login', async ({ page }) => {
    await page.goto('https://practicetestautomation.com/practice-test-login/')
    await page.locator('//input[@id="username"]').fill('student')
    await page.locator('//input[@name="password"]').fill('Password123')
    await page.locator('//button[text()="Submit"]').click()
});

//Practice

//import { test1 } from '@playwright/test'
test('Validate Insta login', async ({ page }) => {
    await page.goto('https://www.instagram.com/')
    await page.locator('//input[@name="email"]').fill('arokia826@gmail.com')
    await page.locator('//input[@type="password"]').fill('vikravandi8')
    await page.locator('//span[text()="Log in"]').click()
})*/

import { test } from '@playwright/test'
test('Validate the Data Entry Form', async ({ page }) => {
    await page.goto('https://testautomationpractice.blogspot.com/')
    await page.locator('//input[@id="name"]').fill('Arokiaraj')
    await page.locator('//input[@id="email"]').fill('arokia826@gmail.com')
    await page.locator('//input[@id="phone"]').fill('8838779531')
    await page.locator('//textarea[@id="textarea"]').fill('Krishna Nagar, Pallikaranai, Ch - 600100')
    await page.locator('//input[@id="male"]').click()
    await page.locator('//input[@value="sunday"]').check()
    await page.locator('//input[@value="monday"]').check()
    const country = await page.locator('//select[@id="country"]')
    await country.selectOption({ value: "usa" })
    const selectedcountry = await country.locator('option:checked').textContent()
    console.log(selectedcountry)

    const color = await page.locator('//select[@id="colors"]')
    await color.selectOption([{ value: "yellow" }, { label: "Red" }, { value: "blue" }])
    const selectedcolor = await color.locator('option:checked').allTextContents()
    console.log(selectedcolor)

const animals = await page.locator('//select[@id="animals"]')
await animals.selectOption([{value:"cat"}, {value:"deer"}, {value:"lion"}])
const selectedanimals = await animals.locator('option:checked').allTextContents()
console.log(selectedanimals)

await page.once('dialog', async (dialog) => {
await dialog.accept()
console.log("simple alert:", dialog.message())    
})

await page.locator('//button[@id="alertBtn"]').click()


await page.once('dialog', async (dialog) =>{
await dialog.dismiss()
console.log("confirmation alert:", dialog.message())     
})

await page.locator('//button[@id="confirmBtn"]').click()


await page.once('dialog', async (dialog) => {
await dialog.accept("Please Don't Touch")
console.log("Prompt:", dialog.message())    
})

await page.locator('//button[@id="promptBtn"]').click()

})
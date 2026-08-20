
import {test} from '@playwright/test'
test ('Handling Dynamic Xpath', async({browser}) => {
const context = await browser.newContext()
const page = await context.newPage()   
await page.goto ('https://www.amazon.in/')

await page.locator ('//input[@id="twotabsearchtextbox"]').fill("mens watch")
await page.keyboard.press('Enter')

const [newPage] = await Promise.all([context.waitForEvent('page'),
page.click(`//h2[text()="Results"]//ancestor::div[@data-index="1"]//following-sibling::div[@data-asin="B00ISNVQMW"]//descendant::h2[@aria-label="Karishma Analog Black Dial Men's Watch -NM1639SM02 / NL1639SM02"]`)

])
await newPage.waitForLoadState()

const title = await newPage.title()
console.log(title)


})
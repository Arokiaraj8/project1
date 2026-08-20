import { test} from '@playwright/test'
test ('Dropdown Handling', async ({page})=> {
await page.goto('https://letcode.in/dropdowns/')
const dropdown = await page.locator('//select[@id="fruits"]') 
await dropdown.selectOption({value:"1"})
const fruit = await dropdown.locator('option:checked').textContent()
console.log(fruit)

const multidrop = await page.locator('//select[@id="superheros"]')
await multidrop.selectOption([{label:"The Avengers"}, {label:"Captain America"}, {label:"Doctor Strange"}, {label:"Marvelman"}])
const superheros = await multidrop.locator('option:checked').allTextContents()
console.log(superheros)

})

/*import {test} from '@playwright/test'
test ('validate', async ({page})=>{
await page.goto ('')
const dropdown = await page.locator('') 
await dropdown.delectOption({value:1})
const fruit = await dropdown.locator('option:checked').textContent()   
})*/
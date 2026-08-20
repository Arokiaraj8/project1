
import {test, expect} from'@playwright/test'
test ('Web Table Handling', async({page}) => {
await page.goto('https://qavbox.github.io/demo/webtable/')

const rowData = await page.locator('//table[@id="table02"]//tbody//tr[8]//td').allTextContents()
console.log(rowData)

//await expect(rowData).toContain("Tokyo")
await expect(rowData).toEqual( ['Rhona Davidson',
  'Integration Specialist',
  'Tokyo',
  '55',
  '2010/10/14',
  '$327,900'])

rowData.forEach(value => console.log(value))


//to find out the column
const columnData = await page.locator('//table[@id="table02"]//tbody//tr//td[3]').allTextContents()
console.log(columnData)
await expect(columnData).toContain("London")

//calling a particular data in between
const data = await page.locator('//table[@id="table02"]//tbody//tr[5]//td[4]').textContent()
console.log(data)


})



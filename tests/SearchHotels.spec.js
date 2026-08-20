
import {test} from '@playwright/test'
import { SearchHotel } from '../page/SearchHotel'

test('Search Hotels', async({page}) => {
    const details = new SearchHotel(page)

    await details.visitUrl()
    await details.selectLocation()
    await details.selectHotels()
    await details.selectRoomType()
    await details.selectNoofRooms()
    await details.selectadultsPerRoom()
    await details.selectchildrenPerRoom()
    await details.buttonClick()
})
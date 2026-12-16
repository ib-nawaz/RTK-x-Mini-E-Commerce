import { configureStore } from '@reduxjs/toolkit'

import Product from '../Slice/slice'  //this 1

export const store = configureStore({
    reducer: {
        product: Product  //this 1
    }
})

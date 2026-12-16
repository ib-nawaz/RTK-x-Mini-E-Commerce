import { createSlice } from "@reduxjs/toolkit"

const initialState = {
    inProducts: []
}

export const ProductSlice = createSlice({  //this 1 
    name: "E-Commerce",
    initialState,

    reducers: {
        addProducts: (state, action) => {
            // state.inProducts = action.payload
        },

    }
})

export const { addProducts,  } = ProductSlice.actions
export default ProductSlice.reducer //this 1 


import { createSlice } from "@reduxjs/toolkit"


const initialState = {
    inProducts: []
}

export const ProductSlice = createSlice({  //this 1 
    name: "E-Commerce",
    initialState,

    reducers: {
        addProducts: (state, action) => {
            state.inProducts.unshift(action.payload)
        },

        removeProducts: (state, action) => {
            state.inProducts = state.inProducts.filter((prev) =>
                prev.id !== action.payload
            )
        },

        adjustproduct: (state, action) => {
            // state.inProducts = 
        },
        settleProduct: (state, action) => {
            state.inProducts = action.payload
        }

    }
})

export const { addProducts, removeProducts, adjustproduct, settleProduct } = ProductSlice.actions
export default ProductSlice.reducer //this 1 


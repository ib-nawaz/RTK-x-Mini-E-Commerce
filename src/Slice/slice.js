import { createSlice } from "@reduxjs/toolkit"
import toast from "react-hot-toast"

const initialState = {
    inProducts: [],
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

            let { id, stock, type, quantity } = action.payload

            let findProduct = state.inProducts.find(
                (item) => item.id === id
            )

            if (findProduct && type === "+") {
                if (stock > quantity) {
                    findProduct.quantity++
                } else {
                    toast("Stocks are Limited HurryUp")
                }

            } else {
                if (quantity > 1) {
                    findProduct.quantity--
                }
                else {
                    toast.error("Minimum quantity is 1!")
                }
            }

        },

        settleProduct: (state, action) => {
            state.inProducts = action.payload
        }

    }
})

export const { addProducts, removeProducts, adjustproduct, settleProduct } = ProductSlice.actions
export default ProductSlice.reducer //this 1 


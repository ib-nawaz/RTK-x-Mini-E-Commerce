import React, { useState } from 'react'
import { Trash2, Plus, Minus, Tag, ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { adjustproduct, removeProducts } from '../Slice/slice'
import { useSelector, useDispatch } from 'react-redux'


import Swal from 'sweetalert2'
import 'sweetalert2/src/sweetalert2.scss'


const Cart = () => {


    const cart = useSelector((state) => state.product.inProducts)

    const dispatch = useDispatch()

    const HandleEdit = (id) => {
        Swal.fire({
            title: "Are you sure you want to remove this item from cart?",
            text: "You won't be able to revert this!",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#3085d6",
            cancelButtonColor: "#d33",
            confirmButtonText: "Yes, delete it!"
        }).then((result) => {

            if (result.isConfirmed) {

                dispatch(removeProducts(id))

                Swal.fire({
                    title: "Deleted!",
                    text: "Your item has been deleted.",
                    icon: "success"
                })
            }
        })
    }

    function handleQty(id, stock, type, quantity) {
        dispatch(adjustproduct(({ id, stock, type, quantity })))
    }

    // const subtotal =
    //     cart.reduce(
    //         (total, item) => total + item.price * item.quantity, 0
    //     )

    // const discount = subtotal * 0.20
    // const delivery = 15
    // const total = subtotal - discount + delivery

    return (
        <div className="max-w-7xl mx-auto px-3 sm:px-5 py-6 sm:py-8 min-h-[70vh]">

            {/* Heading */}

            <h1 className="text-2xl sm:text-4xl font-bold tracking-wide text-gray-800 mb-6 sm:mb-8">
                YOUR CART
            </h1>

            {/* Main Layout */}

            <div className="grid grid-cols-1 lg:grid-cols-5 gap-5 items-start">

                {/* LEFT - Products */}

                <div className="lg:col-span-3 bg-white border border-gray-200 rounded-2xl sm:rounded-3xl p-3 sm:p-5 shadow-sm">

                    <div className="max-h-[65vh] overflow-y-auto pr-1 sm:pr-2 space-y-4 sm:space-y-5">

                        {cart.map((item) => (

                            <div
                                key={item.id}
                                className="flex flex-col sm:flex-row gap-3 sm:gap-4 border-b border-gray-200 pb-4 sm:pb-5 last:border-b-0 last:pb-0"
                            >

                                {/* Product Image */}

                                <img
                                    src={item.thumbnail}
                                    alt={item.title}
                                    className="w-full h-44 sm:w-28 sm:h-28 shrink-0 object-contain bg-gray-100 rounded-xl p-2"
                                />

                                {/* Product Details */}

                                <div className="flex-1 min-w-0 text-cyan-600">

                                    <div className="flex justify-between items-start gap-3">

                                        <h2 className="font-semibold text-base sm:text-lg text-gray-800 wrap-break-word">
                                            Brand :   {item.title}
                                        </h2>

                                        <button className="text-red-500 cursor-pointer p-2 rounded-full hover:bg-red-50 hover:scale-110 transition shrink-0"
                                            onClick={() => HandleEdit(item.id)}
                                        >
                                            <Trash2 size={20} />
                                        </button>

                                    </div>

                                    <h2 className="text-sm sm:text-base font-semibold mt-2 capitalize text-gray-600">
                                        Prodcut : {item.category}
                                    </h2>

                                    <h2 className="text-sm sm:text-base font-semibold mt-1 text-gray-600">
                                        Per item : $ {item.price}
                                    </h2>


                                    <h2 className="text-lg sm:text-xl font-bold mt-2 text-blue-600">
                                        $ {(item.price * item.quantity).toFixed(2)}
                                    </h2>

                                    <h2 className="text-xs sm:text-sm font-medium mt-1 text-green-600">
                                        Stock : {item.stock} pc left

                                    </h2>

                                    <div className="flex justify-end mt-3">

                                        <div className="flex items-center gap-3 sm:gap-5 bg-gray-100 rounded-full px-3 sm:px-4 py-1.5 sm:py-2 shadow-inner">

                                            <button className='cursor-pointer hover:scale-125 transition'
                                                onClick={() => handleQty(item.id, item.stock, "-", item.quantity)}>
                                                <Minus size={16} />
                                            </button>

                                            <input
                                                type="number"
                                                value={item.quantity}
                                                readOnly
                                                min={1}
                                                className="w-10 text-center font-semibold bg-transparent outline-none [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
                                            />




                                            <button className='cursor-pointer hover:scale-125 transition
                                            ' onClick={() => handleQty(item.id, item.stock, "+", item.quantity)}>
                                                <Plus size={16} />
                                            </button>

                                        </div>

                                    </div>

                                </div>

                            </div>

                        ))}

                        {cart.length === 0 && (
                            <div className="text-center py-16 text-gray-400 text-lg font-medium">
                                Your Cart is Empty!
                            </div>
                        )}

                    </div>

                </div>

                {/* RIGHT - Order Summary */}
                {/* 

                <div className="lg:col-span-2 w-full">

                    <div className="bg-white border border-gray-200 rounded-2xl sm:rounded-3xl p-4 sm:p-6 shadow-sm lg:sticky lg:top-5">

                        <h2 className="text-xl sm:text-2xl font-bold mb-5 sm:mb-6 text-gray-800">
                            Order Summary
                        </h2>



                        <div className="flex justify-between mb-4 sm:mb-5 text-gray-500 text-sm sm:text-base">
                            <span>Subtotal</span>
                            <span className="text-black font-semibold">
                                ${subtotal.toFixed(2)}
                            </span>
                        </div>



                        <div className="flex justify-between mb-4 sm:mb-5 text-gray-500 text-sm sm:text-base">
                            <span>Delivery Fee</span>
                            <span className="text-black font-semibold">
                                ${cart.length > 3 ? 0 : 5}
                            </span>
                        </div>

                        <hr className="my-4 sm:my-5 border-gray-200" />



                        <div className="flex justify-between text-lg sm:text-xl font-bold text-gray-800">
                            <span>Total</span>
                            <span className="text-blue-600">${cart.length ? total.toFixed(2) : "0.00"}</span>
                        </div>

                    </div> */}




                {/* Checkout */}

                <Link to={'/home'}>
                    <button className="w-full bg-black text-white rounded-full py-3 sm:py-4 mt-5 sm:mt-6 flex justify-center items-center gap-3 text-sm sm:text-base font-medium shadow-md hover:bg-gray-800 hover:shadow-lg transition hover:scale-[0.98] cursor-pointer">

                        Go to Checkout
                        <ArrowRight size={20} />

                    </button>
                </Link>
            </div>

            {/* </div> */}

        </div >
    )
}

export default Cart
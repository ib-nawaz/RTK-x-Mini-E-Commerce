
import React from 'react'
import { Trash2, Plus, Minus, Tag, ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { removeProducts } from '../Slice/slice'
import { useSelector, useDispatch } from 'react-redux'
import toast from 'react-hot-toast'

const Cart = () => {

    const cart = useSelector((state) => state.product.inProducts)

    const dispatch = useDispatch()

    const HandleEdit = (id) => {
        dispatch(removeProducts(id))
        toast.success("Product removed from Cart")
    }

    const subtotal =
        cart.reduce(
            (total, item) => total + item.price * item.quantity, 0
        )

    const discount = subtotal * 0.20
    const delivery = 15
    const total = subtotal - discount + delivery

    return (
        <div className="max-w-7xl mx-auto px-5 py-8">

            {/* Heading */}

            <h1 className="text-4xl font-medium mb-8">
                YOUR CART
            </h1>

            {/* Main Layout */}

            <div className="grid grid-cols-1 lg:grid-cols-5 gap-5">

                {/* LEFT - Products */}

                <div className="lg:col-span-3 border border-gray-200 rounded-3xl p-5">

                    <div className="max-h-[65vh] overflow-y-auto pr-2 space-y-5">

                        {cart.map((item) => (

                            <div
                                key={item.id}
                                className="flex gap-4 border-b border-gray-200 pb-5"
                            >

                                {/* Product Image */}

                                <img
                                    src={item.thumbnail}
                                    alt={item.title}
                                    className="w-28 h-28 object-contain bg-gray-100 rounded-xl"
                                />

                                {/* Product Details */}

                                <div className="flex-1 text-cyan-500">

                                    <div className="flex justify-between">

                                        <h2 className="font-semibold text-lg">
                                            Brand :   {item.title}
                                        </h2>

                                        <button className="text-red-500 cursor-pointer hover:scale-110"
                                            onClick={() => HandleEdit(item.id)}
                                        >
                                            <Trash2 size={20} />
                                        </button>

                                    </div>

                                    <h2 className="text-xl font-bold mt-3">
                                        Prodcut : {item.category}
                                    </h2>

                                    <h2 className="text-xl font-bold mt-3">
                                        ₹{item.price}
                                    </h2>

                                    Quantity : {item.stock}

                                    <div className="flex justify-end mt-2">

                                        <div className="flex items-center gap-5 bg-gray-100 rounded-full px-4 py-2">

                                            <button className='cursor-pointer hover:scale-110'>
                                                <Minus size={16} />
                                            </button>

                                            <button className='cursor-pointer hover:scale-110'>
                                                <Plus size={16} />
                                            </button>

                                        </div>

                                    </div>

                                </div>

                            </div>

                        ))}

                        {cart.length === 0 && (
                            <div className="text-center py-16 text-gray-400">
                                Your Cart is Empty!
                            </div>
                        )}

                    </div>

                </div>

                {/* RIGHT - Order Summary */}


                <div className="lg:col-span-2">

                    <div className="border border-gray-200 rounded-3xl p-5 sticky top-5">

                        <h2 className="text-2xl font-bold mb-6">
                            Order Summary
                        </h2>



                        <div className="flex justify-between mb-5 text-gray-500">
                            <span>Subtotal</span>
                            <span className="text-black font-semibold">
                                ₹{subtotal.toFixed(2)}
                            </span>
                        </div>



                        <div className="flex justify-between mb-5 text-gray-500">
                            <span>Delivery Fee</span>
                            <span className="text-black font-semibold">
                                ₹{cart.length ? delivery : 0}
                            </span>
                        </div>

                        <hr className="my-5" />



                        <div className="flex justify-between text-xl font-bold">
                            <span>Total</span>
                            <span>₹{cart.length ? total.toFixed(2) : "0.00"}</span>
                        </div>

                    </div>




                    {/* Checkout */}

                    <Link to={'/home'}>
                        <button className="w-full bg-black text-white rounded-full py-4 mt-6 flex justify-center items-center gap-3 hover:bg-gray-800 transition hover:scale-95 cursor-pointer">

                            Go to Checkout
                            <ArrowRight size={20} />

                        </button>
                    </Link>
                </div>

            </div>

        </div>
    )
}

export default Cart

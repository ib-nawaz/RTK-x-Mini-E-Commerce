import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { useDispatch, useSelector } from 'react-redux'
import { addProducts } from '../Slice/slice'
import { toast } from "react-hot-toast"

const Home = () => {

    const [product, setproducts] = useState([])
    const [loading, setloading] = useState(false)

    function fetchProducts() {
        setloading(true)
        axios.get("https://dummyjson.com/products")
            .then((response) => {
                // console.log(response.data.products)
                setproducts(response.data.products)
            })
            .catch((err) => {
                console.log(err)
            })
            .finally(() => {
                setloading(false)
                console.log("Api Done")
            })
    }

    const dispatch = useDispatch()
    const show = useSelector((state) => state.product.inProducts)

    function HandleAddCart(id, thumbnail, title, category, price, stock) {

        let alreadyInCart = show.filter((isItem) => (
            isItem.id === id
        ))

        if (alreadyInCart.length > 0) {
            toast.error("Already in Cart")
        }
        else {
            dispatch(addProducts({
                id, thumbnail, title, category, price, stock, quantity: 1
            }))

            toast.success("Product added to Cart")
        }
    }

    useEffect(() => {
        fetchProducts()
    }, [])

    return (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 px-4 py-6 max-w-7xl mx-auto">
            {loading ? (
                <div className="col-span-full w-full min-h-[70vh] flex justify-center items-center">
                    <div className="w-14 h-14 border-4 border-gray-300 border-t-blue-600 rounded-full animate-spin"></div>
                </div>
            ) :

                (product.map((item) => (
                    <div key={item.id} className="bg-white border border-gray-200 rounded-2xl p-4 shadow-sm flex flex-col hover:-translate-y-1 hover:shadow-xl hover:border-amber-300 transition-all duration-300">

                        <img
                            src={item.thumbnail}
                            alt={item.title}
                            className="w-full h-44 object-contain bg-gray-100 rounded-xl p-2 hover:scale-105 transition-transform duration-300"
                        />

                        <h2 className="font-semibold text-gray-800 mt-3 line-clamp-1">Product : {item.title}</h2>

                        <p className="text-xl font-bold text-blue-600 mt-1">Price : ${item.price}</p>

                        <p className="text-xs uppercase tracking-wide text-gray-500 mt-1">Category : {item.category}</p>

                        <p className="text-sm text-amber-500 font-medium mt-1">Rating : {item.rating}</p>
                        <p className="text-sm text-green-600 font-medium">Stock : {item.stock}</p>
                        <p className="text-sm text-gray-500 line-clamp-1">Tags : {item.tags}</p>

                        <br></br>

                        <button className="mt-auto pt-2 bg-blue-600 flex justify-center cursor-pointer hover:scale-105 hover:bg-blue-700 transition text-white px-4 py-2 rounded-lg"
                            onClick={() => HandleAddCart(item.id, item.thumbnail, item.title, item.category, item.price, item.stock)}
                        >

                            Add to Cart
                        </button>

                    </div>)
                ))}
        </div>
    )
}

export default Home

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
                console.log(response.data.products)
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

    function HandleAddCart(id, thumbnail, title, category, price, stock) {
        dispatch(addProducts({

            id, thumbnail, title, category, price, stock
        }))
        toast.success("Product added to Cart")
    }

    const show = useSelector((state) => state.product.inProducts)
    console.log(show)


    useEffect(() => {
        fetchProducts()
    }, [])

    return (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-5  mr-3 mt-3  ">
            {loading ? (
                <div className="w-full min-h-[70vh] flex justify-center items-center">
                    <div className="w-14 h-14 border-4 border-gray-300 border-t-blue-600 rounded-full animate-spin"></div>
                </div>
            ) :

                (product.map((item) => (
                    <div key={item.id} className="border rounded-xl p-3 hover:scale-95 hover:border-amber-300">

                        <img
                            src={item.thumbnail}
                            alt={item.title}
                            className="w-full h-40 object-contain"
                        />

                        <h2 className="font-semibold">Product : {item.title}</h2>

                        <p>Price : ₹{item.price}</p>



                        <p>Category : {item.category}</p>

                        <p className="text-sm">Rating : {item.rating}</p>
                        <p className="text-sm">Stock : {item.stock}</p>
                        <p className="text-sm">Tags : {item.tags}</p>

                        {/* <p className="text-sm">About the Product{item.description}</p> */}

                        <button className="bg-blue-600 flex justify-center cursor-pointer hover:scale-110 text-white px-4 py-2 rounded-lg mt-2"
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



import { useEffect, useState } from 'react'
import Navbar from './pages/Navbar'
import Footer from './pages/Footer'
import Home from './pages/Home'
import ScrollToTop from './pages/ScrollToTop'
import Cart from './pages/Cart'
import { RouterProvider, createBrowserRouter, Outlet } from 'react-router-dom'
import { settleProduct } from './Slice/slice'
import { useDispatch, useSelector } from 'react-redux'
import { Toaster } from 'react-hot-toast'

function App() {

  const [loaded, setLoaded] = useState(false)

  const dispatch = useDispatch()

  const inProducts = useSelector((state) => state.product.inProducts)

  useEffect(() => {
    const getProduct = JSON.parse(localStorage.getItem("Products"))

    if (getProduct && getProduct.length > 0) {
      dispatch(settleProduct(getProduct))
    }

    setLoaded(true)
  }, [])

  useEffect(() => {
    if (loaded) {
      localStorage.setItem("Products", JSON.stringify(inProducts))
    }
  }, [inProducts, loaded])


  function Layout() {
    return (
      <div className='bg-lime-50 transition-all duration-300 '>
        <Toaster />
        <ScrollToTop />
        <Navbar />
        <Outlet />
        <Footer />
      </div>
    )
  }

  const router = createBrowserRouter([
    {
      element: <Layout />,
      children: [
        {
          path: '/',
          element: <Home />
        },
        {
          path: '/home',
          element: <Home />
        },
        {
          path: '/cart',
          element: <Cart />
        },
      ]
    }
  ])

  return (
    <>
      <RouterProvider router={router} />
    </>
  )
}

export default App

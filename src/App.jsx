import { useState } from 'react'
import Navbar from './pages/Navbar'
import Footer from './pages/Footer'
import Home from './pages/Home'
import ScrollToTop from './pages/ScrollToTop'
import Cart from './pages/Cart'
import { RouterProvider, createBrowserRouter, Outlet } from 'react-router-dom'



function App() {

  function Layout() {
    return (
      <div className='bg-lime-200 transition-all duration-300 '>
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



import React from 'react'
import { NavLink } from 'react-router-dom'
import { useLocation } from 'react-router-dom'
import { useSelector } from 'react-redux'


const Navbar = () => {

  const { pathname } = useLocation()

  const showLengthCart = useSelector((state) => state.product.inProducts)

  return (
    <div className='bg-yellow-200 w-full min-h-[10vh] flex flex-wrap sm:flex-nowrap items-center justify-between px-3 sm:px-6 lg:px-10 gap-2 sm:gap-4 fixed top-0 left-0 z-[99]'>

      <h1 className='text-xl sm:text-2xl text-fuchsia-500 flex items-center justify-center whitespace-nowrap'>
        My E-Commerce
      </h1>

      <div className='flex items-center gap-8 sm:gap-20'>

        <NavLink to={'/home'}
          className={() =>
            `text-lime-500 h-10 sm:h-[7vh] hover:scale-90 flex justify-center items-center px-3 sm:px-4 rounded-2xl whitespace-nowrap ${pathname === '/' || pathname === '/home'
              ? "bg-red-300"
              : "bg-rose-50"}`
          }
        >
          Home
        </NavLink>

        <div className="flex items-center gap-1">

          <NavLink to={'/cart'}
            className={(e) =>
              `text-lime-500 h-10 sm:h-[7vh] hover:scale-90 flex justify-center relative items-center px-3 sm:px-4 rounded-2xl whitespace-nowrap ${e.isActive ? "bg-red-300" : "bg-rose-50"
              }`
            }
          >
            Cart
          </NavLink>

          <div className='min-w-5 h-5 sm:min-w-6 sm:h-6 px-1 -mt-3 flex justify-center items-center rounded-full bg-red-600 text-white text-xs sm:text-sm font-bold'>
            {showLengthCart.length}
          </div>

        </div>
      </div>
    </div>
  )
}

export default Navbar

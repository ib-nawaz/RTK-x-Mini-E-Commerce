import React from 'react'
import { NavLink } from 'react-router-dom'
import { useLocation } from 'react-router-dom'

const Navbar = () => {

  const { pathname } = useLocation()

  return (
    <div className='bg-yellow-200 w-full h-[10vh] flex gap-x-25'>
      <h1 className='text-2xl text-fuchsia-500 ml-[3vw] w-[50vw] justify-center flex items-center'>
        My E-Commerce
      </h1>

      <NavLink to={'/home'}
        className={() =>
          `text-lime-500 h-[7vh] mt-2 hover:scale-90 flex justify-center items-center p-2.5 rounded-2xl  ${pathname === '/' || pathname === '/home'
            ? "bg-red-300"
            : "bg-rose-50"}`
        }
      >
        Home</NavLink>


      <NavLink to={'/cart'}
        className={(e) =>
          `text-lime-500 h-[7vh] mt-2 hover:scale-90  flex justify-center items-center p-4.5 rounded-2xl ${e.isActive ? "bg-red-300" : "bg-rose-50"
          }`
        }
      >
        Cart</NavLink>
    </div >
  )
}

export default Navbar

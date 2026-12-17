import React from 'react'
import { FaShoppingBag } from "react-icons/fa";
import { FaGithub } from "react-icons/fa";
import { Link } from 'react-router-dom'
import { FaRegHeart } from "react-icons/fa";
import { FaMailBulk } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-gradient-to-r from-yellow-100 via-pink-100 to-purple-100 mt-12 border-t border-pink-200">

      <div className="max-w-7xl mx-auto px-5 py-10">

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">

          {/* Logo */}

          <div>
            <h1 className="text-2xl font-bold text-fuchsia-600 flex items-center gap-2">
              <FaShoppingBag size={25} />
              My E-Commerce
            </h1>

            <p className="text-gray-600 mt-3 text-sm leading-6 max-w-xs">
              Shop your favourite products with happiness.
              Find something special for yourself!
            </p>
          </div>


          {/* Quick Links */}

          <div>
            <h2 className="text-lg font-bold text-gray-800 mb-4">
              Quick Links
            </h2>

            <div className="flex flex-col gap-2 text-gray-600 text-sm">

              <Link to="/" className="hover:text-fuchsia-600 transition">
                Home
              </Link>

              <Link to="/cart" className="hover:text-fuchsia-600 transition">
                My Cart
              </Link>

            </div>
          </div>


          {/* Contact */}

          <div>
            <h2 className="text-lg font-bold text-gray-800 mb-4">
              Stay Connected
            </h2>

            <p className="text-sm text-gray-600 flex items-center gap-2">
              <FaMailBulk  size={17} />
              support@my-ecommerce.com
            </p>

            <div className="flex gap-4 mt-4">

              <a href="#" className="text-gray-600 hover:text-fuchsia-600 transition hover:scale-125">
                < FaInstagram size={22} />
              </a>

              <a href="#" className="text-gray-600 hover:text-fuchsia-600 transition hover:scale-125">
                <FaGithub size={22} />
              </a>

            </div>
          </div>

        </div>

        <div className="border-t border-pink-200 mt-9 pt-5 flex flex-col sm:flex-row justify-between items-center gap-3 text-sm text-gray-600">

          <p>
            © {new Date().getFullYear()} My E-Commerce. All Rights Reserved.
          </p>

          <p className="flex items-center gap-1">
            Made with<FaRegHeart size={15} className="text-red-500 fill-red-500" /> Love
          </p>

        </div>

      </div>

    </footer>
  )
}

export default Footer
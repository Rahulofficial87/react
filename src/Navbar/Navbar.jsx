import React from 'react'
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <div>
       {/* Navbar */}
      <nav className="bg-red-300 p-3 flex items-center justify-between shadow-2xl sticky top-0 z-10">
        <h1 className="text-2xl font-bold">Dahlia</h1>

        <svg
          className="w-6 h-6 md:hidden"
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth="1.5"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
          />
        </svg>
  

<ul className="gap-5 text-gray-600 hidden md:flex">
  <li>
    <Link className="hover:underline hover:text-black" to="/">
      Home
    </Link>
  </li>
  <li>
    <Link className="hover:underline hover:text-black" to="/product">
      Product
    </Link>
  </li>
  <li>
    <Link className="hover:underline hover:text-black" to="/contact">
      Contact
    </Link>
  </li>
</ul> 

      </nav>

    </div>
  )
}

export default Navbar

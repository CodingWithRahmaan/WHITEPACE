import React, { useState } from 'react'
import Logo from '../assets/Logo.png'

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <nav className="w-full bg-[#043873] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-[80px] md:h-[90px]">
          {/* Logo */}
          <div className="flex items-center flex-shrink-0">
            <img src={Logo} alt="Whitepace Logo" className="h-9 md:h-10 w-auto" />
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center justify-center flex-1">
            <ul className="flex items-center space-x-4 sm:space-x-6 lg:space-x-10 text-xs sm:text-sm md:text-base lg:text-lg">
              <li className="hover:opacity-80 cursor-pointer transition-opacity">Products</li>
              <li className="hover:opacity-80 cursor-pointer transition-opacity">Solution</li>
              <li className="hover:opacity-80 cursor-pointer transition-opacity">Resources</li>
              <li className="hover:opacity-80 cursor-pointer transition-opacity">Pricing</li>
            </ul>
          </div>

          {/* Buttons (reduced size & responsive font) */}
          <div className="hidden md:flex items-center space-x-2 lg:space-x-3">
            <button
              className="px-3 sm:px-3.5 md:px-4 py-1 sm:py-1.5 md:py-2 bg-[#FFE492] text-[#043873] rounded hover:bg-[#FFD24C] transition-colors whitespace-nowrap text-xs sm:text-sm md:text-sm font-medium"
            >
              Login
            </button>

            <button
              className="px-3 sm:px-3.5 md:px-4 py-1 sm:py-1.5 md:py-2 bg-[#4F9CF9] text-white rounded hover:bg-[#3B82F6] transition-colors flex items-center gap-1 sm:gap-2 whitespace-nowrap text-xs sm:text-sm md:text-sm font-medium"
            >
              <span className="whitespace-nowrap">Try Whitepace free</span>
              <i className="fa-solid fa-arrow-right" />
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="p-2 rounded-md hover:bg-[#4F9CF9] transition-colors"
            >
              <svg
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                {isMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden pb-4">
            <ul className="flex flex-col space-y-4 text-sm sm:text-base">
              <li className="hover:opacity-80 cursor-pointer transition-opacity px-4">Products</li>
              <li className="hover:opacity-80 cursor-pointer transition-opacity px-4">Solution</li>
              <li className="hover:opacity-80 cursor-pointer transition-opacity px-4">Resources</li>
              <li className="hover:opacity-80 cursor-pointer transition-opacity px-4">Pricing</li>
            </ul>
            <div className="mt-4 space-y-2 px-4">
              <button className="w-full py-3 bg-[#FFE492] text-[#043873] rounded hover:bg-[#FFD24C] transition-colors text-sm sm:text-base">
                Login
              </button>
              <button className="w-full py-3 bg-[#4F9CF9] text-white rounded hover:bg-[#3B82F6] transition-colors flex items-center justify-center gap-2 text-sm sm:text-base">
                Try Whitepace free
                <i className="fa-solid fa-arrow-right"></i>
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}

export default Navbar

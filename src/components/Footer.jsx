import React from 'react';
import Logo from '../assets/Logo.png';

const Footer = () => {
  return (
    <footer className="bg-[#043873] text-white py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Section */}
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-2xl sm:text-3xl font-bold mb-3">Try Whitepace today</h2>
          <p className="text-gray-300 mb-4 text-sm sm:text-base">
            Get started for free.<br className="hidden sm:block" />
            Add your whole team as your needs grow.
          </p>
          <button className="bg-[#4F9CF9] text-white px-6 py-3 rounded-lg hover:bg-[#3B82F6] transition-colors mb-6 sm:mb-8 text-sm sm:text-base">
            Try it free →
          </button>
          <p className="text-gray-300 text-sm sm:text-base">On a big team? Contact sales</p>
          
          <div className="flex justify-center gap-4 sm:gap-6 mt-4">
            <img src="/apple.svg" alt="Apple" className="h-5 sm:h-6 brightness-0 invert" />
            <img src="/windows.svg" alt="Windows" className="h-5 sm:h-6 brightness-0 invert" />
            <img src="/android.svg" alt="Android" className="h-5 sm:h-6 brightness-0 invert" />
          </div>
        </div>

        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-5 gap-6 sm:gap-8 pb-8 border-b border-blue-800 text-center lg:text-left">
          {/* Logo Column */}
          <div className="col-span-1 sm:col-span-3 lg:col-span-2 flex flex-col items-center lg:items-start">
            <div className="flex items-center mb-4">
              <img src={Logo} alt="Whitepace" className="h-8 sm:h-10" />
            </div>
            <p className="text-gray-300 text-sm sm:text-base mb-4 max-w-md">
              whitepace was created for the new ways we live and work. We make beautifully designed around the world.
            </p>
          </div>

          {/* Product Column */}
          <div className="col-span-1">
            <h3 className="font-bold mb-3 sm:mb-4 text-sm sm:text-base">Product</h3>
            <ul className="space-y-2 sm:space-y-3 text-gray-300 text-sm sm:text-base">
              <li className="hover:text-white cursor-pointer">Overview</li>
              <li className="hover:text-white cursor-pointer">Pricing</li>
              <li className="hover:text-white cursor-pointer">Customer stories</li>
            </ul>
          </div>

          {/* Resources Column */}
          <div className="col-span-1">
            <h3 className="font-bold mb-3 sm:mb-4 text-sm sm:text-base">Resources</h3>
            <ul className="space-y-2 sm:space-y-3 text-gray-300 text-sm sm:text-base">
              <li className="hover:text-white cursor-pointer">Blog</li>
              <li className="hover:text-white cursor-pointer">Guides & tutorials</li>
              <li className="hover:text-white cursor-pointer">Help center</li>
            </ul>
          </div>

          {/* Company Column */}
          <div className="col-span-1">
            <h3 className="font-bold mb-3 sm:mb-4 text-sm sm:text-base">Company</h3>
            <ul className="space-y-2 sm:space-y-3 text-gray-300 text-sm sm:text-base">
              <li className="hover:text-white cursor-pointer">About us</li>
              <li className="hover:text-white cursor-pointer">Careers</li>
              <li className="hover:text-white cursor-pointer">Media kit</li>
            </ul>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="flex flex-col sm:flex-row justify-center sm:justify-between items-center pt-6 sm:pt-8 space-y-4 sm:space-y-0">
          <div className="text-gray-400 text-xs sm:text-sm order-2 sm:order-1">
            © 2025 Whitepace LLC. All rights reserved.
          </div>
          <div className="flex flex-wrap justify-center gap-4 order-1 sm:order-2">
            <span className="text-gray-400 text-xs sm:text-sm hover:text-white cursor-pointer">Terms & Privacy</span>
            <span className="text-gray-400 text-xs sm:text-sm hover:text-white cursor-pointer">Security</span>
            <span className="text-gray-400 text-xs sm:text-sm hover:text-white cursor-pointer">Status</span>
            <span className="text-gray-400 text-xs sm:text-sm hover:text-white cursor-pointer">Mobile App</span>
            <div className="flex gap-4 w-full sm:w-auto justify-center mt-4 sm:mt-0">
              <a href="#" className="text-gray-400 hover:text-white">
                <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
              </a>
              {/* Other social icons... */}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
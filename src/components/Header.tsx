import React from 'react';

import {  ShoppingCart, Headphones } from 'lucide-react';

const Header = () => {
  return (
    <header className="bg-black text-white py-4 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <Headphones className="w-8 h-8 text-blue-400" />
            <span className="text-2xl font-bold">SoundWave</span>
          </div>
          
          <nav className="hidden md:flex space-x-8">
            <a href="#" className="text-gray-300 hover:text-white transition-colors">Products</a>
            <a href="#" className="text-gray-300 hover:text-white transition-colors">Support</a>
            <a href="#" className="text-gray-300 hover:text-white transition-colors">About</a>
          </nav>
          
          <div className="flex items-center space-x-4">
            <button className="relative">
              <ShoppingCart className="w-6 h-6" />
              <span className="absolute -top-2 -right-2 bg-blue-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">0</span>
            </button>
            <button className="bg-blue-500 px-4 py-2 rounded-lg hover:bg-blue-600 transition-colors">
              Sign In
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};
export default Header;
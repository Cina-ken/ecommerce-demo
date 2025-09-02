"use client";
import React, { useState } from 'react';
import Image from 'next/image';
import { Star, ShoppingCart, Heart, Share2, Shield, Truck, RotateCcw, Headphones, Volume2, Battery, Bluetooth, Plus, Minus, Play, ChevronLeft, ChevronRight } from 'lucide-react';
import Header from './Header';
import ProductGallery from './ProductGallery';
import ProductInfo from './ProductInfo';
import Reviews from './Reviews';
import RelatedProducts from './RelatedProducts';


const EcommerceProductPage = () => {
  const [activeImage, setActiveImage] = useState(0);
  
  const productImages = [
    "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1484704849700-f032a568e944?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1583394838336-acd977736f90?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1487215078519-e21cc028cb29?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
  ];

  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid lg:grid-cols-2 gap-12">
          <ProductGallery 
            images={productImages} 
            activeImage={activeImage} 
            setActiveImage={setActiveImage} 
          />
          <ProductInfo />
        </div>
      </main>

      <Reviews />
      <RelatedProducts />
      
      <footer className="bg-black text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <Headphones className="w-8 h-8 text-blue-400" />
                <span className="text-2xl font-bold">SoundWave</span>
              </div>
              <p className="text-gray-400">Premium audio experiences for music lovers worldwide.</p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Products</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white">Headphones</a></li>
                <li><a href="#" className="hover:text-white">Earbuds</a></li>
                <li><a href="#" className="hover:text-white">Speakers</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Support</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white">Help Center</a></li>
                <li><a href="#" className="hover:text-white">Warranty</a></li>
                <li><a href="#" className="hover:text-white">Returns</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white">About Us</a></li>
                <li><a href="#" className="hover:text-white">Careers</a></li>
                <li><a href="#" className="hover:text-white">Contact</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2024 SoundWave. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default EcommerceProductPage;
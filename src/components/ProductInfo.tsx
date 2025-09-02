"use client";
import React, { useState } from 'react';
import { Star, ShoppingCart,  Share2, Shield, Truck, RotateCcw, Volume2, Battery, Bluetooth, Plus, Minus,  } from 'lucide-react';

const ProductInfo = () => {
  const [quantity, setQuantity] = useState(1);
  const [selectedColor, setSelectedColor] = useState('black');
  const [isAddedToCart, setIsAddedToCart] = useState(false);

  const colors = [
    { id: 'black', name: 'Midnight Black', hex: '#000000' },
    { id: 'white', name: 'Pearl White', hex: '#FFFFFF' },
    { id: 'blue', name: 'Ocean Blue', hex: '#3B82F6' }
  ];

  const features = [
    { icon: Volume2, label: 'Hi-Res Audio', description: '40kHz frequency response' },
    { icon: Battery, label: '30H Battery', description: 'With ANC enabled' },
    { icon: Bluetooth, label: 'Bluetooth 5.3', description: 'Low latency connection' },
    { icon: Shield, label: 'Active ANC', description: 'Up to 35dB reduction' }
  ];

  const handleAddToCart = () => {
    setIsAddedToCart(true);
    setTimeout(() => setIsAddedToCart(false), 2000);
  };

  return (
    <div className="space-y-8">
      <div>
        <div className="flex items-center space-x-2 mb-2">
          <div className="flex text-yellow-400">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-5 h-5 fill-current" />
            ))}
          </div>
          <span className="text-gray-600">(2,847 reviews)</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
          SoundWave Pro Wireless Headphones
        </h1>
        <p className="text-gray-600 text-lg leading-relaxed mb-6">
          Experience studio-quality sound with industry-leading noise cancellation. 
          Perfect for music lovers, professionals, and travelers who demand the best audio experience.
        </p>
        
        <div className="flex items-center space-x-4 mb-6">
          <span className="text-3xl font-bold text-gray-900">$299</span>
          <span className="text-xl text-gray-500 line-through">$399</span>
          <span className="bg-red-500 text-white px-3 py-1 rounded-full text-sm font-semibold">25% OFF</span>
        </div>
      </div>

      <div className="space-y-6">
        <div>
          <h3 className="text-lg font-semibold text-gray-900 mb-3">Color</h3>
          <div className="flex space-x-3">
            {colors.map((color) => (
              <button
                key={color.id}
                onClick={() => setSelectedColor(color.id)}
                className={`w-12 h-12 rounded-full border-2 flex items-center justify-center ${
                  selectedColor === color.id ? 'border-blue-500 ring-2 ring-blue-200' : 'border-gray-300'
                }`}
                style={{ backgroundColor: color.hex }}
              >
                {color.id === 'white' && <div className="w-8 h-8 rounded-full border border-gray-200"></div>}
              </button>
            ))}
          </div>
          <p className="text-sm text-gray-600 mt-2">{colors.find(c => c.id === selectedColor)?.name}</p>
        </div>

        <div>
          <h3 className="text-lg font-semibold text-gray-900 mb-3">Quantity</h3>
          <div className="flex items-center space-x-4">
            <div className="flex items-center border border-gray-300 rounded-lg">
              <button 
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="p-3 hover:bg-gray-100 transition-colors"
              >
                <Minus className="w-4 h-4" />
              </button>
              <span className="px-4 py-2 min-w-[3rem] text-center">{quantity}</span>
              <button 
                onClick={() => setQuantity(quantity + 1)}
                className="p-3 hover:bg-gray-100 transition-colors"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>
            <span className="text-gray-600">In stock (47 items)</span>
          </div>
        </div>

        <div className="flex space-x-4">
          <button 
            onClick={handleAddToCart}
            className={`flex-1 flex items-center justify-center space-x-2 py-4 px-6 rounded-xl font-semibold text-lg transition-all ${
              isAddedToCart 
                ? 'bg-green-500 text-white' 
                : 'bg-blue-600 text-white hover:bg-blue-700'
            }`}
          >
            <ShoppingCart className="w-5 h-5" />
            <span>{isAddedToCart ? 'Added to Cart!' : 'Add to Cart'}</span>
          </button>
          <button className="p-4 border border-gray-300 rounded-xl hover:bg-gray-50 transition-colors">
            <Share2 className="w-5 h-5" />
          </button>
        </div>

        <div className="grid grid-cols-3 gap-4 pt-4 border-t border-gray-200">
          <div className="flex items-center space-x-2 text-sm text-gray-600">
            <Truck className="w-5 h-5" />
            <span>Free shipping</span>
          </div>
          <div className="flex items-center space-x-2 text-sm text-gray-600">
            <RotateCcw className="w-5 h-5" />
            <span>30-day returns</span>
          </div>
          <div className="flex items-center space-x-2 text-sm text-gray-600">
            <Shield className="w-5 h-5" />
            <span>2-year warranty</span>
          </div>
        </div>
      </div>

      <div className="bg-gray-50 p-6 rounded-xl">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Key Features</h3>
        <div className="grid grid-cols-2 gap-4">
          {features.map((feature, index) => (
            <div key={index} className="flex items-start space-x-3">
              <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <feature.icon className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <h4 className="font-semibold text-gray-900">{feature.label}</h4>
                <p className="text-sm text-gray-600">{feature.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
export default ProductInfo;

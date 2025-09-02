import React from 'react';
import Image from 'next/image';
import {  Heart } from 'lucide-react';

type ProductGalleryProps = {
  images: string[];
  activeImage: number;
  setActiveImage: (index: number) => void;
};

const ProductGallery: React.FC<ProductGalleryProps> = ({ images, activeImage, setActiveImage }) => {
  return (
    <div className="space-y-4">
      <div className="aspect-square bg-gray-100 rounded-2xl overflow-hidden relative group">
        <Image
          src={images[activeImage]}
          alt="SoundWave Pro Headphones"
          width={600}
          height={600}
          className="w-full h-full object-cover"
        />
        <button className="absolute top-4 right-4 w-10 h-10 bg-white/80 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white transition-colors">
          <Heart className="w-5 h-5 text-gray-600" />
        </button>
      </div>
      
      <div className="grid grid-cols-4 gap-3">
  {images.map((image: string, index: number) => (
          <button
            key={index}
            onClick={() => setActiveImage(index)}
            className={`aspect-square bg-gray-100 rounded-lg overflow-hidden border-2 transition-all ${
              activeImage === index ? 'border-blue-500' : 'border-transparent hover:border-gray-300'
            }`}
          >
            <Image
              src={image}
              alt={`Product view ${index + 1}`}
              width={150}
              height={150}
              className="w-full h-full object-cover"
            />
          </button>
        ))}
      </div>
    </div>
  );
};
export default ProductGallery;

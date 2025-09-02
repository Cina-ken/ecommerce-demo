import React from 'react';
import Image from 'next/image';
import { Star } from 'lucide-react';
const Reviews = () => {
  const reviews = [
    {
      name: "Alex Chen",
      rating: 5,
      date: "2 weeks ago",
      verified: true,
      review: "Absolutely incredible sound quality! The noise cancellation is phenomenal - I can't hear anything when it's on. Perfect for long flights and daily commutes.",
      avatar: "https://ui-avatars.com/api/?name=Alex+Chen&background=3B82F6&color=fff"
    },
    {
      name: "Sarah Johnson",
      rating: 5,
      date: "1 month ago",
      verified: true,
      review: "Best headphones I've ever owned. The battery life is amazing and they're so comfortable I forget I'm wearing them. Worth every penny!",
      avatar: "https://ui-avatars.com/api/?name=Sarah+Johnson&background=10B981&color=fff"
    },
    {
      name: "Mike Rodriguez",
      rating: 4,
      date: "3 weeks ago",
      verified: true,
      review: "Great build quality and sound. Only minor complaint is they can get a bit warm during long sessions, but overall very satisfied.",
      avatar: "https://ui-avatars.com/api/?name=Mike+Rodriguez&background=F59E0B&color=fff"
    }
  ];

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">What Our Customers Say</h2>
          <div className="flex items-center justify-center space-x-2 mb-2">
            <div className="flex text-yellow-400">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-6 h-6 fill-current" />
              ))}
            </div>
            <span className="text-xl font-semibold text-gray-900">4.9</span>
            <span className="text-gray-600">(2,847 reviews)</span>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {reviews.map((review, index) => (
            <div key={index} className="bg-gray-50 p-6 rounded-xl">
              <div className="flex items-center mb-4">
                <Image
                  src={review.avatar}
                  alt={review.name}
                  width={48}
                  height={48}
                  className="w-12 h-12 rounded-full mr-4"
                  unoptimized
                />
                <div>
                  <h4 className="font-semibold text-gray-900">{review.name}</h4>
                  <div className="flex items-center space-x-2">
                    <div className="flex text-yellow-400">
                      {[...Array(review.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-current" />
                      ))}
                    </div>
                    {review.verified && (
                      <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded">Verified</span>
                    )}
                  </div>
                </div>
              </div>
              <p className="text-gray-700 leading-relaxed mb-2">{review.review}</p>
              <p className="text-sm text-gray-500">{review.date}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
export default Reviews;
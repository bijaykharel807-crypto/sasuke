import React from 'react';
// 1. Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';

// 2. Import Swiper modules
import { Navigation, Pagination, Autoplay } from 'swiper/modules';

// 3. Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

// Sample Trending Data for 2025
const products = [
  {
    id: 1,
    name: "Smart Sleep Mask",
    category: "Wellness",
    price: "$49.99",
    image: "https://m.media-amazon.com/images/I/71slGvihrxL._AC_SL1500_.jpg",
    badge: "Hot",
  },
  {
    id: 2,
    name: "Snail Mucin Serum",
    category: "Skincare",
    price: "$24.50",
    image: "https://m.media-amazon.com/images/I/71OOBP8HQuL._AC_SL1500_.jpg",
    badge: "Viral",
  },
  {
    id: 3,
    name: "Solar Bike Computer",
    category: "Cycling",
    price: "$89.00",
    image: "https://tse3.mm.bing.net/th/id/OIP.s5Qkl-LsUBilmgt7VFSq3AHaJj?cb=ucfimg2&ucfimg=1&rs=1&pid=ImgDetMain&o=7&rm=3",
    badge: "New",
  },
  {
    id: 4,
    name: "Rucking Weight Vest",
    category: "Fitness",
    price: "$65.00",
    image: "https://tse1.mm.bing.net/th/id/OIP.EbYK5ftHnb6vN0uCE8NMpwHaGM?cb=ucfimg2&ucfimg=1&rs=1&pid=ImgDetMain&o=7&rm=3",
    badge: "Trending",
  },
  {
    id: 5,
    name: "Smart Water Bottle",
    category: "Lifestyle",
    price: "$35.00",
    image: "https://tse1.mm.bing.net/th/id/OIP.lOVTSZHhWkVAwORrTl6nigHaEO?cb=ucfimg2&ucfimg=1&rs=1&pid=ImgDetMain&o=7&rm=3",
    badge: "Eco",
  },
  {
    id: 6,
    title: "Apex Gaming Mouse",
    category: "Electronics",
    price: "$79.99",
    rating: 4.8,
    reviews: 1800,
      image: "https://tse1.mm.bing.net/th/id/OIP.PFuYNS6IXFralV4f9b2YLQHaHa?cb=ucfimg2&ucfimg=1&rs=1&pid=ImgDetMain&o=7&rm=3", 
    },
    {
      id: 7,
      title: "Velocity Cycling Jersey",
      category: "Apparel",
      price: "$95.00",
      rating: 4.9,
      reviews: 750,
      image: "https://tse3.mm.bing.net/th/id/OIP.LnoV5kVqVSYWWdWax4f_VgHaHa?cb=ucfimg2&ucfimg=1&rs=1&pid=ImgDetMain&o=7&rm=3", 
    },
    {
      id: 8,
      title: "Horizon Drone 4K",
      category: "Tech",
      price: "$499.00",
      rating: 4.7,
      reviews: 980,
      image: "https://tse4.mm.bing.net/th/id/OIP.qb5869BraXrkcPYVI8n_IQHaF7?cb=ucfimg2&ucfimg=1&rs=1&pid=ImgDetMain&o=7&rm=3", 
    },
    {
      id: 9,
      title: "Evergreen Potted Plant",
      category: "Home Goods",
      price: "$40.00",
      rating: 4.9,
      reviews: 1300,
      image: "https://images.unsplash.com/photo-1487700160041-babef9c3cb55?q=80&w=2052&auto=format&fit=crop",
  },
];

export default function TrendingSlider() {
  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="w-full max-w-6xl">
        
        <div className="text-center mb-10">
          <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
            🔥 Trending Now
          </h2>
          <p className="mt-4 text-lg text-gray-500">
            Top picks for 2025 everyone is talking about.
          </p>
        </div>

        
        <Swiper
          modules={[Navigation, Pagination, Autoplay]}
          spaceBetween={24}
          slidesPerView={1}
          navigation
          pagination={{ clickable: true }}
          autoplay={{ delay: 3000, disableOnInteraction: false }}
          breakpoints={{
            640: {
              slidesPerView: 2,
            },
            1024: {
              slidesPerView: 3,
            },
            1280: {
              slidesPerView: 4,
            },
          }}
          className="pb-12 !px-4" // !px-4 prevents card cutoff on sides
        >
          {products.map((product) => (
            <SwiperSlide key={product.id}>
              
          
              <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-shadow duration-300 transform hover:-translate-y-1 group h-full border border-gray-100">
                
                {/* Image Container */}
                <div className="relative overflow-hidden">
                  <span className="absolute top-3 left-3 z-10 bg-red-500 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide shadow-sm">
                    {product.badge}
                  </span>
                  
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-64 object-cover object-center group-hover:scale-105 transition-transform duration-500"
                  />
                  
                  
                  <div className="absolute inset-0 bg-black bg-opacity-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                     
                  </div>
                </div>

        
                <div className="p-6">
                  <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1">
                    {product.category}
                  </p>
                  <h3 className="text-lg font-bold text-gray-900 mb-2 truncate">
                    {product.name}
                  </h3>
                  <div className="flex items-center justify-between mt-4">
                    <span className="text-xl font-bold text-emerald-600">
                      {product.price}
                    </span>
                    <button className="bg-gray-900 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-gray-700 transition-colors focus:ring-2 focus:ring-offset-2 focus:ring-gray-900">
                      Add to Cart
                    </button>
                  </div>
                </div>
              </div>
              
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
}
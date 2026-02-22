import React from 'react';

const categories = [
  {
    id: 1,
    title: "Outdoor",
    image: "https://eqxngnzxcv7.exactdn.com/wp-content/uploads/V9-Ecommerce-Strategies-Outdoor-Retailers.png",
  },
  {
    id: 2,
    title: "Bags",
    image: "https://static-01.daraz.com.np/p/f1ce27cdea56f6ca2bdbcdd3c5748038.jpg",
  },
  {
    id: 3,
    title: "Electronics",
    image: "https://images.unsplash.com/photo-1498049794561-7780e7231661?q=80&w=600&auto=format&fit=crop",
  },
  {
    id: 4,
    title: "Apparel",
    image: "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?q=80&w=600&auto=format&fit=crop",
  },
  {
    id: 5,
    title: "Home Decor",
    image: "https://tse2.mm.bing.net/th/id/OIP.pOAvu0Aas-daYBS_PirSuwHaEt?cb=ucfimg2&ucfimg=1&rs=1&pid=ImgDetMain&o=7&rm=3",
  },
  {
    id: 6,
    title: "Footwear",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=600&auto=format&fit=crop",
  },
   {
    id: 7,
    title: "Footwear",
    image: "https://www.jiomart.com/images/product/original/rvujjpnmzk/world-wear-footwear-new-latest-affordable-range-of-trendy-sports-running-shoes-for-men-product-images-rvujjpnmzk-0-202407151823.jpg?im=Resize=(500,630)",
  },
  {
    id: 8,
    title: "Watches",
    image: "https://images.unsplash.com/photo-1524805444758-089113d48a6d?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: 9,
    title: "Furniture",
    image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: 10,
    title: "Sunglasses",
    image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?q=80&w=800&auto=format&fit=crop",
  },

  
  {
    id: 11,
    title: "Audio & Sound",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: 12,
    title: "Kitchenware",
    image: "https://i5.walmartimages.com/seo/EatEx-Kitchen-Utensil-Set-24-Nylon-Stainless-Steel-Utensil-Set-Non-Stick-and-Heat-Resistant-Cooking-Utensils-Set-Kitchen-Tools-Black_39b4ddd5-99a4-4326-8bd9-957ff07174ad.658924aa912732f30dae738da46c09ad.jpeg",
  },
];

export default function CategoryGrid() {
  return (
    
    <section className="bg-[#0B1120] min-h-screen py-16 px-6">
      <div className="max-w-7xl mx-auto">
        
    
        <div className="mb-10">
          <h2 className="text-white text-4xl font-bold tracking-tight mb-2">
            Shop by Category
          </h2>
          <p className="text-slate-400 text-lg font-medium">
            Explore our curated collections and find exactly what you're looking for.
          </p>
        </div>

    
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {categories.map((cat) => (
            <div 
              key={cat.id} 
              className="group relative aspect-[4/5] rounded-xl overflow-hidden cursor-pointer shadow-lg"
            >
    
              <img
                src={cat.image}
                alt={cat.title}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />

              
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

              
              <div className="absolute bottom-0 left-0 p-6">
                <h3 className="text-white text-2xl font-bold tracking-wide">
                  {cat.title}
                </h3>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
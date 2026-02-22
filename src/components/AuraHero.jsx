import React from 'react';
import { Search, User, ShoppingBag, Bot } from 'lucide-react';

const AuraHero = () => {
  return (
    <div className="relative w-full h-screen overflow-hidden font-sans">
      
      <div 
        className="absolute inset-0 w-full h-full bg-cover bg-center bg-no-repeat"
        style={{ 
          backgroundImage: "url('https://images.unsplash.com/photo-1502602898657-3e91760cbb34?q=80&w=2073&auto=format&fit=crop')",
        }}
      >
        
        <div className="absolute inset-0 bg-black/60 bg-blend-overlay"></div>
      </div>

      <nav className="relative z-10 flex items-center justify-between px-8 py-6 md:px-12">
    
        <div className="text-3xl font-bold text-white tracking-tight">
          Aura
        </div>

    
        <div className="hidden md:flex items-center space-x-8 text-gray-200 font-medium text-sm lg:text-base">
          <a href="#" className="hover:text-white transition-colors">Home</a>
          <a href="#" className="hover:text-white transition-colors">Shop</a>
          <a href="#" className="hover:text-white transition-colors">Collections</a>
          <a href="#" className="hover:text-white transition-colors">About</a>
        </div>

    
        <div className="flex items-center space-x-6 text-white">
          <button className="hover:text-gray-300 transition-colors">
            <Search size={22} />
          </button>
          <button className="hover:text-gray-300 transition-colors">
            <User size={22} />
          </button>
          <button className="relative hover:text-gray-300 transition-colors">
            <ShoppingBag size={22} />
            
            <span className="absolute -top-1 -right-1 h-2.5 w-2.5 bg-blue-500 rounded-full border-2 border-black/50"></span>
          </button>
        </div>
      </nav>

      
      <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-4 -mt-20">
        
        
        <h1 className="text-6xl md:text-8xl font-black tracking-wide mb-6">
          <span className="text-[#a855f7]">Style Meets Soul</span>
        </h1>

        <p className="text-gray-200 text-lg md:text-xl max-w-2xl mb-10 leading-relaxed font-light">
          Discover curated collections that define your unique identity. Premium quality, timeless design.
        </p>


        <button className="bg-[#4f46e5] hover:bg-[#4338ca] text-white font-bold py-4 px-10 rounded-full shadow-lg transition-all transform hover:scale-105">
          Shop New Arrivals
        </button>
      </div>

    
      <div className="absolute right-0 top-1/2 transform -translate-y-1/2 z-20">
        <button className="bg-white p-3 rounded-l-full shadow-[0_0_15px_rgba(255,255,255,0.3)] hover:bg-gray-100 transition-colors">
          
          <Bot className="text-purple-600 w-8 h-8" /> 
        </button>
      </div>

    </div>
  );
};

export default AuraHero;
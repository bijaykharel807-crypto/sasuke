import React from 'react';

export default function Newsletter() {
  return (
    <section className="bg-[#0f172a] py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        
        
        <div className="relative rounded-3xl bg-gradient-to-br from-indigo-700 via-violet-600 to-purple-700 py-16 px-6 sm:py-20 sm:px-12 text-center overflow-hidden shadow-2xl">
          
          
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-white/5 blur-3xl rounded-full opacity-20 pointer-events-none"></div>

          
          <div className="relative z-10 max-w-2xl mx-auto">
            
            
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-4">
              Join Our Newsletter
            </h2>
            
            
            <p className="text-indigo-100 text-lg sm:text-xl mb-10 font-medium">
              Stay up to date with the latest trends, new arrivals, and exclusive offers.
            </p>

            <form className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto">
              
        
              <input
                type="email"
                placeholder="Enter your email"
                required
                className="flex-1 w-full bg-white/10 border border-white/10 rounded-lg px-5 py-4 text-white placeholder-indigo-200 outline-none focus:ring-2 focus:ring-white/50 focus:bg-white/20 transition-all text-base"
              />
              
              
              <button
                type="submit"
                className="w-full sm:w-auto bg-white text-indigo-700 font-bold rounded-lg px-8 py-4 hover:bg-indigo-50 transition-colors shadow-lg active:scale-95 duration-200 whitespace-nowrap"
              >
                Subscribe
              </button>
              
            </form>

        
            <p className="text-indigo-200/60 text-xs mt-4">
              We care about your data in our <a href="#" className="underline hover:text-white">privacy policy</a>.
            </p>

          </div>
        </div>

      </div>
    </section>
  );
}
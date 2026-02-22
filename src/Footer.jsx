import React from 'react';

export default function Footer() {
  return (
    <footer className="bg-[#020617] text-white py-16 px-4 sm:px-6 lg:px-8 font-sans border-t border-slate-900">
      <div className="max-w-7xl mx-auto">
        

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-12 mb-16">
          
          
          <div className="lg:col-span-2">
            <h2 className="text-3xl font-extrabold tracking-tight text-white mb-4">
              Aura
            </h2>
            <p className="text-slate-400 text-lg max-w-xs leading-relaxed">
              Curated collections for the modern individual.
            </p>
          </div>

          
          

          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white mb-6">
              Shop
            </h3>
            <ul className="space-y-4">
              {['New Arrivals', 'Best Sellers', 'Collections', 'Sale'].map((item) => (
                <li key={item}>
                  <a href="#" className="text-slate-400 hover:text-white transition-colors text-base font-medium">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

        
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white mb-6">
              About
            </h3>
            <ul className="space-y-4">
              {['Our Story', 'Careers', 'Press'].map((item) => (
                <li key={item}>
                  <a href="#" className="text-slate-400 hover:text-white transition-colors text-base font-medium">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

    
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white mb-6">
              Support
            </h3>
            <ul className="space-y-4">
              {['Contact Us', 'FAQ', 'Shipping', 'Returns'].map((item) => (
                <li key={item}>
                  <a href="#" className="text-slate-400 hover:text-white transition-colors text-base font-medium">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

    
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white mb-6">
              Legal
            </h3>
            <ul className="space-y-4">
              {['Privacy Policy', 'Terms of Service'].map((item) => (
                <li key={item}>
                  <a href="#" className="text-slate-400 hover:text-white transition-colors text-base font-medium">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

        </div>

        
        <div className="pt-8 border-t border-slate-800">
          <p className="text-slate-500 text-base">
            &copy; 2025 Aura Inc. All rights reserved.
          </p>
        </div>

      </div>
    </footer>
  );
}
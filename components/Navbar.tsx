import React from 'react';
import { Menu, ChevronDown } from 'lucide-react';

const Navbar = () => {
  return (
    <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-gray-100 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <div className="flex-shrink-0 flex items-center gap-2 cursor-pointer">
              {/* Logo Placeholder */}
              <div className="w-8 h-8 bg-black rounded-lg flex items-center justify-center">
                 <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M12 2L2 22H22L12 2Z" fill="white"/>
                 </svg>
              </div>
              <span className="font-bold text-xl tracking-tight text-gray-900">adapty</span>
            </div>
            <div className="hidden md:ml-10 md:flex md:space-x-8">
              <button className="group inline-flex items-center text-gray-500 hover:text-gray-900 px-3 py-2 rounded-md text-sm font-medium transition-colors">
                Решения <ChevronDown className="ml-1 w-4 h-4 group-hover:text-primary transition-colors" />
              </button>
              <button className="group inline-flex items-center text-gray-500 hover:text-gray-900 px-3 py-2 rounded-md text-sm font-medium transition-colors">
                Цены <ChevronDown className="ml-1 w-4 h-4 group-hover:text-primary transition-colors" />
              </button>
              <button className="group inline-flex items-center text-gray-500 hover:text-gray-900 px-3 py-2 rounded-md text-sm font-medium transition-colors">
                Документация <ChevronDown className="ml-1 w-4 h-4 group-hover:text-primary transition-colors" />
              </button>
              <a href="#" className="text-gray-500 hover:text-gray-900 px-3 py-2 rounded-md text-sm font-medium transition-colors">Блог</a>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <a href="#" className="text-gray-900 text-sm font-medium hidden md:block hover:text-primary transition-colors">Войти</a>
            <a href="#" className="bg-black text-white px-5 py-2.5 rounded-full text-sm font-bold hover:bg-gray-800 transition-all hover:shadow-lg transform hover:-translate-y-0.5">
              Начать бесплатно
            </a>
            <div className="md:hidden flex items-center">
                <Menu className="w-6 h-6 text-gray-600" />
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
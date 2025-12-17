import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const Enterprise = () => {
  return (
    <div className="bg-[#111827] text-white py-24 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-center text-2xl md:text-3xl font-bold mb-16 max-w-4xl mx-auto">
                От Indie до Enterprise – Adapty помогает увеличить доход приложениям любого уровня
            </h2>

            <div className="relative bg-gray-800/30 rounded-3xl overflow-hidden flex flex-col md:flex-row max-w-5xl mx-auto border border-gray-700">
                
                {/* Image Section */}
                <div className="md:w-1/3 relative">
                     <img src="https://picsum.photos/400/500?grayscale" alt="Kyle Smith" className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500" />
                </div>

                {/* Content Section */}
                <div className="md:w-2/3 p-10 flex flex-col justify-center">
                    <p className="text-lg md:text-xl text-gray-200 mb-8 leading-relaxed">
                        «Платформа Adapty позволяет неразработчикам легко создавать и управлять A/B тестами, пейволлами, ассортиментом продуктов и ценовой структурой. У них есть отличный внешний API, который облегчает передачу связанных событий в другие аналитические инструменты, такие как Amplitude и Mixpanel.»
                    </p>
                    
                    <div className="mb-6">
                        <div className="font-bold text-xl">Кайл Смит</div>
                        <div className="text-gray-400 text-sm">Руководитель отдела данных в Smitten Dating</div>
                    </div>

                    <div className="flex items-center gap-2">
                         <div className="w-8 h-8 rounded-full bg-pink-600 flex items-center justify-center font-bold">S</div>
                         <span className="font-bold text-pink-500">Smitten</span>
                    </div>
                </div>

                {/* Navigation Arrows (Absolute) */}
                <button className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/30 hover:bg-black/50 p-2 rounded-full backdrop-blur-sm transition-colors">
                    <ChevronLeft className="w-6 h-6 text-white" />
                </button>
                <button className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/30 hover:bg-black/50 p-2 rounded-full backdrop-blur-sm transition-colors">
                    <ChevronRight className="w-6 h-6 text-white" />
                </button>
            </div>

            {/* Pagination Dots */}
            <div className="flex justify-center mt-8 gap-2">
                <div className="w-2 h-2 rounded-full bg-white"></div>
                <div className="w-2 h-2 rounded-full bg-gray-600"></div>
                <div className="w-2 h-2 rounded-full bg-gray-600"></div>
                <div className="w-2 h-2 rounded-full bg-gray-600"></div>
            </div>

             <div className="text-center mt-20">
                <h3 className="text-2xl font-bold">Платформа уровня Enterprise</h3>
            </div>
        </div>
    </div>
  );
};

export default Enterprise;
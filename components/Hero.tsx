import React from 'react';
import { ArrowRight, ChevronRight } from 'lucide-react';

const Hero = () => {
  return (
    <div className="relative bg-white pt-12 pb-20 lg:pt-24 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[500px] bg-gradient-to-b from-indigo-50/50 to-transparent -z-10 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Banner */}
        <div className="flex justify-center mb-10">
          <div className="group inline-flex items-center rounded-full border border-indigo-100 bg-white px-4 py-1.5 text-sm font-medium text-gray-600 hover:border-indigo-300 hover:shadow-sm cursor-pointer transition-all">
            <span className="flex h-2 w-2 rounded-full bg-primary mr-3 animate-pulse"></span>
            <span className="font-bold text-gray-900">Гайд</span>
            <span className="mx-3 text-gray-300">|</span>
            <span className="text-gray-600 group-hover:text-gray-900 transition-colors">Как вырасти до $100K</span>
            <span className="mx-3 text-gray-300">|</span>
            <span className="flex items-center text-primary font-semibold">
              Скачать <ChevronRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Text Content */}
          <div className="text-center lg:text-left z-10">
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-tighter text-gray-900 mb-8 leading-[1.1]">
              Платформа <br />
              <span className="text-primary bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-indigo-500">для роста мобильных приложений</span>
            </h1>
            <p className="mt-4 text-xl md:text-2xl text-gray-500 mb-10 max-w-lg mx-auto lg:mx-0 leading-relaxed">
              Сэкономьте месяцы на внедрении подписок и удвойте доход от приложения благодаря эффективному управлению пейволлами.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start items-center">
              <div className="relative w-full max-w-md group">
                <input
                  type="email"
                  className="block w-full rounded-full border border-gray-200 pl-6 py-4 pr-36 bg-gray-50/50 focus:bg-white focus:border-primary focus:ring-4 focus:ring-indigo-500/10 sm:text-base outline-none transition-all shadow-sm group-hover:shadow-md"
                  placeholder="Email адрес"
                />
                <div className="absolute inset-y-1.5 right-1.5 flex items-center">
                    <button className="h-full bg-primary hover:bg-indigo-700 text-white px-6 rounded-full text-base font-bold transition-all shadow-lg shadow-indigo-500/30 flex items-center hover:scale-105">
                        Начать <ChevronRight className="w-4 h-4 ml-1" />
                    </button>
                </div>
              </div>
              <a href="#" className="text-gray-600 font-semibold text-sm flex items-center hover:text-primary transition-colors py-2 px-4 rounded-lg hover:bg-gray-50">
                Запись на демо <ChevronRight className="w-4 h-4 ml-1" />
              </a>
            </div>
          </div>

          {/* Hero Image / Dashboard Mockup */}
          <div className="relative mt-12 lg:mt-0 perspective-1000">
             <div className="relative rounded-2xl shadow-2xl bg-white border border-gray-100 overflow-hidden min-h-[450px] flex items-center justify-center bg-gray-50 transform hover:rotate-1 transition-transform duration-700 ease-out">
                {/* Placeholder for the main hero image */}
                 <div className="text-center p-10 w-full h-full relative">
                    <img 
                        src="https://picsum.photos/800/600?random=1" 
                        alt="Dashboard Mockup" 
                        className="w-full h-full object-cover rounded-lg opacity-90 shadow-inner"
                    />
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                        <span className="bg-white/90 text-gray-900 px-6 py-3 rounded-full backdrop-blur-md shadow-xl font-bold border border-gray-200">
                            Dashboard Interface
                        </span>
                    </div>
                 </div>
             </div>
             {/* Decorative blob behind */}
             <div className="absolute -inset-4 bg-gradient-to-r from-purple-100 to-indigo-100 rounded-[2rem] -z-10 blur-2xl opacity-50"></div>
          </div>
        </div>

        {/* Social Proof */}
        <div className="mt-28 pt-12 border-t border-gray-100/80">
          <p className="text-center text-sm font-semibold text-gray-400 mb-10 uppercase tracking-widest">
            Доверяют более 15,000+ приложений и крупнейших мировых издателей
          </p>
          <div className="flex flex-wrap justify-center gap-x-12 gap-y-8 items-center opacity-60 grayscale hover:grayscale-0 transition-all duration-700">
            {/* Logos Placeholders */}
            {['FEELD', 'bumble', 'weewoo', 'AppNation', 'almus', 'impala studios', 'HUBX'].slice(0, 6).map((brand) => (
               <div key={brand} className="text-2xl font-black text-gray-800 hover:text-black transition-colors cursor-default">{brand}</div>
            ))}
          </div>
        </div>

        {/* Sub-hero Feature Cards */}
        <div className="mt-32 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3 tracking-tight">Управляйте своим подписочным бизнесом.</h2>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-16 tracking-tight">Быстрее и дешевле.</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
                {/* Card 1 */}
                <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                    <div className="h-48 bg-gray-50 rounded-2xl mb-8 overflow-hidden flex items-center justify-center border border-gray-100">
                        <span className="text-gray-400 font-medium">Code config UI</span>
                    </div>
                    <h3 className="font-bold text-xl mb-4 flex items-center text-gray-900">
                        Для разработчиков <ChevronRight className="w-5 h-5 ml-1 text-gray-400" />
                    </h3>
                    <ul className="space-y-3 text-base text-gray-600">
                        <li className="flex items-center"><div className="w-1.5 h-1.5 bg-primary rounded-full mr-2"></div>Подписки SDK</li>
                        <li className="flex items-center"><div className="w-1.5 h-1.5 bg-primary rounded-full mr-2"></div>Сбережение на возвратах</li>
                        <li className="flex items-center"><div className="w-1.5 h-1.5 bg-primary rounded-full mr-2"></div>Удалённая конфигурация</li>
                        <li className="flex items-center"><div className="w-1.5 h-1.5 bg-primary rounded-full mr-2"></div>Резервные пейволлы</li>
                    </ul>
                </div>
                {/* Card 2 */}
                <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                    <div className="h-48 bg-gray-50 rounded-2xl mb-8 overflow-hidden flex items-center justify-center border border-gray-100">
                         <span className="text-gray-400 font-medium">Analytics Charts</span>
                    </div>
                    <h3 className="font-bold text-xl mb-4 flex items-center text-gray-900">
                        Для владельцев <ChevronRight className="w-5 h-5 ml-1 text-gray-400" />
                    </h3>
                    <ul className="space-y-3 text-base text-gray-600">
                        <li className="flex items-center"><div className="w-1.5 h-1.5 bg-primary rounded-full mr-2"></div>Аналитика доходов</li>
                        <li className="flex items-center"><div className="w-1.5 h-1.5 bg-primary rounded-full mr-2"></div>Аналитика LTV</li>
                        <li className="flex items-center"><div className="w-1.5 h-1.5 bg-primary rounded-full mr-2"></div>Прогнозы ИИ для LTV</li>
                    </ul>
                </div>
                {/* Card 3 */}
                <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                    <div className="h-48 bg-gray-50 rounded-2xl mb-8 overflow-hidden flex items-center justify-center border border-gray-100">
                         <span className="text-gray-400 font-medium">A/B Test UI</span>
                    </div>
                    <h3 className="font-bold text-xl mb-4 flex items-center text-gray-900">
                        Для маркетологов <ChevronRight className="w-5 h-5 ml-1 text-gray-400" />
                    </h3>
                    <ul className="space-y-3 text-base text-gray-600">
                        <li className="flex items-center"><div className="w-1.5 h-1.5 bg-primary rounded-full mr-2"></div>A/B тестирование</li>
                        <li className="flex items-center"><div className="w-1.5 h-1.5 bg-primary rounded-full mr-2"></div>Конструктор без кода</li>
                        <li className="flex items-center"><div className="w-1.5 h-1.5 bg-primary rounded-full mr-2"></div>Локализации</li>
                        <li className="flex items-center"><div className="w-1.5 h-1.5 bg-primary rounded-full mr-2"></div>Ориентирование</li>
                    </ul>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
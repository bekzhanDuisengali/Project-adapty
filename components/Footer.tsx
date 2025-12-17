import React from 'react';
import { FOOTER_LINKS } from '../constants';
import { Github, Linkedin, Disc, Youtube, Twitter } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-[#111827] text-white">
      {/* CTA Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 border-b border-gray-800">
         <div className="flex flex-col lg:flex-row justify-between items-center gap-8">
            <h2 className="text-3xl font-bold max-w-xl text-center lg:text-left">
                Начните сегодня или запланируйте демонстрацию для вашего личного онбординга
            </h2>
            <div className="flex flex-col sm:flex-row gap-4">
                <button className="px-6 py-3 border border-gray-500 rounded text-sm font-bold uppercase tracking-wider hover:bg-gray-800 transition-colors">
                    Начать бесплатно
                </button>
                <button className="px-6 py-3 bg-primary hover:bg-indigo-600 rounded text-sm font-bold uppercase tracking-wider transition-colors">
                    Записаться на <br/> демонстрацию
                </button>
            </div>
         </div>
      </div>

      {/* Links Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex items-center justify-between mb-12">
             <div className="flex items-center gap-2">
                <div className="w-6 h-6 bg-white rounded flex items-center justify-center">
                   <svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M12 2L2 22H22L12 2Z" fill="black"/></svg>
                </div>
                <span className="font-bold text-xl">adapty</span>
             </div>
             <div className="flex gap-4">
                 <Twitter className="w-5 h-5 text-gray-400 hover:text-white cursor-pointer" />
                 <Linkedin className="w-5 h-5 text-gray-400 hover:text-white cursor-pointer" />
                 <Github className="w-5 h-5 text-gray-400 hover:text-white cursor-pointer" />
                 <Disc className="w-5 h-5 text-gray-400 hover:text-white cursor-pointer" />
                 <Youtube className="w-5 h-5 text-gray-400 hover:text-white cursor-pointer" />
             </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 text-sm">
             {Object.values(FOOTER_LINKS).map((section, idx) => (
                 <div key={idx}>
                     <h4 className="font-bold text-gray-100 mb-4">{section.title}</h4>
                     <ul className="space-y-2">
                         {section.links.map((link, lIdx) => (
                             <li key={lIdx}>
                                 <a href="#" className="text-gray-500 hover:text-white transition-colors">{link}</a>
                             </li>
                         ))}
                     </ul>
                 </div>
             ))}
        </div>

        <div className="mt-16 pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500">
            <div>© 2025 Adapty Tech Inc.</div>
            <div className="flex items-center gap-2 mt-4 md:mt-0">
                <span className="w-4 h-3 bg-gradient-to-b from-white via-blue-700 to-red-600 block rounded-[1px]"></span>
                Русский ▼
            </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
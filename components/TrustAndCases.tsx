import React from 'react';
import { ChevronRight, ShieldCheck, Server, MessageSquare, Award } from 'lucide-react';
import { CASE_STUDIES } from '../constants';

const TrustAndCases = () => {
  return (
    <div className="bg-white py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top 3 Columns */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-24 border-t border-gray-100 pt-16">
            <div className="flex flex-col items-start">
                <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center mb-6 text-blue-600">
                    <ShieldCheck size={28} />
                </div>
                <h3 className="text-xl font-bold mb-4 text-gray-900">Безопасность</h3>
                <ul className="space-y-3 text-sm text-gray-600 font-medium">
                    <li className="flex items-center gap-2"><div className="w-1 h-1 bg-gray-400 rounded-full"></div>Сертификация SOC2</li>
                    <li className="flex items-center gap-2"><div className="w-1 h-1 bg-gray-400 rounded-full"></div>Шифрование данных</li>
                    <li className="flex items-center gap-2"><div className="w-1 h-1 bg-gray-400 rounded-full"></div>Круглосуточный мониторинг мошенничества</li>
                </ul>
            </div>
            <div className="flex flex-col items-start">
                 <div className="w-12 h-12 bg-purple-50 rounded-xl flex items-center justify-center mb-6 text-purple-600">
                    <Server size={28} />
                </div>
                <h3 className="text-xl font-bold mb-4 text-gray-900">Надежность</h3>
                <ul className="space-y-3 text-sm text-gray-600 font-medium">
                    <li className="font-bold text-gray-900 underline decoration-dotted decoration-gray-400 underline-offset-4 cursor-help" title="Service Level Agreement">99.99% SLA</li>
                    <li className="flex items-center gap-2"><div className="w-1 h-1 bg-gray-400 rounded-full"></div>$500 млн. в год обработанных платежей</li>
                </ul>
            </div>
            <div className="flex flex-col items-start">
                 <div className="w-12 h-12 bg-green-50 rounded-xl flex items-center justify-center mb-6 text-green-600">
                    <MessageSquare size={28} />
                </div>
                <h3 className="text-xl font-bold mb-4 text-gray-900">Отзывчивость</h3>
                <ul className="space-y-3 text-sm text-gray-600 font-medium">
                    <li className="flex items-center gap-2"><div className="w-1 h-1 bg-gray-400 rounded-full"></div>Выделенный менеджер</li>
                    <li className="flex items-center gap-2"><div className="w-1 h-1 bg-gray-400 rounded-full"></div>Прямая связь через Slack</li>
                    <li className="flex items-center gap-2"><div className="w-1 h-1 bg-gray-400 rounded-full"></div>Онлайн-чат на сайте (ответ &lt; 2 мин)</li>
                </ul>
            </div>
        </div>

        {/* G2 Badges Header */}
        <div className="text-center mb-20 bg-gray-50/50 rounded-3xl p-10 border border-gray-100">
            <h2 className="text-2xl md:text-3xl font-bold mb-6 tracking-tight">Доверие к удобству и обслуживанию клиентов</h2>
            <div className="flex justify-center items-center gap-1 mb-8">
                 {[1,2,3,4,5].map(i => <span key={i} className="text-yellow-400 text-2xl">★</span>)}
                 <span className="text-base text-gray-600 ml-3 font-medium">На основе 500+ отзывов</span>
            </div>
            {/* G2 Badges (Simulated) */}
            <div className="flex flex-wrap justify-center gap-6">
                {['Best Results', 'High Performer', 'Best Usability', 'Best Relationship', 'Most Implementable', 'Easiest To Do Business'].map((badge, i) => (
                    <div key={i} className="w-24 h-32 bg-white border border-red-50 shadow-sm flex flex-col items-center justify-center p-2 rounded-lg relative overflow-hidden group hover:shadow-md transition-shadow">
                        <div className="absolute top-0 right-0 w-8 h-8 bg-red-50 rounded-bl-full -mr-4 -mt-4 z-0"></div>
                        <div className="w-10 h-10 bg-red-500 mb-3 rounded flex items-center justify-center text-white font-black text-sm z-10 shadow-sm">G<span className="text-[8px] align-top mt-1 ml-0.5">2</span></div>
                        <div className="text-[9px] text-center font-bold leading-tight text-gray-800 uppercase tracking-wide z-10">{badge}</div>
                        <div className="text-[8px] text-red-400 mt-auto font-bold z-10">WINTER 2025</div>
                    </div>
                ))}
            </div>
        </div>

        {/* Case Studies Header */}
        <div className="flex justify-between items-end mb-12 px-2">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-gray-900">Реальные истории <br/>роста наших клиентов</h2>
            <a href="#" className="hidden md:inline-flex items-center font-bold text-gray-900 hover:text-primary transition-colors">
              Открыть все кейсы <ChevronRight className="w-4 h-4 ml-1" />
            </a>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {CASE_STUDIES.map((item, index) => {
                const Icon = item.icon;
                return (
                    <div key={index} className="group border border-gray-100 rounded-2xl p-8 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 bg-white flex flex-col h-full relative overflow-hidden">
                        <div className="flex items-start gap-5 mb-6">
                            <div className={`p-3.5 rounded-xl ${item.color} group-hover:scale-110 transition-transform`}>
                                <Icon size={24} />
                            </div>
                            <div>
                                <h4 className="font-bold text-lg text-gray-900">{item.name}</h4>
                                <span className="text-xs font-semibold uppercase tracking-wider text-gray-400">{item.category}</span>
                            </div>
                        </div>
                        
                        <div className="mb-6 relative z-10">
                            <span className="text-green-600 font-bold text-2xl block mb-2 tracking-tight">{item.stat}</span>
                            <p className="text-gray-600 text-base leading-relaxed">{item.desc}</p>
                        </div>

                        <div className="mt-auto pt-2">
                            <span className="inline-flex items-center text-sm font-bold text-gray-900 group-hover:text-primary transition-colors">
                                Подробнее <ChevronRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                            </span>
                        </div>
                    </div>
                );
            })}
        </div>
        
        <div className="text-center md:hidden">
             <a href="#" className="inline-flex items-center font-bold text-gray-900 hover:text-primary transition-colors">
              Открыть все кейсы <ChevronRight className="w-4 h-4 ml-1" />
            </a>
        </div>

      </div>
    </div>
  );
};

export default TrustAndCases;
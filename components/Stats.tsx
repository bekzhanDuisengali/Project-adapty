import React from 'react';

const Stats = () => {
  return (
    <div className="bg-white py-24 border-t border-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-16 max-w-4xl mx-auto tracking-tight leading-tight">
          Adapty обрабатывает доход от подписок<br/>
          с самым высоким SLA уровнем в индустрии
        </h2>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          <div className="p-4">
            <div className="text-5xl lg:text-6xl font-extrabold text-gray-900 mb-4 tracking-tight">$2 млрд.</div>
            <div className="text-base text-gray-500 font-medium">обрабатываемого дохода</div>
          </div>
          <div className="p-4">
            <div className="text-5xl lg:text-6xl font-extrabold text-gray-900 mb-4 tracking-tight">99.99%</div>
            <div className="text-base text-gray-500 font-medium">времени безотказной<br/>работы</div>
          </div>
          <div className="p-4">
            <div className="text-5xl lg:text-6xl font-extrabold text-gray-900 mb-4 tracking-tight">2.5 млрд.</div>
            <div className="text-base text-gray-500 font-medium">обслуживаемых<br/>пользователей</div>
          </div>
          <div className="p-4">
            <div className="text-5xl lg:text-6xl font-extrabold text-gray-900 mb-4 tracking-tight">60 млрд.</div>
            <div className="text-base text-gray-500 font-medium">обращений к API / месяц</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Stats;
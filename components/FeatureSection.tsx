import React from 'react';
import { ArrowRight, ChevronRight } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';

interface FeatureSectionProps {
  title: string;
  subtitle?: string; // Sometimes the secondary title is on top or emphasized
  description: string;
  linkText: string;
  testimonial?: {
    quote: string;
    author: string;
    role: string;
    companyLogo?: string;
    companyName: string;
  };
  visualType: 'phones' | 'chart' | 'dashboard' | 'builder' | 'funnel' | 'integration';
  isReversed?: boolean;
}

const data = [
  { name: '17 Nov', value: 4.0 },
  { name: '19 Nov', value: 3.8 },
  { name: '21 Nov', value: 3.5 },
  { name: '23 Nov', value: 2.5 }, // Dip
  { name: '25 Nov', value: 2.6 },
  { name: '27 Nov', value: 2.7 },
];

const FeatureSection: React.FC<FeatureSectionProps> = ({ 
  title, subtitle, description, linkText, testimonial, visualType, isReversed 
}) => {
  
  const renderVisual = () => {
    switch(visualType) {
      case 'phones':
        return (
          <div className="bg-[#1e3a3a] p-10 rounded-3xl flex justify-center gap-6 relative overflow-hidden">
             {/* Abstract Phone A */}
             <div className="w-32 h-64 bg-gray-800 rounded-2xl border-4 border-gray-600 flex flex-col p-2 relative z-10">
                <div className="w-full h-2/3 bg-blue-200 rounded-lg mb-2"></div>
                <div className="w-full h-4 bg-green-400 rounded-sm mb-1"></div>
                <div className="text-center text-white text-xs mt-2">Variant A</div>
             </div>
             {/* Abstract Phone B */}
             <div className="w-32 h-64 bg-gray-800 rounded-2xl border-4 border-gray-600 flex flex-col p-2 relative z-10">
                <div className="w-full h-1/3 bg-blue-200 rounded-lg mb-2"></div>
                <div className="w-full h-1/3 bg-blue-200 rounded-lg mb-2"></div>
                <div className="w-full h-4 bg-green-400 rounded-sm mb-1"></div>
                <div className="text-center text-white text-xs mt-2">Variant B</div>
             </div>
             {/* Stat overlay */}
             <div className="absolute top-10 right-10 bg-[#064e3b] text-white p-4 rounded-xl shadow-lg z-20 w-40">
                <div className="text-xs uppercase tracking-wider mb-2">Predicted winner</div>
                <div className="font-bold mb-1">Variant A</div>
                <div className="text-2xl font-bold text-green-400">74.5%</div>
             </div>
          </div>
        );
      case 'chart':
        return (
          <div className="bg-green-50 p-8 rounded-3xl border border-green-100">
             <div className="bg-white p-6 rounded-xl shadow-sm">
                <div className="flex justify-between items-center mb-4">
                    <span className="font-bold text-gray-700">Refund Rate, %</span>
                    <span className="bg-primary text-white text-xs px-2 py-1 rounded">Adapty Refund Saver enabled</span>
                </div>
                <div className="h-48 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={data}>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} />
                            <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 10}} />
                            <YAxis axisLine={false} tickLine={false} domain={[2, 4.5]} tick={{fontSize: 10}} />
                            <Tooltip />
                            <Line type="monotone" dataKey="value" stroke="#6366f1" strokeWidth={3} dot={{r: 4}} activeDot={{r: 6}} />
                        </LineChart>
                    </ResponsiveContainer>
                </div>
             </div>
          </div>
        );
      case 'dashboard':
          return (
              <div className="bg-blue-50 p-6 rounded-3xl border border-blue-100">
                  <div className="bg-white rounded-xl shadow-sm p-4 overflow-hidden">
                      <div className="flex gap-4 mb-4">
                           <div className="w-1/3 bg-gray-50 p-2 rounded">
                                <div className="text-xs text-gray-400">Cohorts</div>
                                <div className="grid grid-cols-3 gap-1 mt-2">
                                    {[1,2,3,4,5,6].map(i => <div key={i} className="h-6 bg-blue-100/50 rounded"></div>)}
                                </div>
                           </div>
                           <div className="w-2/3 bg-gray-50 p-2 rounded">
                                <div className="text-xs text-gray-400">Revenue</div>
                                <div className="h-20 mt-2 bg-white rounded border border-gray-100"></div>
                           </div>
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                           <div className="bg-gray-50 p-2 rounded h-24"></div>
                           <div className="bg-gray-50 p-2 rounded h-24"></div>
                      </div>
                  </div>
              </div>
          );
      case 'builder':
           return (
            <div className="bg-gray-100 p-8 rounded-3xl flex items-center justify-center">
                 <img src="https://picsum.photos/400/400?random=3" className="rounded-xl shadow-lg max-h-80" alt="Paywall Builder" />
            </div>
           );
      case 'funnel':
            return (
                <div className="bg-gray-50 p-8 rounded-3xl flex items-center justify-center">
                     <img src="https://picsum.photos/500/300?random=4" className="rounded-xl shadow-lg max-h-80" alt="Web Funnel" />
                </div>
            );
      case 'integration':
            return (
                <div className="bg-blue-500 p-8 rounded-3xl text-white">
                     <div className="bg-white rounded-xl p-2 text-gray-800 text-center mb-4 text-sm font-bold">События покупок в приложении</div>
                     <div className="grid grid-cols-3 gap-2">
                        {['Airbridge', 'adjust', 'amplitude', 'Apple Ads', 'AppsFlyer', 'ASAPTY', 'branch', 'braze', 'facebook', 'mixpanel'].map((n, i) => (
                            <div key={i} className="bg-white rounded p-2 flex items-center justify-center text-[10px] font-bold text-gray-600 h-10">
                                {n}
                            </div>
                        ))}
                     </div>
                </div>
            );
      default:
        return <div className="bg-gray-100 h-64 rounded-3xl"></div>;
    }
  }

  return (
    <div className="py-20 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`flex flex-col lg:flex-row gap-16 items-center ${isReversed ? 'lg:flex-row-reverse' : ''}`}>
          
          {/* Text Content */}
          <div className="lg:w-1/2">
            <h2 className="text-3xl lg:text-4xl font-extrabold text-gray-900 mb-6 leading-tight">
               {subtitle && <span className="block">{subtitle}</span>}
               {title}
            </h2>
            <p className="text-lg text-gray-500 mb-8">
              {description}
            </p>
            <a href="#" className="inline-flex items-center font-bold text-gray-900 hover:text-primary transition-colors mb-12">
              {linkText} <ArrowRight className="w-5 h-5 ml-2" />
            </a>

            {/* Testimonial Card */}
            {testimonial && (
              <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow">
                <div className="text-3xl text-gray-300 font-serif mb-4">“</div>
                
                {testimonial.companyLogo && (
                    <div className="flex items-center mb-4">
                        <div className="w-8 h-8 rounded bg-gray-900 flex items-center justify-center text-white text-xs mr-2">
                             {testimonial.companyName[0]}
                        </div>
                        <span className="font-bold text-sm">{testimonial.companyName}</span>
                    </div>
                )}

                <p className="text-gray-600 text-sm mb-6 leading-relaxed">
                  {testimonial.quote}
                </p>
                
                <div className="flex items-center">
                  <img src={`https://picsum.photos/40/40?random=${testimonial.author.length}`} alt={testimonial.author} className="w-10 h-10 rounded-full mr-3 object-cover" />
                  <div>
                    <div className="font-bold text-sm text-gray-900">{testimonial.author}</div>
                    <div className="text-gray-400 text-xs">{testimonial.role}</div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Visual Content */}
          <div className="lg:w-1/2 w-full">
            {renderVisual()}
          </div>
        </div>
      </div>
    </div>
  );
};

export default FeatureSection;
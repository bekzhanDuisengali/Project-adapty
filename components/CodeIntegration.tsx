import React from 'react';
import { ArrowRight, Code2 } from 'lucide-react';

const CodeIntegration = () => {
  return (
    <div className="bg-[#111827] text-white py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-16 items-start mb-24">
          
          {/* Left Side: Text */}
          <div className="lg:w-1/2">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Интегрируйте покупки в приложении с помощью нескольких строк кода
            </h2>
            <p className="text-gray-400 mb-8 leading-relaxed">
              Интегрируйте IAP за несколько часов без серверного кодирования с помощью простого и удобного SDK. А дальше, Adapty будет управлять работой и состоянем каждой вашей подписки – от активации, до возврата.
            </p>
            <a href="#" className="inline-flex items-center text-white font-medium hover:text-primary transition-colors mb-12">
              Быстрая интеграция <ArrowRight className="w-4 h-4 ml-2" />
            </a>

            {/* Testimonial */}
            <div className="bg-gray-800/50 p-6 rounded-2xl border border-gray-700">
              <div className="text-4xl text-primary font-serif mb-4">“</div>
              <div className="flex items-center mb-4">
                 <div className="w-6 h-6 rounded-full bg-pink-500 flex items-center justify-center mr-2 text-xs font-bold">S</div>
                 <span className="font-bold">Smitten</span>
              </div>
              <p className="text-gray-300 text-sm mb-6">
                «С SDK Adapty, добавить покупки в приложение оказалось проще простого. С помощью всего нескольких строк кода я смог без проблем добавить подписки как для iOS, так и для Android.»
              </p>
              <div className="flex items-center">
                <img src="https://picsum.photos/40/40?random=2" alt="Avatar" className="w-10 h-10 rounded-full mr-3" />
                <div>
                  <div className="font-bold text-sm">Магнус Олафссон</div>
                  <div className="text-gray-400 text-xs">Главный технический директор в Smitten</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side: Code & Platforms */}
          <div className="lg:w-1/2 w-full">
            {/* Tabs */}
            <div className="flex space-x-6 text-sm text-gray-400 mb-4 border-b border-gray-800 pb-2 overflow-x-auto no-scrollbar">
                <span className="text-white border-b-2 border-white pb-2 cursor-pointer whitespace-nowrap">Swift</span>
                <span className="hover:text-white cursor-pointer transition-colors pb-2 whitespace-nowrap">Kotlin</span>
                <span className="hover:text-white cursor-pointer transition-colors pb-2 whitespace-nowrap">React Native</span>
                <span className="hover:text-white cursor-pointer transition-colors pb-2 whitespace-nowrap">Flutter</span>
                <span className="hover:text-white cursor-pointer transition-colors pb-2 whitespace-nowrap">Unity</span>
            </div>

            {/* Code Block */}
            <div className="bg-black/50 rounded-xl p-6 font-mono text-sm overflow-x-auto border border-gray-800 mb-8 shadow-2xl">
              <div className="text-gray-500 mb-2">1 // Your app's code</div>
              <div className="mb-4">
                <span className="text-purple-400">import</span> <span className="text-white">Adapty</span>
              </div>
              <div className="mb-2">
                <span className="text-purple-400">do</span> {'{'}
              </div>
              <div className="pl-4 mb-4">
                <span className="text-purple-400">try await</span> <span className="text-blue-400">Adapty</span>.<span className="text-yellow-300">activate</span>(<span className="text-green-400">"PUBLIC_SDK_KEY"</span>)
              </div>
              <div className="text-gray-500 mb-2 pl-4">// Make a purchase, Adapty handles the rest</div>
              <div className="pl-4 mb-2">
                <span className="text-purple-400">let</span> purchaseResult = <span className="text-purple-400">try await</span> <span className="text-blue-400">Adapty</span>.<span className="text-yellow-300">makePurchase</span>(product)
              </div>
              <div className="text-gray-500 mb-2 pl-4">// successful purchase</div>
              <div className="mb-2">{'}'} <span className="text-purple-400">catch</span> {'{'}</div>
              <div className="text-gray-500 pl-4">// handle the error</div>
              <div>{'}'}</div>
            </div>

            <div className="flex justify-between text-xs text-gray-500 mb-12">
                <span className="flex items-center"><Code2 className="w-3 h-3 mr-1" /> 100% Open Source</span>
                <span className="flex items-center hover:text-white cursor-pointer">Go to GitHub <ArrowRight className="w-3 h-3 ml-1"/></span>
            </div>

          </div>
        </div>

        {/* SDK Grid Section */}
        <div>
             <h3 className="text-2xl font-bold mb-10 text-center">Установите SDK для своей платформы</h3>
            
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                {[
                    {name: 'iOS', icon: ''},
                    {name: 'Android', icon: '🤖'},
                    {name: 'Flutter', icon: '🐦'},
                    {name: 'React Native', icon: '⚛️'},
                    {name: 'Unity', icon: '🎮'},
                    {name: 'FlutterFlow', icon: '🌊'},
                    {name: 'KMP', icon: '☕'},
                    {name: 'Capacitor', icon: '⚡'},
                    {name: 'Cordova', icon: '🔌'},
                    {name: 'Ionic', icon: '🔷'},
                    {name: 'Xamarin', icon: '❌'},
                    {name: 'Web', icon: '🌐'},
                ].map((item, i) => (
                    <div key={i} className="bg-gray-800/30 hover:bg-gray-700/50 transition-colors p-6 rounded-2xl flex flex-col items-center justify-center gap-3 cursor-pointer border border-gray-700/50 h-32 group">
                        <div className="w-10 h-10 rounded-lg bg-gray-700/50 flex items-center justify-center text-xl text-white group-hover:scale-110 transition-transform">
                            {item.icon}
                        </div>
                        <span className="text-sm font-medium text-gray-300 text-center group-hover:text-white transition-colors">{item.name}</span>
                    </div>
                ))}
            </div>
        </div>

      </div>
    </div>
  );
};

export default CodeIntegration;
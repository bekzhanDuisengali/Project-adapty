import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Stats from './components/Stats';
import CodeIntegration from './components/CodeIntegration';
import FeatureSection from './components/FeatureSection';
import Enterprise from './components/Enterprise';
import TrustAndCases from './components/TrustAndCases';
import Footer from './components/Footer';

const App = () => {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <Hero />
      <Stats />
      <CodeIntegration />
      
      {/* Feature Block 1: A/B Testing */}
      <FeatureSection 
        title="Тестируйте пейволлы без релизов приложения"
        description="Управляйте пейволлами, таргетируйте их, локализуйте и персонализируйте не выходя из браузера."
        linkText="Больше про A/B-тесты"
        visualType="phones"
        testimonial={{
            quote: "«Будь то A/B-тестирование пейволлов, прогнозирование LTV или анализ показателей подписки, Adapty — это идеальный набор инструментов для роста приложения».",
            author: "Ильгар Тали",
            role: "Основатель и директор по позиционированию",
            companyName: "smartist",
            companyLogo: "S"
        }}
      />

      {/* Feature Block 2: Refund Saver */}
      <FeatureSection 
        title="Сократите ставку возврата на 40%"
        description="Перестаньте терять доход из-за возвратов – Adapty автоматически делится данными о действиях пользователей с Apple для запросов на возврат и уменьшает их."
        linkText="Настройка Refund Saver"
        visualType="chart"
        isReversed
        testimonial={{
            quote: '"Я никогда не думала, что возврат денег может иметь такое значение. Мы просто щелкнули выключателем, настроили его, и вдруг нам показалось, что мы перестали позволять деньгам ускользать".',
            author: "Берк Чагатай Албайрак",
            role: "Старший менеджер по продуктам",
            companyName: "Fotorama",
            companyLogo: "F"
        }}
      />

      {/* Feature Block 3: Analytics */}
      <FeatureSection 
        title="Смотрите показатели подписок в любой момент"
        description="Следите за экономикой приложения в реальном времени, используя готовую систему аналитики с более чем 20 показателями."
        linkText="Больше об аналитике"
        visualType="dashboard"
        testimonial={{
            quote: "«Аналитика Adapty предоставляет неоценимые сведения об успешности нашего приложения. Благодаря подробным показателям дохода, оттока и ARPU, мы принимаем обоснованные решения для оптимизации нашей финансовой стратегии.»",
            author: "Николай Чеботарев",
            role: "Руководитель UA в Moonly.app",
            companyName: "Moonly",
            companyLogo: "M"
        }}
      />

       {/* Feature Block 4: Paywall Builder */}
       <FeatureSection 
        title="Конструктор пейволлов"
        description="Создавайте красивые нативные пейволлы для iOS, Android, Flutter и React Native без единой строчки кода."
        linkText="Больше о создании пейволлов"
        visualType="builder"
        isReversed
        testimonial={{
            quote: "«Конструктор пейволлов и инструменты A/B-тестирования Adapty в сочетании друг с другом — это революция для всех, кто пытается проводить много тестов и находить быстрые выигрышные решения.»",
            author: "Майк МакСуини",
            role: "Директор по продукту",
            companyName: "Moodworks Inc",
            companyLogo: "M"
        }}
      />

      {/* Feature Block 5: FunnelFox */}
      <FeatureSection 
        title="Быстро увеличьте доход от приложения с помощью веб-воронок"
        description="Создавайте и запускайте веб-воронки для приложений, интегрируйте платежи, оптимизируйте с помощью A/B-тестирования и развивайтесь по всему миру — всё в одной платформе, без необходимости в программировании."
        linkText="Познакомьтесь с FunnelFox"
        visualType="funnel"
      />

      {/* Feature Block 6: Integrations */}
      <FeatureSection 
        title="Синхронизируйте данные о покупках с другими сервисами"
        subtitle="События покупок в приложении"
        description="Отправляйте подписочные события в сервисы аналитики и атрибуции."
        linkText="Больше об интеграциях"
        visualType="integration"
        isReversed
        testimonial={{
            quote: "«У них есть отличный внешний API, который позволяет легко передавать связанные события в другие инструменты аналитики, такие как Amplitude и Mixpanel.»",
            author: "Крис Бик",
            role: "Основатель и генеральный директор",
            companyName: "Rickster",
            companyLogo: "R"
        }}
      />

      <Enterprise />
      <TrustAndCases />
      <Footer />
    </div>
  );
};

export default App;
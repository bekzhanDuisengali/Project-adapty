import { LucideIcon, Smartphone, BarChart3, Globe, Code2, Users, PieChart, Shield, Activity, Zap } from 'lucide-react';

export const CASE_STUDIES = [
  {
    icon: Zap,
    color: "bg-blue-100 text-blue-600",
    name: "Productivity app",
    category: "Продуктивность",
    stat: "+50% общей выручки",
    desc: "Как ценовые тесты раскрыли потенциал",
  },
  {
    icon: Smartphone,
    color: "bg-pink-100 text-pink-600",
    name: "Text on Pic",
    category: "Фото и видео",
    stat: "Рост MRR более 30%",
    desc: "Как увеличить доход с помощью правильных тестов",
  },
  {
    icon: Globe,
    color: "bg-purple-100 text-purple-600",
    name: "Trip planning",
    category: "Путешествия",
    stat: "+102% рост ARPU",
    desc: "Новая онбординг удвоила доход с пользователя",
  },
  {
    icon: Users,
    color: "bg-yellow-100 text-yellow-600",
    name: "Going Merry",
    category: "Издатель приложения",
    stat: "Рост MRR в 5 раз",
    desc: "Как масштабировать доход от подписок с помощью Paywall Builder",
  },
  {
    icon: Activity,
    color: "bg-green-100 text-green-600",
    name: "Shmoody",
    category: "Ментальное здоровье",
    stat: "ARR вырос с $0 до $2M",
    desc: "Как вырасти от бесплатного приложения до $2M ARR с Adapty",
  },
  {
    icon: Activity,
    color: "bg-orange-100 text-orange-600",
    name: "Lively",
    category: "Здоровье и фитнес",
    stat: "На 83% меньше возвратов",
    desc: "Сэкономлено 82% потенциально дохода",
  },
  {
    icon: BarChart3,
    color: "bg-red-100 text-red-600",
    name: "Glam AI",
    category: "Макияж и красота",
    stat: "ROAS от Adapty – 108%",
    desc: "До 1.2 млн долларов в год за 3 месяца",
  },
  {
    icon: Activity,
    color: "bg-rose-100 text-rose-600",
    name: "Pepapp",
    category: "Здоровье и фитнес",
    stat: "Окупаемость – 400%",
    desc: "Как сделать Adapty бесплатным с помощью Refund Saver",
  },
  {
    icon: Smartphone,
    color: "bg-indigo-100 text-indigo-600",
    name: "Fotorama",
    category: "Фото и Видео",
    stat: "-40% возвратов",
    desc: "Как снизить уровень возвратов с помощью Adapty",
  },
];

export const FOOTER_LINKS = {
  management: {
    title: "Менеджмент пейволлов",
    links: ["Конструктор пейволлов", "Конструктор онбординга", "AI генератор", "A/B тестирование", "Автопилот", "Таргетинг", "Локализация", "Удаленная конфигурация"]
  },
  infrastructure: {
    title: "Инфраструктура",
    links: ["SDK для подписок", "Синхронизация", "Резервные пейволлы", "Контроль возвратов", "Интеграции"]
  },
  roles: {
    title: "Роли",
    links: ["Для разработчиков", "Для маркетологов", "Для владельцев"]
  },
  levels: {
    title: "Уровни",
    links: ["Инди", "Стартапы", "Издательство", "Предприятие"]
  },
  cases: {
    title: "Кейсы клиентов",
    links: ["Интеграция подписок", "Увеличение доходов", "Производительность", "Читать кейсы клиентов"]
  },
  comparison: {
    title: "Сравнение",
    links: ["RevenueCat", "Purchasely", "Qonversion", "Superwall"]
  },
  sdk: {
    title: "SDK",
    links: ["iOS", "Android", "React Native", "Flutter", "FlutterFlow", "Kotlin Multiplatform", "Capacitor", "Unity", "Stripe"]
  },
  resources: {
    title: "Ресурсы",
    links: ["Блог", "Гайды", "Подкасты", "Вебинары", "Мероприятия", "Глоссарий", "Документация", "Галерея пейволлов", "Модель прогнозирования LTV", "Финансовый календарь Apple", "Проверка чеков Apple", "Калькулятор подписки", "Калькулятор экономии с возвратов", "Отчеты по рынку подписок", "Сообщество"]
  },
  analytics: {
    title: "Аналитика",
    links: ["Аналитика доходов", "Аналитика LTV", "Прогнозирование", "Менеджер Apple Ads"]
  },
  company: {
    title: "Компания",
    links: ["О нас", "Контакты", "Карьера", "Условия", "Конфиденциальность", "Защита данных", "Состояние системы", "Соответствие SOC2", "Партнёрство"]
  }
};
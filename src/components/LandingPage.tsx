import { useState } from "react";
import { 
  ArrowRight, Shield, Package, CheckCircle2, Sparkles,
  FlaskConical, FileText, TestTube2, MessageSquare, Search, 
  Zap, Globe, Award, Clock, ChevronRight, Play, Star, Quote, Languages, 
  Beaker, Rocket, Target, LineChart, BookOpen, 
 Factory
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { Button } from "./UI/button";
import { Card } from "./UI/card";
import { Badge } from "./UI/badge";
import { useLanguage } from "@/context/useLanguage";

interface LandingPageProps {
  onNavigate: (view: string) => void;
}

export function LandingPage({ onNavigate }: LandingPageProps) {
  const { language, setLanguage } = useLanguage();
  const [showNotification, setShowNotification] = useState(false);
  
  const handleLanguageSwitch = () => {
    setLanguage(language === 'en' ? 'ru' : 'en');
    setShowNotification(true);
    setTimeout(() => setShowNotification(false), 2000);
  };

  const t = {
    en: {
      badge: "🚀 Beauty Tech Revolution",
      hero: "The Complete B2B Platform for Beauty & Cosmetics Industry",
      subhero: "Connect brands with manufacturers, suppliers, and raw materials. Create formulas, manage tenders, and transform ideas into products — all in one ecosystem.",
      ctaExplore: "Start Free",
      ctaSignIn: "Sign In",
      ctaDemo: "Watch Demo",
      trusted: "Trusted by 500+ manufacturers and 1,000+ brands worldwide",
      
      // Value Props
      valueTitle: "Why Choose CosmoTech?",
      value1Title: "All-in-One Ecosystem",
      value1Desc: "From sourcing to production — everything you need in one platform",
      value2Title: "Global Network",
      value2Desc: "Access 500+ verified manufacturers and 10,000+ raw materials",
      value3Title: "Save Time & Money",
      value3Desc: "Reduce product development cycle from 18 to 6 months",
      value4Title: "Built for B2B",
      value4Desc: "Professional tools designed specifically for cosmetics industry",
      
      // Features
      featuresTitle: "Everything Your Business Needs",
      featuresSubtitle: "Complete toolkit for cosmetic innovation and production",
      
      feature1: "🧪 Raw Materials Marketplace",
      feature1Desc: "10,000+ ingredients with full specs, COA, SDS, and TDS documentation. Compare prices, request samples, and order directly.",
      
      feature2: "🌸 Fragrance Library",
      feature2Desc: "Ready-made compositions, perfume ingredients, and aroma molecules with INCI names and CAS numbers.",
      
      feature3: "📦 Packaging Solutions",
      feature3Desc: "Bottles, jars, pumps, and containers from global suppliers. Browse MOQ, customize, and order samples.",
      
      feature4: "🏭 Manufacturer Directory",
      feature4Desc: "500+ certified contract manufacturers (OEM/ODM) with verified certifications: GMP, ISO, COSMOS, FDA.",
      
      feature5: "📋 Tender & RFQ System",
      feature5Desc: "Post production requests, receive competitive offers, compare proposals, and select the best manufacturer.",
      
      feature6: "⚗️ Formulator Lab",
      feature6Desc: "Create formulas, calculate costs, test versions, export documentation, and share with manufacturers.",
      
      feature7: "🎯 Focus Groups & Testing",
      feature7Desc: "Run consumer tests, collect structured feedback, and analyze results for data-driven decisions.",
      
      feature8: "💬 B2B Communication",
      feature8Desc: "Direct chat with suppliers, manufacturers, and partners. Manage all conversations in one place.",
      
      feature9: "📊 Analytics Dashboard",
      feature9Desc: "Track projects, monitor orders, analyze costs, and measure ROI with comprehensive analytics.",
      
      feature10: "📚 Learning Center",
      feature10Desc: "25+ articles across 8 categories: ingredients, formulation, regulations, packaging, and more.",
      
      // How It Works
      howTitle: "From Idea to Product in 5 Simple Steps",
      howSubtitle: "Streamlined workflow for faster product development",
      
      step1Title: "1. Browse & Source",
      step1Desc: "Find raw materials, packaging, and manufacturers",
      
      step2Title: "2. Create Formula",
      step2Desc: "Use Formulator Lab to develop your product",
      
      step3Title: "3. Request Tender",
      step3Desc: "Post requirements and receive competitive offers",
      
      step4Title: "4. Test & Refine",
      step4Desc: "Order samples and run focus group tests",
      
      step5Title: "5. Launch Production",
      step5Desc: "Select manufacturer and start production",
      
      // Stats
      statsTitle: "Join the Leading Beauty B2B Platform",
      stat1: "500+",
      stat1Label: "Verified Manufacturers",
      stat2: "10,000+",
      stat2Label: "Raw Materials",
      stat3: "1,000+",
      stat3Label: "Active Brands",
      stat4: "50+",
      stat4Label: "Countries",
      
      // For Brands
      brandsTitle: "Perfect for Cosmetic Brands",
      brandsFeature1: "🎨 Launch new products faster",
      brandsFeature2: "💰 Reduce R&D costs by 40%",
      brandsFeature3: "🌍 Access global suppliers",
      brandsFeature4: "📈 Scale production easily",
      brandsFeature5: "🔬 Professional formulation tools",
      brandsFeature6: "📊 Data-driven decisions",
      
      // For Suppliers
      suppliersTitle: "Built for Suppliers & Manufacturers",
      suppliersFeature1: "📢 Showcase your products",
      suppliersFeature2: "🎯 Reach qualified buyers",
      suppliersFeature3: "💼 Manage leads efficiently",
      suppliersFeature4: "📦 Sell samples & bulk",
      suppliersFeature5: "🔔 Get tender notifications",
      suppliersFeature6: "📈 Analytics & insights",
      
      // Testimonials
      testimonialTitle: "Trusted by Industry Leaders",
      testimonial1: "CosmoTech transformed how we develop products. From 18 months to 6 months — that's a game changer!",
      testimonial1Author: "Sarah Chen",
      testimonial1Role: "Founder, GlowLab Cosmetics",
      
      testimonial2: "The Formulator Lab saved us $50,000+ in R&D costs. Plus, the supplier network is incredible.",
      testimonial2Author: "Marcus Rodriguez",
      testimonial2Role: "R&D Director, PureBeauty",
      
      testimonial3: "Finding manufacturers used to take months. With CosmoTech, we connected with 3 factories in 2 days.",
      testimonial3Author: "Elena Ivanova",
      testimonial3Role: "CEO, EcoCosmetics Russia",
      
      // CTA
      ctaTitle: "Ready to Transform Your Beauty Business?",
      ctaSubtitle: "Join 1,500+ companies already using CosmoTech to innovate faster and grow smarter.",
      ctaButton: "Get Started Free",
      ctaNote: "No credit card required · Free forever for buyers",
      
      // Footer
      footerTagline: "The future of beauty innovation starts here",
    },
    ru: {
      badge: "🚀 Революция в Beauty Tech",
      hero: "Полная B2B-платформа для индустрии красоты и косметики",
      subhero: "Связываем бренды с производителями, поставщиками и сырьем. Создавайте формулы, управляйте тендерами и превращайте идеи в продукты — всё в одной экосистеме.",
      ctaExplore: "Начать бесплатно",
      ctaSignIn: "Войти",
      ctaDemo: "Смотреть демо",
      trusted: "Нам доверяют 500+ производителей и 1,000+ брендов по всему миру",
      
      // Value Props
      valueTitle: "Почему CosmoTech?",
      value1Title: "Всё в одном месте",
      value1Desc: "От поиска сырья до производства — всё необходимое на одной платформе",
      value2Title: "Глобальная сеть",
      value2Desc: "Доступ к 500+ проверенным производителям и 10,000+ материалам",
      value3Title: "Экономия времени и денег",
      value3Desc: "Сокращение цикла разработки с 18 до 6 месяцев",
      value4Title: "Создано для B2B",
      value4Desc: "Профессиональные инструменты специально для косметической индустрии",
      
      // Features
      featuresTitle: "Всё необходимое для вашего бизнеса",
      featuresSubtitle: "Полный набор инструментов для косметических инноваций и производства",
      
      feature1: "🧪 Маркетплейс сырья",
      feature1Desc: "10,000+ ингредиентов с полными характеристиками, COA, SDS и TDS документацией. Сравнивайте цены, запрашивайте образцы и заказывайте напрямую.",
      
      feature2: "🌸 Библиотека ароматов",
      feature2Desc: "Готовые композиции, парфюмерные ингредиенты и ароматические молекулы с INCI названиями и номерами CAS.",
      
      feature3: "📦 Упаковочные решения",
      feature3Desc: "Флаконы, банки, помпы и контейнеры от мировых поставщиков. Просматривайте MOQ, кастомизируйте и заказывайте образцы.",
      
      feature4: "🏭 Каталог производств",
      feature4Desc: "500+ сертифицированных контрактных производителей (OEM/ODM) с проверенными сертификатами: GMP, ISO, COSMOS, FDA.",
      
      feature5: "📋 Система тендеров и закупок",
      feature5Desc: "Размещайте запросы на производство, получайте конкурентные предложения, сравнивайте и выбирайте лучшего производителя.",
      
      feature6: "⚗️ Лаборатория формулировщика",
      feature6Desc: "Создавайте формулы, рассчитывайте стоимость, тестируйте версии, экспортируйте документацию и делитесь с производителями.",
      
      feature7: "🎯 Фокус-группы и тестирование",
      feature7Desc: "Проводите потребительские тесты, собирайте структурированную обратную связь и анализируйте результаты для принятия решений на основе данных.",
      
      feature8: "💬 B2B коммуникация",
      feature8Desc: "Прямой чат с поставщиками, производителями и партнерами. Управляйте всеми диалогами в одном месте.",
      
      feature9: "📊 Аналитическая панель",
      feature9Desc: "Отслеживайте проекты, контролируйте заказы, анализируйте затраты и измеряйте ROI с помощью комплексной аналитики.",
      
      feature10: "📚 Центр обучения",
      feature10Desc: "25+ статей в 8 категориях: ингредиенты, рецептуры, регуляции, упаковка и многое другое.",
      
      // How It Works
      howTitle: "От идеи до продукта за 5 простых шагов",
      howSubtitle: "Оптимизированный процесс для быстрой разработки продуктов",
      
      step1Title: "1. Поиск и закупка",
      step1Desc: "Находите сырье, упаковку и производителей",
      
      step2Title: "2. Создание формулы",
      step2Desc: "Используйте Formulator Lab для разработки продукта",
      
      step3Title: "3. Запрос тендера",
      step3Desc: "Размещайте требования и получайте конкурентные предложения",
      
      step4Title: "4. Тестирование и доработка",
      step4Desc: "Заказывайте образцы и проводите фокус-группы",
      
      step5Title: "5. Запуск производства",
      step5Desc: "Выбирайте производителя и начинайте производство",
      
      // Stats
      statsTitle: "Присоединяйтесь к ведущей B2B-платформе beauty-индустрии",
      stat1: "500+",
      stat1Label: "Проверенных производителей",
      stat2: "10,000+",
      stat2Label: "Сырьевых материалов",
      stat3: "1,000+",
      stat3Label: "Активных брендов",
      stat4: "50+",
      stat4Label: "Стран",
      
      // For Brands
      brandsTitle: "Идеально для косметических брендов",
      brandsFeature1: "🎨 Запускайте новые продукты быстрее",
      brandsFeature2: "💰 Снижайте затраты на R&D на 40%",
      brandsFeature3: "🌍 Доступ к мировым поставщикам",
      brandsFeature4: "📈 Легко масштабируйте производство",
      brandsFeature5: "🔬 Профессиональные инструменты формулирования",
      brandsFeature6: "📊 Решения на основе данных",
      
      // For Suppliers
      suppliersTitle: "Создано для поставщиков и производителей",
      suppliersFeature1: "📢 Демонстрируйте свои продукты",
      suppliersFeature2: "🎯 Привлекайте квалифицированных покупателей",
      suppliersFeature3: "💼 Эффективно управляйте лидами",
      suppliersFeature4: "📦 Продавайте образцы и оптом",
      suppliersFeature5: "🔔 Получайте уведомления о тендерах",
      suppliersFeature6: "📈 Аналитика и инсайты",
      
      // Testimonials
      testimonialTitle: "Нам доверяют лидеры индустрии",
      testimonial1: "CosmoTech изменил наш подход к разработке продуктов. С 18 месяцев до 6 — это прорыв!",
      testimonial1Author: "Сара Чен",
      testimonial1Role: "Основатель, GlowLab Cosmetics",
      
      testimonial2: "Formulator Lab сэкономил нам более $50,000 на R&D. Плюс, сеть поставщиков просто невероятная.",
      testimonial2Author: "Маркус Родригес",
      testimonial2Role: "Директор R&D, PureBeauty",
      
      testimonial3: "Раньше поиск производителей занимал месяцы. С CosmoTech мы нашли 3 фабрики за 2 дня.",
      testimonial3Author: "Елена Иванова",
      testimonial3Role: "CEO, EcoCosmetics Russia",
      
      // CTA
      ctaTitle: "Готовы трансформировать свой beauty-бизнес?",
      ctaSubtitle: "Присоединяйтесь к 1,500+ компаниям, которые уже используют CosmoTech для более быстрых инноваций и умного роста.",
      ctaButton: "Начать бесплатно",
      ctaNote: "Кредитная карта не требуется · Бесплатно навсегда для покупателей",
      
      // Footer
      footerTagline: "Будущее beauty-инноваций начинается здесь",
    }
  };

  const content = t[language];

  return (
    <div className="w-full">
      {/* Notification */}
      <AnimatePresence>
        {showNotification && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed top-4 right-4 z-50 bg-blue-600 text-white px-6 py-3 rounded-lg shadow-xl"
          >
            <p className="text-sm">
              {language === 'en' ? '🇷🇺 Switched to Russian' : '🇺🇸 Switched to English'}
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Section with Gradient */}
      <section className="relative overflow-hidden bg-gradient-to-br from-blue-50 via-purple-50/30 to-white">
        {/* Animated Background Pattern */}
        <div className="absolute inset-0 opacity-40">
          <div className="absolute inset-0" style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, rgb(59 130 246 / 0.15) 1px, transparent 0)`,
            backgroundSize: '40px 40px'
          }} />
        </div>
        
        {/* Floating Shapes */}
        <motion.div 
          className="absolute top-20 left-10 w-72 h-72 bg-blue-200/20 rounded-full blur-3xl"
          animate={{ 
            y: [0, 30, 0],
            scale: [1, 1.1, 1]
          }}
          transition={{ duration: 8, repeat: Infinity }}
        />
        <motion.div 
          className="absolute bottom-20 right-10 w-96 h-96 bg-purple-200/20 rounded-full blur-3xl"
          animate={{ 
            y: [0, -40, 0],
            scale: [1, 1.2, 1]
          }}
          transition={{ duration: 10, repeat: Infinity }}
        />
        
        {/* Top Language Switcher */}
        <div className="absolute top-8 right-8 z-10">
          <motion.button
            onClick={handleLanguageSwitch}
            className="flex items-center gap-2 px-4 py-2 text-sm rounded-lg bg-white/90 hover:bg-white backdrop-blur-md border border-gray-200 shadow-lg transition-all"
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
          >
            <Languages className="w-4 h-4 text-blue-600" />
            <div className="flex items-center gap-1.5">
              <motion.span 
                className={`text-xs tracking-wider transition-all ${language === 'en' ? 'text-blue-600' : 'text-gray-400'}`}
              >
                EN
              </motion.span>
              <span className="text-gray-300">|</span>
              <motion.span 
                className={`text-xs tracking-wider transition-all ${language === 'ru' ? 'text-blue-600' : 'text-gray-400'}`}
              >
                RU
              </motion.span>
            </div>
          </motion.button>
        </div>
        
        <div className="relative max-w-7xl mx-auto px-6 py-20 md:py-32">
          <div className="max-w-5xl mx-auto text-center space-y-8">
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-blue-100 to-purple-100 border border-blue-200/50 backdrop-blur-sm"
            >
              <Sparkles className="w-4 h-4 text-blue-600" />
              <span className="text-sm text-blue-900">{content.badge}</span>
            </motion.div>
            
            {/* Main Headline */}
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-5xl md:text-6xl lg:text-7xl tracking-tight leading-[1.1]"
            >
              <span className="bg-gradient-to-r from-gray-900 via-blue-900 to-purple-900 bg-clip-text text-transparent">
                {content.hero}
              </span>
            </motion.h1>
            
            {/* Subheadline */}
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed"
            >
              {content.subhero}
            </motion.p>
            
            {/* CTAs */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4"
            >
              <Button 
                size="lg" 
                className="text-base px-8 h-12 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 shadow-lg hover:shadow-xl transition-all"
                onClick={() => onNavigate("registration")}
              >
                {content.ctaExplore}
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
              <Button 
                size="lg" 
                variant="outline"
                className="text-base px-8 h-12 border-2 hover:bg-gray-50"
                onClick={() => onNavigate("auth")}
              >
                {content.ctaSignIn}
              </Button>
              <Button 
                size="lg" 
                variant="ghost"
                className="text-base px-8 h-12"
              >
                <Play className="w-4 h-4 mr-2" />
                {content.ctaDemo}
              </Button>
            </motion.div>
            
            {/* Trust Badge */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="flex items-center justify-center gap-2 text-sm text-gray-600 pt-6"
            >
              <Shield className="w-4 h-4 text-green-600" />
              <span>{content.trusted}</span>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Value Propositions - Quick Wins */}
      <section className="max-w-7xl mx-auto px-6 py-16 md:py-24">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl tracking-tight mb-4">
            {content.valueTitle}
          </h2>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { icon: Zap, title: content.value1Title, desc: content.value1Desc, color: "blue" },
            { icon: Globe, title: content.value2Title, desc: content.value2Desc, color: "purple" },
            { icon: Clock, title: content.value3Title, desc: content.value3Desc, color: "green" },
            { icon: Award, title: content.value4Title, desc: content.value4Desc, color: "orange" }
          ].map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
            >
              <Card className="p-6 text-center border-2 hover:border-gray-300 transition-all h-full">
                <div className={`w-12 h-12 rounded-xl bg-${item.color}-100 flex items-center justify-center mx-auto mb-4`}>
                  <item.icon className={`w-6 h-6 text-${item.color}-600`} />
                </div>
                <h3 className="mb-2 text-lg">{item.title}</h3>
                <p className="text-sm text-gray-600">{item.desc}</p>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Main Features Grid */}
      <section className="bg-gray-50 py-20 md:py-32">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <Badge className="mb-4 bg-blue-100 text-blue-700 hover:bg-blue-100">
              {language === 'en' ? 'Complete Toolkit' : 'Полный набор инструментов'}
            </Badge>
            <h2 className="text-4xl md:text-5xl tracking-tight mb-4">
              {content.featuresTitle}
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              {content.featuresSubtitle}
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: Beaker, title: content.feature1, desc: content.feature1Desc, color: "from-blue-500 to-cyan-500", link: "marketplace" },
              { icon: Sparkles, title: content.feature2, desc: content.feature2Desc, color: "from-purple-500 to-pink-500", link: "marketplace" },
              { icon: Package, title: content.feature3, desc: content.feature3Desc, color: "from-green-500 to-emerald-500", link: "packaging" },
              { icon: Factory, title: content.feature4, desc: content.feature4Desc, color: "from-orange-500 to-red-500", link: "factories" },
              { icon: FileText, title: content.feature5, desc: content.feature5Desc, color: "from-indigo-500 to-blue-500", link: "tenders" },
              { icon: FlaskConical, title: content.feature6, desc: content.feature6Desc, color: "from-violet-500 to-purple-500", link: "formulator" },
              { icon: Target, title: content.feature7, desc: content.feature7Desc, color: "from-rose-500 to-pink-500", link: "focus-groups" },
              { icon: MessageSquare, title: content.feature8, desc: content.feature8Desc, color: "from-sky-500 to-blue-500", link: "messages" },
              { icon: LineChart, title: content.feature9, desc: content.feature9Desc, color: "from-teal-500 to-green-500", link: "brand-dashboard" },
              { icon: BookOpen, title: content.feature10, desc: content.feature10Desc, color: "from-amber-500 to-orange-500", link: "learning" }
            ].map((feature, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.05 }}
              >
                <Card 
                  className="p-6 border-2 hover:border-gray-300 hover:shadow-xl transition-all cursor-pointer group h-full"
                  onClick={() => onNavigate(feature.link)}
                >
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                    <feature.icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="mb-3">{feature.title}</h3>
                  <p className="text-sm text-gray-600 leading-relaxed mb-4">
                    {feature.desc}
                  </p>
                  <div className="flex items-center text-sm text-blue-600 group-hover:translate-x-1 transition-transform">
                    <span>{language === 'en' ? 'Learn more' : 'Узнать больше'}</span>
                    <ChevronRight className="w-4 h-4 ml-1" />
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="max-w-7xl mx-auto px-6 py-20 md:py-32">
        <div className="text-center mb-16">
          <Badge className="mb-4 bg-purple-100 text-purple-700 hover:bg-purple-100">
            {language === 'en' ? 'Simple Process' : 'Простой процесс'}
          </Badge>
          <h2 className="text-4xl md:text-5xl tracking-tight mb-4">
            {content.howTitle}
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            {content.howSubtitle}
          </p>
        </div>

        <div className="grid md:grid-cols-5 gap-8">
          {[
            { icon: Search, title: content.step1Title, desc: content.step1Desc, color: "blue" },
            { icon: FlaskConical, title: content.step2Title, desc: content.step2Desc, color: "purple" },
            { icon: FileText, title: content.step3Title, desc: content.step3Desc, color: "green" },
            { icon: TestTube2, title: content.step4Title, desc: content.step4Desc, color: "orange" },
            { icon: Rocket, title: content.step5Title, desc: content.step5Desc, color: "red" }
          ].map((step, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="relative"
            >
              {idx < 4 && (
                <div className="hidden md:block absolute top-12 left-[60%] w-[80%] h-0.5 bg-gradient-to-r from-gray-300 to-transparent" />
              )}
              <div className="text-center">
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br from-${step.color}-500 to-${step.color}-600 flex items-center justify-center mx-auto mb-4 shadow-lg`}>
                  <step.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="mb-2 text-lg">{step.title}</h3>
                <p className="text-sm text-gray-600">{step.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-gradient-to-br from-blue-600 to-purple-600 text-white py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl mb-4">
              {content.statsTitle}
            </h2>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { value: content.stat1, label: content.stat1Label },
              { value: content.stat2, label: content.stat2Label },
              { value: content.stat3, label: content.stat3Label },
              { value: content.stat4, label: content.stat4Label }
            ].map((stat, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="text-center"
              >
                <div className="text-5xl md:text-6xl mb-2">{stat.value}</div>
                <div className="text-blue-100 text-sm md:text-base">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* For Brands & Suppliers - Two Columns */}
      <section className="max-w-7xl mx-auto px-6 py-20 md:py-32">
        <div className="grid md:grid-cols-2 gap-12">
          {/* For Brands */}
          <div>
            <div className="mb-8">
              <Badge className="mb-4 bg-blue-100 text-blue-700 hover:bg-blue-100">
                {language === 'en' ? 'For Brands' : 'Для брендов'}
              </Badge>
              <h2 className="text-3xl md:text-4xl mb-4">
                {content.brandsTitle}
              </h2>
            </div>
            <div className="space-y-4">
              {[
                content.brandsFeature1,
                content.brandsFeature2,
                content.brandsFeature3,
                content.brandsFeature4,
                content.brandsFeature5,
                content.brandsFeature6
              ].map((feature, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.05 }}
                  className="flex items-start gap-3"
                >
                  <CheckCircle2 className="w-6 h-6 text-blue-600 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700">{feature}</span>
                </motion.div>
              ))}
            </div>
            <Button 
              className="mt-8 bg-blue-600 hover:bg-blue-700"
              onClick={() => onNavigate("registration")}
            >
              {language === 'en' ? 'Start as Brand' : 'Начать как бренд'}
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </div>

          {/* For Suppliers */}
          <div>
            <div className="mb-8">
              <Badge className="mb-4 bg-purple-100 text-purple-700 hover:bg-purple-100">
                {language === 'en' ? 'For Suppliers' : 'Для поставщиков'}
              </Badge>
              <h2 className="text-3xl md:text-4xl mb-4">
                {content.suppliersTitle}
              </h2>
            </div>
            <div className="space-y-4">
              {[
                content.suppliersFeature1,
                content.suppliersFeature2,
                content.suppliersFeature3,
                content.suppliersFeature4,
                content.suppliersFeature5,
                content.suppliersFeature6
              ].map((feature, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.05 }}
                  className="flex items-start gap-3"
                >
                  <CheckCircle2 className="w-6 h-6 text-purple-600 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700">{feature}</span>
                </motion.div>
              ))}
            </div>
            <Button 
              className="mt-8 bg-purple-600 hover:bg-purple-700"
              onClick={() => onNavigate("registration")}
            >
              {language === 'en' ? 'Start as Supplier' : 'Начать как поставщик'}
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-gray-50 py-20 md:py-32">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <Badge className="mb-4 bg-green-100 text-green-700 hover:bg-green-100">
              {language === 'en' ? 'Success Stories' : 'Истории успеха'}
            </Badge>
            <h2 className="text-4xl md:text-5xl tracking-tight mb-4">
              {content.testimonialTitle}
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { quote: content.testimonial1, author: content.testimonial1Author, role: content.testimonial1Role },
              { quote: content.testimonial2, author: content.testimonial2Author, role: content.testimonial2Role },
              { quote: content.testimonial3, author: content.testimonial3Author, role: content.testimonial3Role }
            ].map((testimonial, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
              >
                <Card className="p-8 h-full">
                  <Quote className="w-10 h-10 text-blue-200 mb-4" />
                  <p className="text-gray-700 mb-6 leading-relaxed">{testimonial.quote}</p>
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      ))}
                    </div>
                    <p className="font-medium">{testimonial.author}</p>
                    <p className="text-sm text-gray-600">{testimonial.role}</p>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="relative overflow-hidden bg-gradient-to-br from-blue-600 via-purple-600 to-pink-600 text-white py-20 md:py-32">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: `radial-gradient(circle at 2px 2px, white 1px, transparent 0)`,
            backgroundSize: '40px 40px'
          }} />
        </div>

        <div className="relative max-w-4xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl mb-6">
              {content.ctaTitle}
            </h2>
            <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
              {content.ctaSubtitle}
            </p>
            <Button 
              size="lg"
              className="text-base px-10 h-14 bg-white text-blue-600 hover:bg-gray-100 shadow-2xl"
              onClick={() => onNavigate("registration")}
            >
              {content.ctaButton}
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
            <p className="text-sm text-blue-100 mt-4">
              {content.ctaNote}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Footer Tagline */}
      <section className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <p className="text-gray-400 text-sm mb-4">{content.footerTagline}</p>
          <div className="flex items-center justify-center gap-2 text-xs text-gray-500">
            <span>© 2025 CosmoTech by CosmoHome</span>
            <span>·</span>
            <span>{language === 'en' ? 'All rights reserved' : 'Все права защищены'}</span>
          </div>
        </div>
      </section>
    </div>
  );
}

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowRight, ChevronDown, Home, Building2, Package, Languages } from "lucide-react";
import { Button } from "./UI/button";
import { useLanguage } from "@/context/useLanguage";

interface HeroLandingPageProps {
  onNavigate: (view: string) => void;
}

export function HeroLandingPage({ onNavigate }: HeroLandingPageProps) {
  const { language, setLanguage } = useLanguage();
  const [showTooltip, setShowTooltip] = useState(false);
  const [showNotification, setShowNotification] = useState(false);
  
  const handleLanguageSwitch = () => {
    setLanguage(language === 'en' ? 'ru' : 'en');
    setShowNotification(true);
    setTimeout(() => setShowNotification(false), 2000);
  };

  const t = {
    en: {
      home: "Home",
      factories: "Factories",
      packaging: "Packaging",
      byCosmohome: "by CosmoHome",
      headline1: "Rethinking how",
      headline2: "beauty is created.",
      subtitle: "The world's first platform combining formulation, ingredient sourcing, marketplace dynamics, and supplier collaboration — all in one intelligent ecosystem.",
      scrollToExplore: "Scroll to explore",
      ctaButton: "Explore the Platform",
    },
    ru: {
      home: "Главная",
      factories: "Производства",
      packaging: "Упаковка",
      byCosmohome: "от CosmoHome",
      headline1: "Переосмысление того, как",
      headline2: "создаётся красота.",
      subtitle: "Первая в мире платформа, объединяющая формулирование, поиск ингредиентов, динамику маркетплейса и сотрудничество с поставщиками — всё в одной интеллектуальной экосистеме.",
      scrollToExplore: "Прокрутите, чтобы изучить",
      ctaButton: "Изучить платформу",
    }
  };

  const content = t[language];

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-white overflow-hidden relative">
      {/* Animated background gradient orbs */}
      <motion.div
        className="absolute top-0 left-1/4 w-96 h-96 bg-purple-600/20 rounded-full blur-3xl"
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      <motion.div
        className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl"
        animate={{
          scale: [1, 1.3, 1],
          opacity: [0.2, 0.4, 0.2],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 1,
        }}
      />

      {/* Subtle grid pattern */}
      <div 
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
        }}
      />

      {/* Top Navigation */}
      <motion.nav 
        className="relative z-10 flex items-center justify-between px-8 py-6 max-w-7xl mx-auto"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        {/* Logo */}
        <div className="flex items-center gap-3">
          <motion.div 
            className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-600 to-blue-600 flex items-center justify-center"
            whileHover={{ scale: 1.05, rotate: 5 }}
            transition={{ type: "spring", stiffness: 400 }}
          >
            <span className="text-white font-bold text-lg">CT</span>
          </motion.div>
          <div>
            <div className="font-semibold text-lg leading-tight">CosmoTech</div>
            <div className="text-xs text-gray-400 leading-tight">{content.byCosmohome}</div>
          </div>
        </div>

        {/* Navigation Links */}
        <div className="flex items-center gap-6">
          <motion.button
            onClick={() => onNavigate("landing")}
            className="flex items-center gap-2 text-sm text-gray-300 hover:text-white transition-colors"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Home className="w-4 h-4" />
            <span>{content.home}</span>
          </motion.button>
          <motion.button
            onClick={() => onNavigate("factories")}
            className="flex items-center gap-2 text-sm text-gray-300 hover:text-white transition-colors"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Building2 className="w-4 h-4" />
            <span>{content.factories}</span>
          </motion.button>
          <motion.button
            onClick={() => onNavigate("packaging")}
            className="flex items-center gap-2 text-sm text-gray-300 hover:text-white transition-colors"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Package className="w-4 h-4" />
            <span>{content.packaging}</span>
          </motion.button>
          
          {/* Language Switcher */}
          <div className="relative">
            <motion.button
              onClick={handleLanguageSwitch}
              className="flex items-center gap-2 px-4 py-2 text-sm rounded-lg bg-gradient-to-r from-white/10 to-white/5 hover:from-white/20 hover:to-white/10 text-white transition-all backdrop-blur-sm border border-white/20 shadow-lg"
              whileHover={{ scale: 1.05, y: -1 }}
              whileTap={{ scale: 0.95 }}
              title={language === 'en' ? 'Переключить на русский' : 'Switch to English'}
            >
              <Languages className="w-4 h-4" />
              <div className="flex items-center gap-1.5">
                <motion.span 
                  className={`text-xs tracking-wider transition-opacity ${language === 'en' ? 'opacity-100' : 'opacity-50'}`}
                  animate={{ opacity: language === 'en' ? 1 : 0.5 }}
                >
                  EN
                </motion.span>
                <span className="text-white/40">|</span>
                <motion.span 
                  className={`text-xs tracking-wider transition-opacity ${language === 'ru' ? 'opacity-100' : 'opacity-50'}`}
                  animate={{ opacity: language === 'ru' ? 1 : 0.5 }}
                >
                  RU
                </motion.span>
              </div>
            </motion.button>
            
            {/* Active language indicator */}
            <motion.div
              className="absolute -bottom-1 left-1/2 w-8 h-0.5 bg-gradient-to-r from-purple-400 to-blue-400 rounded-full"
              initial={false}
              animate={{ 
                x: language === 'en' ? '-150%' : '50%',
              }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
            />
          </div>
        </div>
      </motion.nav>

      {/* Hero Content */}
      <div className="relative z-10 flex flex-col items-center justify-center min-h-[calc(100vh-88px)] px-6 text-center">
        <motion.div
          className="max-w-5xl mx-auto space-y-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <div className="inline-block">
              <div className="text-xs tracking-wider text-gray-400 uppercase mb-2">
                CosmoTech
              </div>
              <div className="text-xs tracking-wider text-gray-500 uppercase">
                BY COSMOHOME
              </div>
            </div>
          </motion.div>

          {/* Main Headline */}
          <motion.div
            className="space-y-4"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
          >
            <h1 className="text-6xl md:text-7xl lg:text-8xl tracking-tight leading-tight">
              <motion.span 
                className="block text-white"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.6 }}
              >
                {content.headline1}
              </motion.span>
              <motion.span 
                className="block bg-gradient-to-r from-purple-400 via-blue-400 to-purple-500 bg-clip-text text-transparent"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.7 }}
              >
                {content.headline2}
              </motion.span>
            </h1>
          </motion.div>

          {/* Subtitle */}
          <motion.p
            className="text-lg md:text-xl text-gray-400 max-w-3xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.9 }}
          >
            {content.subtitle}
          </motion.p>

          {/* Scroll indicator */}
          <motion.div
            className="flex flex-col items-center gap-2 pt-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 1.1 }}
          >
            <span className="text-xs text-gray-500 uppercase tracking-wider">
              {content.scrollToExplore}
            </span>
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              <ChevronDown className="w-5 h-5 text-gray-600" />
            </motion.div>
          </motion.div>

          {/* CTA Button */}
          <motion.div
            className="pt-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.2 }}
          >
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Button
                size="lg"
                className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white px-10 py-6 text-base shadow-lg shadow-purple-500/30"
                onClick={() => onNavigate("landing")}
              >
                {content.ctaButton}
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>

      {/* Floating particles */}
      {[...Array(20)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 bg-white/30 rounded-full"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
          animate={{
            y: [0, -30, 0],
            opacity: [0.2, 0.6, 0.2],
          }}
          transition={{
            duration: 3 + Math.random() * 4,
            repeat: Infinity,
            delay: Math.random() * 2,
            ease: "easeInOut",
          }}
        />
      ))}

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-slate-950 to-transparent pointer-events-none" />
      
      {/* Language Switch Notification */}
      <AnimatePresence>
        {showNotification && (
          <motion.div
            className="fixed top-8 left-1/2 -translate-x-1/2 z-50 px-6 py-3 bg-white text-slate-900 rounded-full shadow-2xl flex items-center gap-3"
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -50 }}
            transition={{ duration: 0.3 }}
          >
            <Languages className="w-5 h-5 text-purple-600" />
            <span className="font-medium">
              {language === 'en' ? 'Language changed to English' : 'Язык изменён на русский'}
            </span>
          </motion.div>
        )}
      </AnimatePresence>
      
      {/* Floating Language Switcher (Bottom Right) */}
      <motion.div
        className="fixed bottom-8 right-8 z-50"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, delay: 1.5 }}
        onMouseEnter={() => setShowTooltip(true)}
        onMouseLeave={() => setShowTooltip(false)}
      >
        {/* Tooltip */}
        <AnimatePresence>
          {showTooltip && (
            <motion.div
              className="absolute bottom-full right-0 mb-3 px-4 py-2 bg-white text-slate-900 text-sm rounded-lg shadow-xl whitespace-nowrap"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              transition={{ duration: 0.2 }}
            >
              <div className="font-medium">
                {language === 'en' ? 'Переключить на русский язык' : 'Switch to English'}
              </div>
              {/* Arrow */}
              <div className="absolute top-full right-6 -mt-px">
                <div className="w-2 h-2 bg-white transform rotate-45" />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
        
        <motion.button
          onClick={handleLanguageSwitch}
          className="group relative flex items-center gap-3 px-5 py-3 rounded-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white shadow-2xl shadow-purple-500/50 transition-all"
          whileHover={{ scale: 1.1, rotate: 5 }}
          whileTap={{ scale: 0.9 }}
        >
          <Languages className="w-5 h-5" />
          <div className="flex items-center gap-2 overflow-hidden">
            <motion.span
              className="text-sm font-medium whitespace-nowrap"
              key={language}
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -20, opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              {language === 'en' ? 'Русский' : 'English'}
            </motion.span>
          </div>
          
          {/* Animated ring on hover */}
          <motion.div
            className="absolute inset-0 rounded-full border-2 border-white/30"
            initial={{ scale: 1, opacity: 0 }}
            whileHover={{ scale: 1.2, opacity: 1 }}
            transition={{ duration: 0.3 }}
          />
          
          {/* Pulse animation */}
          <motion.div
            className="absolute inset-0 rounded-full bg-white/20"
            animate={{
              scale: [1, 1.3, 1],
              opacity: [0.5, 0, 0.5],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        </motion.button>
      </motion.div>
    </div>
  );
}

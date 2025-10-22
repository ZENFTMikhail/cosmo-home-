
import { 
  ShoppingCart, 
  ShoppingBag,
  Gavel,
  FileText,
  Users,
  Factory,
  FolderKanban,
  GraduationCap,

  Package,
  Building2,
  ArrowRight,
  Sparkles,
  Clock,
  CheckCircle,
  AlertCircle
} from 'lucide-react';
import { Card } from './UI/card';
import { Button } from './UI/button';
import { useLanguage } from '@/context/useLanguage';
import { motion } from 'motion/react';

interface MainDashboardProps {
  onNavigate: (view: string) => void;
  userType: 'individual' | 'company';
  userMode: 'buyer' | 'seller';
}

export function MainDashboard({ onNavigate, userType }: MainDashboardProps) {
  const { language } = useLanguage();

  const content = {
    en: {
      title: 'Dashboard',
      subtitle: 'Quick access to all platform features',
      marketplace: 'Marketplace',
      marketplaceBuyer: 'Browse & Buy Materials',
      marketplaceBuyerDesc: 'Explore 10,000+ raw materials, packaging, and ingredients',
      marketplaceSeller: 'Sell Your Products',
      marketplaceSellerDesc: 'List products, manage inventory, and receive orders',
      tenders: 'Tenders & RFQs',
      tendersBuyer: 'Post Procurement Requests',
      tendersBuyerDesc: 'Create RFQs and receive competitive proposals',
      tendersSeller: 'Respond to Tenders',
      tendersSellerDesc: 'Browse active tenders and submit your proposals',
      directory: 'Suppliers & Manufacturers',
      directoryDesc: 'Browse verified suppliers and contract manufacturers',
      contractMfg: 'Contract Manufacturing',
      contractMfgBuyer: 'Find Manufacturing Partners',
      contractMfgBuyerDesc: 'Post manufacturing requests and get quotes',
      contractMfgSeller: 'Offer Manufacturing Services',
      contractMfgSellerDesc: 'Showcase capabilities and respond to requests',
      projects: 'Projects',
      projectsDesc: 'Manage product development and testing campaigns',
      learning: 'Learning Center',
      learningDesc: 'Tutorials, guides, and industry knowledge',
      quickStats: 'Quick Stats',
      recentActivity: 'Recent Activity',
      asBuyer: 'As Buyer',
      asSeller: 'As Seller',
      viewAll: 'View All',
      getStarted: 'Get Started',
      activeOrders: 'Active Orders',
      activeTenders: 'Active Tenders',
      newMessages: 'New Messages',
      pendingProjects: 'Projects in Progress'
    },
    ru: {
      title: 'Панель управления',
      subtitle: 'Быстрый доступ ко всем функциям платформы',
      marketplace: 'Маркетплейс',
      marketplaceBuyer: 'Просмотр и покупка',
      marketplaceBuyerDesc: 'Исследуйте 10,000+ сырья, упаковки и ингредиентов',
      marketplaceSeller: 'Продажа товаров',
      marketplaceSellerDesc: 'Размещайте товары, управляйте инвентарём, получайте заказы',
      tenders: 'Тендеры и закупки',
      tendersBuyer: 'Размещение запросов',
      tendersBuyerDesc: 'Создавайте запросы и получайте конкурентные предложения',
      tendersSeller: 'Ответы на тендеры',
      tendersSellerDesc: 'Просматривайте активные тендеры и отправляйте предложения',
      directory: 'Поставщики и производители',
      directoryDesc: 'Просмотр проверенных поставщиков и контрактных производств',
      contractMfg: 'Контрактное производство',
      contractMfgBuyer: 'Поиск производственных партнёров',
      contractMfgBuyerDesc: 'Размещайте запросы на производство и получайте расценки',
      contractMfgSeller: 'Предложение производственных услуг',
      contractMfgSellerDesc: 'Покажите возможности и отвечайте на запросы',
      projects: 'Проекты',
      projectsDesc: 'Управление разработкой продуктов и тестированием',
      learning: 'Центр обучения',
      learningDesc: 'Уроки, руководства и знания индустрии',
      quickStats: 'Быстрая статистика',
      recentActivity: 'Недавняя активность',
      asBuyer: 'Как покупатель',
      asSeller: 'Как продавец',
      viewAll: 'Смотреть всё',
      getStarted: 'Начать',
      activeOrders: 'Активные заказы',
      activeTenders: 'Активные тендеры',
      newMessages: 'Новые сообщения',
      pendingProjects: 'Проекты в работе'
    }
  };

  const t = content[language];

  // Mock stats
  const stats = {
    activeOrders: 3,
    activeTenders: 2,
    newMessages: 5,
    pendingProjects: 4
  };

  const mainSections = [
    // Marketplace
    {
      id: 'marketplace',
      icon: ShoppingCart,
      title: t.marketplace,
      color: 'blue',
      gradientFrom: 'from-blue-500',
      gradientTo: 'to-cyan-500',
      buyer: {
        title: t.marketplaceBuyer,
        description: t.marketplaceBuyerDesc,
        action: 'marketplace-hub',
        icon: ShoppingCart
      },
      seller: {
        title: t.marketplaceSeller,
        description: t.marketplaceSellerDesc,
        action: 'seller-cabinet',
        icon: ShoppingBag
      }
    },
    // Tenders
    {
      id: 'tenders',
      icon: Gavel,
      title: t.tenders,
      color: 'purple',
      gradientFrom: 'from-purple-500',
      gradientTo: 'to-pink-500',
      buyer: {
        title: t.tendersBuyer,
        description: t.tendersBuyerDesc,
        action: 'tenders',
        icon: FileText
      },
      seller: {
        title: t.tendersSeller,
        description: t.tendersSellerDesc,
        action: 'tenders',
        icon: Gavel
      }
    },
    // Suppliers & Manufacturers Directory
    {
      id: 'directory',
      icon: Building2,
      title: t.directory,
      color: 'green',
      gradientFrom: 'from-green-500',
      gradientTo: 'to-emerald-500',
      universal: {
        title: t.directory,
        description: t.directoryDesc,
        action: 'suppliers-directory',
        icon: Users
      }
    },
    // Contract Manufacturing
    {
      id: 'contract-mfg',
      icon: Factory,
      title: t.contractMfg,
      color: 'orange',
      gradientFrom: 'from-orange-500',
      gradientTo: 'to-red-500',
      buyer: {
        title: t.contractMfgBuyer,
        description: t.contractMfgBuyerDesc,
        action: 'contract-manufacturing',
        icon: FileText
      },
      seller: {
        title: t.contractMfgSeller,
        description: t.contractMfgSellerDesc,
        action: 'contract-manufacturing',
        icon: Factory
      }
    },
    // Projects
    {
      id: 'projects',
      icon: FolderKanban,
      title: t.projects,
      color: 'indigo',
      gradientFrom: 'from-indigo-500',
      gradientTo: 'to-purple-500',
      universal: {
        title: t.projects,
        description: t.projectsDesc,
        action: 'projects',
        icon: FolderKanban
      }
    },
    // Learning Center
    {
      id: 'learning',
      icon: GraduationCap,
      title: t.learning,
      color: 'pink',
      gradientFrom: 'from-pink-500',
      gradientTo: 'to-rose-500',
      universal: {
        title: t.learning,
        description: t.learningDesc,
        action: 'learning-center',
        icon: GraduationCap
      }
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h1 className="text-4xl mb-2">{t.title}</h1>
            <p className="text-xl text-gray-600">{t.subtitle}</p>
          </motion.div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Quick Stats */}
        {userType === 'company' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mb-8"
          >
            <h2 className="text-xl mb-4">{t.quickStats}</h2>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <Card className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600">{t.activeOrders}</p>
                    <p className="text-3xl mt-1">{stats.activeOrders}</p>
                  </div>
                  <Package className="w-10 h-10 text-blue-500" />
                </div>
              </Card>
              <Card className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600">{t.activeTenders}</p>
                    <p className="text-3xl mt-1">{stats.activeTenders}</p>
                  </div>
                  <Gavel className="w-10 h-10 text-purple-500" />
                </div>
              </Card>
              <Card className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600">{t.newMessages}</p>
                    <p className="text-3xl mt-1">{stats.newMessages}</p>
                  </div>
                  <AlertCircle className="w-10 h-10 text-orange-500" />
                </div>
              </Card>
              <Card className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600">{t.pendingProjects}</p>
                    <p className="text-3xl mt-1">{stats.pendingProjects}</p>
                  </div>
                  <FolderKanban className="w-10 h-10 text-indigo-500" />
                </div>
              </Card>
            </div>
          </motion.div>
        )}

        {/* Main Navigation Sections */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {mainSections.map((section, index) => (
            <motion.div
              key={section.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 + index * 0.05 }}
            >
              {/* Universal Section (no buyer/seller split) */}
              {section.universal && (
                <Card className="h-full hover:shadow-lg transition-all duration-300 overflow-hidden group">
                  <div className={`h-2 bg-gradient-to-r ${section.gradientFrom} ${section.gradientTo}`} />
                  <div className="p-6">
                    <div className="flex items-center gap-3 mb-4">
                      <div className={`p-3 rounded-lg bg-gradient-to-br ${section.gradientFrom} ${section.gradientTo}`}>
                        <section.universal.icon className="w-6 h-6 text-white" />
                      </div>
                      <h3 className="text-xl">{section.universal.title}</h3>
                    </div>
                    <p className="text-gray-600 mb-6">{section.universal.description}</p>
                    <Button
                      onClick={() => onNavigate(section.universal.action)}
                      className="w-full bg-gradient-to-r from-gray-900 to-gray-700 hover:from-gray-800 hover:to-gray-600"
                    >
                      {t.getStarted}
                      <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </div>
                </Card>
              )}

              {/* Buyer/Seller Split Section */}
              {!section.universal && (
                <Card className="h-full hover:shadow-lg transition-all duration-300 overflow-hidden">
                  <div className={`h-2 bg-gradient-to-r ${section.gradientFrom} ${section.gradientTo}`} />
                  <div className="p-6">
                    <div className="flex items-center gap-3 mb-6">
                      <div className={`p-3 rounded-lg bg-gradient-to-br ${section.gradientFrom} ${section.gradientTo}`}>
                        <section.icon className="w-6 h-6 text-white" />
                      </div>
                      <h3 className="text-xl">{section.title}</h3>
                    </div>

                    {/* Buyer Mode */}
                    <div className="mb-4 p-4 bg-blue-50 rounded-lg border border-blue-100">
                      <div className="flex items-center gap-2 mb-2">
                        <ShoppingCart className="w-4 h-4 text-blue-600" />
                        <p className="text-sm text-blue-900">{t.asBuyer}</p>
                      </div>
                      <p className="text-sm mb-3">{section.buyer.description}</p>
                      <Button
                        size="sm"
                        onClick={() => onNavigate(section.buyer.action)}
                        className="w-full bg-blue-600 hover:bg-blue-700"
                      >
                        {section.buyer.title}
                        <ArrowRight className="w-4 h-4 ml-2" />
                      </Button>
                    </div>

                    {/* Seller Mode */}
                    {userType === 'company' && (
                      <div className="p-4 bg-purple-50 rounded-lg border border-purple-100">
                        <div className="flex items-center gap-2 mb-2">
                          <ShoppingBag className="w-4 h-4 text-purple-600" />
                          <p className="text-sm text-purple-900">{t.asSeller}</p>
                        </div>
                        <p className="text-sm mb-3">{section.seller.description}</p>
                        <Button
                          size="sm"
                          onClick={() => onNavigate(section.seller.action)}
                          className="w-full bg-purple-600 hover:bg-purple-700"
                        >
                          {section.seller.title}
                          <ArrowRight className="w-4 h-4 ml-2" />
                        </Button>
                      </div>
                    )}
                  </div>
                </Card>
              )}
            </motion.div>
          ))}
        </div>

        {/* Recent Activity (Company only) */}
        {userType === 'company' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="mt-8"
          >
            <Card className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl">{t.recentActivity}</h2>
                <Button variant="outline" size="sm">
                  {t.viewAll}
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
              <div className="space-y-4">
                <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                  <div className="flex-1">
                    <p className="text-sm">
                      {language === 'en' ? 'Order #1234 completed' : 'Заказ #1234 завершён'}
                    </p>
                    <p className="text-xs text-gray-500">
                      {language === 'en' ? '2 hours ago' : '2 часа назад'}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg">
                  <Clock className="w-5 h-5 text-orange-600" />
                  <div className="flex-1">
                    <p className="text-sm">
                      {language === 'en' ? 'New proposal received for Tender #5678' : 'Новое предложение для тендера #5678'}
                    </p>
                    <p className="text-xs text-gray-500">
                      {language === 'en' ? '5 hours ago' : '5 часов назад'}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg">
                  <Sparkles className="w-5 h-5 text-blue-600" />
                  <div className="flex-1">
                    <p className="text-sm">
                      {language === 'en' ? 'New supplier match found' : 'Найден новый подходящий поставщик'}
                    </p>
                    <p className="text-xs text-gray-500">
                      {language === 'en' ? '1 day ago' : '1 день назад'}
                    </p>
                  </div>
                </div>
              </div>
            </Card>
          </motion.div>
        )}
      </div>
    </div>
  );
}

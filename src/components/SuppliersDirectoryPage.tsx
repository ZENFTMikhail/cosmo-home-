import { useState } from 'react';
import { 
  Search, 

  MapPin, 
  Star, 
  Building2,
  Factory,
  Package,
  CheckCircle,
  ArrowRight,

  Award,

  Briefcase
} from 'lucide-react';
import { Card } from './UI/card';
import { Button } from './UI/button';
import { Input } from './UI/input';
import { Badge } from './UI/badge';
import { Tabs, TabsList, TabsTrigger,  } from './UI/tabs';
import { Avatar, AvatarFallback } from './UI/avatar';
import { useLanguage } from '@/context/useLanguage';
import { motion } from 'motion/react';

interface SuppliersDirectoryPageProps {
  onNavigate: (view: string) => void;
}

export function SuppliersDirectoryPage({ onNavigate }: SuppliersDirectoryPageProps) {
  const { language } = useLanguage();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedType, setSelectedType] = useState<'all' | 'suppliers' | 'manufacturers'>('all');


  const content = {
    en: {
      title: 'Suppliers & Manufacturers Directory',
      subtitle: 'Verified suppliers and contract manufacturers',
      search: 'Search by name, location, or capabilities...',
      all: 'All',
      suppliers: 'Suppliers',
      manufacturers: 'Manufacturers',
      both: 'Both',
      filters: 'Filters',
      category: 'Category',
      location: 'Location',
      certifications: 'Certifications',
      verified: 'Verified',
      rating: 'Rating',
      reviews: 'Reviews',
      moq: 'MOQ',
      leadTime: 'Lead Time',
      viewProfile: 'View Profile',
      contact: 'Contact',
      categories: {
        all: 'All Categories',
        rawMaterials: 'Raw Materials',
        packaging: 'Packaging',
        skincare: 'Skincare Manufacturing',
        haircare: 'Haircare Manufacturing',
        colorCosmetics: 'Color Cosmetics',
        fragrances: 'Fragrances',
        natural: 'Natural/Organic',
        private: 'Private Label'
      },
      supplierType: 'Supplier',
      manufacturerType: 'Manufacturer',
      noResults: 'No suppliers or manufacturers found',
      tryAdjusting: 'Try adjusting your filters or search query'
    },
    ru: {
      title: 'Каталог поставщиков и производителей',
      subtitle: 'Проверенные поставщики и контрактные производства',
      search: 'Поиск по названию, локации или возможностям...',
      all: 'Все',
      suppliers: 'Поставщики',
      manufacturers: 'Производители',
      both: 'Оба',
      filters: 'Фильтры',
      category: 'Категория',
      location: 'Локация',
      certifications: 'Сертификаты',
      verified: 'Проверено',
      rating: 'Рейтинг',
      reviews: 'Отзывов',
      moq: 'MOQ',
      leadTime: 'Срок',
      viewProfile: 'Профиль',
      contact: 'Связаться',
      categories: {
        all: 'Все категории',
        rawMaterials: 'Сырьё',
        packaging: 'Упаковка',
        skincare: 'Производство косметики',
        haircare: 'Производство ухода за волосами',
        colorCosmetics: 'Декоративная косметика',
        fragrances: 'Ароматы',
        natural: 'Натуральное/Органическое',
        private: 'Private Label'
      },
      supplierType: 'Поставщик',
      manufacturerType: 'Производитель',
      noResults: 'Поставщики или производители не найдены',
      tryAdjusting: 'Попробуйте изменить фильтры или поисковый запрос'
    }
  };

  const t = content[language];

  // Mock data
  const companies = [
    {
      id: 1,
      name: 'PureFormula Labs',
      type: 'both', // supplier and manufacturer
      logo: 'PF',
      rating: 4.8,
      reviewCount: 127,
      location: 'Los Angeles, CA, USA',
      verified: true,
      categories: ['Raw Materials', 'Skincare Manufacturing'],
      certifications: ['GMP Certified', 'FDA Registered', 'USDA Organic'],
      moq: '3,000 units',
      leadTime: '6-8 weeks',
      description: 'Premium raw materials supplier and contract manufacturer specializing in natural formulations.',
      specialties: ['Enzyme-based products', 'Anti-aging serums', 'Natural cleansers']
    },
    {
      id: 2,
      name: 'BioBeauty Manufacturing',
      type: 'manufacturer',
      logo: 'BB',
      rating: 4.9,
      reviewCount: 203,
      location: 'San Diego, CA, USA',
      verified: true,
      categories: ['Skincare Manufacturing', 'Haircare Manufacturing'],
      certifications: ['ISO 22716', 'COSMOS Organic', 'Cruelty Free'],
      moq: '5,000 units',
      leadTime: '8-10 weeks',
      description: 'Full-service contract manufacturer with expertise in organic and natural formulations.',
      specialties: ['Organic skincare', 'Vegan formulas', 'Clean beauty']
    },
    {
      id: 3,
      name: 'Global Ingredients Corp',
      type: 'supplier',
      logo: 'GI',
      rating: 4.7,
      reviewCount: 89,
      location: 'New York, NY, USA',
      verified: true,
      categories: ['Raw Materials', 'Fragrances'],
      certifications: ['ISO 9001', 'Halal', 'Kosher'],
      moq: '10 kg',
      leadTime: '2-3 weeks',
      description: 'Leading supplier of specialty ingredients and fragrance compounds.',
      specialties: ['Rare botanicals', 'Essential oils', 'Active ingredients']
    },
    {
      id: 4,
      name: 'Eco Packaging Solutions',
      type: 'supplier',
      logo: 'EP',
      rating: 4.6,
      reviewCount: 156,
      location: 'Portland, OR, USA',
      verified: true,
      categories: ['Packaging'],
      certifications: ['FSC Certified', 'Recyclable', 'Biodegradable'],
      moq: '1,000 units',
      leadTime: '4-5 weeks',
      description: 'Sustainable packaging solutions for beauty and cosmetics brands.',
      specialties: ['Eco-friendly materials', 'Custom design', 'Airless pumps']
    },
    {
      id: 5,
      name: 'Coastal Cosmetics Co.',
      type: 'both',
      logo: 'CC',
      rating: 4.5,
      reviewCount: 92,
      location: 'Miami, FL, USA',
      verified: true,
      categories: ['Color Cosmetics', 'Private Label'],
      certifications: ['GMP', 'FDA', 'Vegan Certified'],
      moq: '10,000 units',
      leadTime: '10-12 weeks',
      description: 'Private label manufacturer and ingredient supplier for color cosmetics.',
      specialties: ['Lipsticks', 'Foundations', 'Eye products']
    },
    {
      id: 6,
      name: 'NaturSource Extracts',
      type: 'supplier',
      logo: 'NS',
      rating: 4.9,
      reviewCount: 201,
      location: 'Boulder, CO, USA',
      verified: true,
      categories: ['Raw Materials', 'Natural/Organic'],
      certifications: ['USDA Organic', 'Non-GMO', 'Fair Trade'],
      moq: '5 kg',
      leadTime: '1-2 weeks',
      description: 'Certified organic botanical extracts and natural ingredients.',
      specialties: ['Plant extracts', 'Herbal actives', 'Cold-pressed oils']
    },
    {
      id: 7,
      name: 'Precision Manufacturing Labs',
      type: 'manufacturer',
      logo: 'PM',
      rating: 4.8,
      reviewCount: 178,
      location: 'Chicago, IL, USA',
      verified: true,
      categories: ['Skincare Manufacturing', 'Haircare Manufacturing'],
      certifications: ['ISO 22716', 'GMP', 'Leaping Bunny'],
      moq: '2,000 units',
      leadTime: '6-7 weeks',
      description: 'State-of-the-art manufacturing facility with R&D capabilities.',
      specialties: ['Advanced formulations', 'Testing services', 'R&D support']
    },
    {
      id: 8,
      name: 'Silk Road Ingredients',
      type: 'supplier',
      logo: 'SR',
      rating: 4.7,
      reviewCount: 134,
      location: 'San Francisco, CA, USA',
      verified: true,
      categories: ['Raw Materials', 'Fragrances'],
      certifications: ['ISO 9001', 'REACH Compliant', 'IFRA Certified'],
      moq: '25 kg',
      leadTime: '3-4 weeks',
      description: 'Exotic ingredients and rare botanicals from around the world.',
      specialties: ['Asian botanicals', 'Rare oils', 'Exotic extracts']
    }
  ];

  const filteredCompanies = companies.filter(company => {
    const matchesSearch = searchQuery === '' || 
      company.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      company.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
      company.specialties.some(s => s.toLowerCase().includes(searchQuery.toLowerCase()));
    
    const matchesType = selectedType === 'all' || 
      (selectedType === 'suppliers' && (company.type === 'supplier' || company.type === 'both')) ||
      (selectedType === 'manufacturers' && (company.type === 'manufacturer' || company.type === 'both'));
    
    return matchesSearch && matchesType;
  });

  const getTypeIcon = (type: string) => {
    if (type === 'both') return <Briefcase className="w-4 h-4" />;
    if (type === 'manufacturer') return <Factory className="w-4 h-4" />;
    return <Package className="w-4 h-4" />;
  };

  const getTypeBadgeColor = (type: string) => {
    if (type === 'both') return 'bg-purple-100 text-purple-700';
    if (type === 'manufacturer') return 'bg-orange-100 text-orange-700';
    return 'bg-blue-100 text-blue-700';
  };

  const getTypeLabel = (type: string) => {
    if (type === 'both') return t.both;
    if (type === 'manufacturer') return t.manufacturerType;
    return t.supplierType;
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-br from-blue-600 to-purple-600 text-white">
        <div className="max-w-7xl mx-auto px-6 py-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h1 className="text-5xl mb-4">{t.title}</h1>
            <p className="text-xl text-blue-100">{t.subtitle}</p>
          </motion.div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Search and Filters */}
        <Card className="p-6 mb-8">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <Input
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t.search}
                className="pl-10"
              />
            </div>
            <Tabs value={selectedType} onValueChange={(v) => setSelectedType(v as any)} className="w-full md:w-auto">
              <TabsList>
                <TabsTrigger value="all">{t.all}</TabsTrigger>
                <TabsTrigger value="suppliers">
                  <Package className="w-4 h-4 mr-2" />
                  {t.suppliers}
                </TabsTrigger>
                <TabsTrigger value="manufacturers">
                  <Factory className="w-4 h-4 mr-2" />
                  {t.manufacturers}
                </TabsTrigger>
              </TabsList>
            </Tabs>
          </div>
        </Card>

        {/* Results Count */}
        <div className="mb-6">
          <p className="text-gray-600">
            {language === 'en' 
              ? `${filteredCompanies.length} companies found`
              : `Найдено компаний: ${filteredCompanies.length}`
            }
          </p>
        </div>

        {/* Companies Grid */}
        {filteredCompanies.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredCompanies.map((company, index) => (
              <motion.div
                key={company.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
              >
                <Card className="h-full hover:shadow-lg transition-all duration-300">
                  <div className="p-6">
                    {/* Header */}
                    <div className="flex items-start gap-4 mb-4">
                      <Avatar className="w-16 h-16">
                        <AvatarFallback className="bg-gradient-to-br from-blue-500 to-purple-500 text-white text-xl">
                          {company.logo}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="text-xl">{company.name}</h3>
                          {company.verified && (
                            <CheckCircle className="w-5 h-5 text-green-600" />
                          )}
                        </div>
                        <div className="flex items-center gap-2 text-sm text-gray-600">
                          <MapPin className="w-4 h-4" />
                          {company.location}
                        </div>
                        <div className="flex items-center gap-2 mt-1">
                          <Badge className={getTypeBadgeColor(company.type)}>
                            {getTypeIcon(company.type)}
                            <span className="ml-1">{getTypeLabel(company.type)}</span>
                          </Badge>
                        </div>
                      </div>
                    </div>

                    {/* Rating */}
                    <div className="flex items-center gap-2 mb-4">
                      <div className="flex items-center gap-1">
                        <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                        <span>{company.rating}</span>
                      </div>
                      <span className="text-sm text-gray-600">
                        ({company.reviewCount} {t.reviews})
                      </span>
                    </div>

                    {/* Description */}
                    <p className="text-sm text-gray-700 mb-4">{company.description}</p>

                    {/* Categories */}
                    <div className="flex flex-wrap gap-2 mb-4">
                      {company.categories.map((cat, idx) => (
                        <Badge key={idx} variant="outline" className="text-xs">
                          {cat}
                        </Badge>
                      ))}
                    </div>

                    {/* Certifications */}
                    <div className="flex flex-wrap gap-2 mb-4">
                      {company.certifications.map((cert, idx) => (
                        <Badge key={idx} className="bg-green-100 text-green-700 text-xs">
                          <Award className="w-3 h-3 mr-1" />
                          {cert}
                        </Badge>
                      ))}
                    </div>

                    {/* Specialties */}
                    <div className="mb-4">
                      <p className="text-xs text-gray-600 mb-2">
                        {language === 'en' ? 'Specialties:' : 'Специализация:'}
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {company.specialties.map((spec, idx) => (
                          <span key={idx} className="text-xs bg-gray-100 px-2 py-1 rounded">
                            {spec}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Details */}
                    {company.moq && (
                      <div className="grid grid-cols-2 gap-4 mb-4 text-sm">
                        <div>
                          <p className="text-gray-600">{t.moq}</p>
                          <p>{company.moq}</p>
                        </div>
                        <div>
                          <p className="text-gray-600">{t.leadTime}</p>
                          <p>{company.leadTime}</p>
                        </div>
                      </div>
                    )}

                    {/* Actions */}
                    <div className="flex gap-3">
                      <Button 
                        className="flex-1"
                        onClick={() => onNavigate('supplier-profile', company.id)}
                      >
                        {t.viewProfile}
                        <ArrowRight className="w-4 h-4 ml-2" />
                      </Button>
                      <Button 
                        variant="outline"
                        onClick={() => onNavigate('messages')}
                      >
                        {t.contact}
                      </Button>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        ) : (
          <Card className="p-12 text-center">
            <Building2 className="w-16 h-16 mx-auto text-gray-400 mb-4" />
            <h3 className="text-xl mb-2">{t.noResults}</h3>
            <p className="text-gray-600 mb-6">{t.tryAdjusting}</p>
            <Button onClick={() => { setSearchQuery(''); setSelectedType('all'); }}>
              {language === 'en' ? 'Clear Filters' : 'Очистить фильтры'}
            </Button>
          </Card>
        )}
      </div>
    </div>
  );
}

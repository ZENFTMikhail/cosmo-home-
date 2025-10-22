import { useState } from "react";
import { Plus, MessageSquare, Clock, CheckCircle, Filter, Search, MoreHorizontal, Star, Package, MapPin, TrendingUp } from "lucide-react";
import { Button } from "./UI/button";
import { Card } from "./UI/card";
import { Input } from "./UI/input";
import { Tabs, TabsList, TabsTrigger } from "./UI/tabs";
import { Badge } from "./UI/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "./UI/dialog";
import { Label } from "./UI/label";
import { Textarea } from "./UI/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./UI/select";
import { Avatar, AvatarFallback } from "./UI/avatar";
import { useLanguage } from "@/context/useLanguage";

interface BrandDashboardProps {
  onNavigate: (view: string) => void;
}

const mockRFQs = [
  {
    id: 1,
    title: "Contract manufacturer needed for enzyme face wash",
    description: "Looking for experienced CMO to produce enzyme-based facial cleanser. Target: 10,000 units initial order.",
    status: "active",
    responses: 12,
    deadline: "2025-10-25",
    category: "Skincare",
    createdAt: "2025-10-08"
  },
  {
    id: 2,
    title: "Looking for partner to produce 10,000 lip balms",
    description: "Natural lip balm formulation ready. Need manufacturer with organic certification.",
    status: "active",
    responses: 8,
    deadline: "2025-10-30",
    category: "Color Cosmetics",
    createdAt: "2025-10-09"
  },
  {
    id: 3,
    title: "Custom serum production with peptides",
    description: "Anti-aging serum with specific peptide complex. MOQ 5,000 units.",
    status: "closed",
    responses: 15,
    deadline: "2025-10-10",
    category: "Skincare",
    createdAt: "2025-10-01"
  },
  {
    id: 4,
    title: "Body butter manufacturing - vegan formula",
    description: "Seeking manufacturer for vegan body butter. Leaping Bunny certification required.",
    status: "draft",
    responses: 0,
    deadline: "2025-11-01",
    category: "Body Care",
    createdAt: "2025-10-11"
  }
];

const mockResponses = [
  {
    id: 1,
    companyName: "PureFormula Labs",
    logo: "PF",
    rating: 4.8,
    reviews: 127,
    price: "$8,500 - $12,000",
    moq: "5,000 units",
    leadTime: "8-10 weeks",
    location: "Los Angeles, CA",
    capabilities: ["GMP Certified", "FDA Registered", "Organic"],
    message: "We specialize in enzyme-based formulations with 15+ years experience. Can provide samples within 2 weeks."
  },
  {
    id: 2,
    companyName: "BioBeauty Manufacturing",
    logo: "BB",
    rating: 4.9,
    reviews: 203,
    price: "$7,800 - $11,500",
    moq: "3,000 units",
    leadTime: "6-8 weeks",
    location: "San Diego, CA",
    capabilities: ["ISO 22716", "USDA Organic", "Cruelty Free"],
    message: "Fast turnaround with competitive pricing. We have extensive experience with enzymatic cleansers."
  },
  {
    id: 3,
    companyName: "Coastal Cosmetics Co.",
    logo: "CC",
    rating: 4.6,
    reviews: 89,
    price: "$9,200 - $13,000",
    moq: "10,000 units",
    leadTime: "10-12 weeks",
    location: "Miami, FL",
    capabilities: ["GMP", "FDA", "Vegan Certified"],
    message: "Premium quality manufacturing with state-of-the-art facilities. Flexible with formulation adjustments."
  }
];

export function BrandDashboard({ onNavigate }: BrandDashboardProps) {
  const { t, language } = useLanguage();
  const [selectedTab, setSelectedTab] = useState("active");
  const [selectedRFQ, setSelectedRFQ] = useState<number | null>(null);

  const filteredRFQs = mockRFQs.filter(rfq => {
    if (selectedTab === "all") return true;
    return rfq.status === selectedTab;
  });

  return (
    <div className="max-w-7xl mx-auto px-6 py-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl mb-2">{language === 'en' ? 'My RFQs' : 'Мои запросы'}</h1>
          <p className="text-muted-foreground">
            {language === 'en' ? 'Manage your manufacturing requests and review offers' : 'Управляйте вашими производственными запросами и просматривайте предложения'}
          </p>
        </div>
        <Dialog>
          <DialogTrigger asChild>
            <Button size="lg">
              <Plus className="w-4 h-4 mr-2" />
              {language === 'en' ? 'New Request' : 'Новый запрос'}
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>{language === 'en' ? 'Create New RFQ' : 'Создать новый запрос'}</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label>{language === 'en' ? 'Request Title' : 'Название запроса'}</Label>
                <Input placeholder={language === 'en' ? 'e.g., Contract manufacturer for enzyme face wash' : 'напр., Контрактный производитель энзимной пенки'} />
              </div>
              <div className="space-y-2">
                <Label>{language === 'en' ? 'Category' : 'Категория'}</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder={language === 'en' ? 'Select category' : 'Выберите категорию'} />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="skincare">{language === 'en' ? 'Skincare' : 'Уход за кожей'}</SelectItem>
                    <SelectItem value="color">{language === 'en' ? 'Color Cosmetics' : 'Декоративная косметика'}</SelectItem>
                    <SelectItem value="haircare">{language === 'en' ? 'Hair Care' : 'Уход за волосами'}</SelectItem>
                    <SelectItem value="bodycare">{language === 'en' ? 'Body Care' : 'Уход за телом'}</SelectItem>
                    <SelectItem value="fragrance">{language === 'en' ? 'Fragrance' : 'Парфюмерия'}</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>{language === 'en' ? 'Description' : 'Описание'}</Label>
                <Textarea 
                  placeholder={language === 'en' ? 'Provide detailed information about your requirements, target quantity, timeline, certifications needed, etc.' : 'Опишите ваши требования, целевой объём, сроки, необходимые сертификаты и т.д.'}
                  rows={6}
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>{language === 'en' ? 'Target Quantity' : 'Целевой объём'}</Label>
                  <Input placeholder={language === 'en' ? 'e.g., 10,000 units' : 'напр., 10,000 единиц'} />
                </div>
                <div className="space-y-2">
                  <Label>{language === 'en' ? 'Target Deadline' : 'Целевой срок'}</Label>
                  <Input type="date" />
                </div>
              </div>
              <div className="flex justify-end gap-2 pt-4">
                <Button variant="outline">{language === 'en' ? 'Save as Draft' : 'Сохранить черновик'}</Button>
                <Button>{language === 'en' ? 'Publish RFQ' : 'Опубликовать запрос'}</Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Stats Cards */}
      <div className="grid md:grid-cols-4 gap-4 mb-8">
        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground mb-1">Active RFQs</p>
              <p className="text-2xl">2</p>
            </div>
            <Clock className="w-8 h-8 text-blue-600" />
          </div>
        </Card>
        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground mb-1">Total Responses</p>
              <p className="text-2xl">20</p>
            </div>
            <MessageSquare className="w-8 h-8 text-green-600" />
          </div>
        </Card>
        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground mb-1">Deals Closed</p>
              <p className="text-2xl">1</p>
            </div>
            <CheckCircle className="w-8 h-8 text-purple-600" />
          </div>
        </Card>
        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground mb-1">In Progress</p>
              <p className="text-2xl">3</p>
            </div>
            <TrendingUp className="w-8 h-8 text-orange-600" />
          </div>
        </Card>
      </div>

      {/* Filters and Search */}
      <div className="flex items-center gap-4 mb-6">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input 
            placeholder="Search requests..." 
            className="pl-10"
          />
        </div>
        <Button variant="outline">
          <Filter className="w-4 h-4 mr-2" />
          Filters
        </Button>
      </div>

      {/* Tabs */}
      <Tabs value={selectedTab} onValueChange={setSelectedTab} className="mb-6">
        <TabsList>
          <TabsTrigger value="active">Active</TabsTrigger>
          <TabsTrigger value="closed">Closed</TabsTrigger>
          <TabsTrigger value="draft">Drafts</TabsTrigger>
          <TabsTrigger value="all">All</TabsTrigger>
        </TabsList>
      </Tabs>

      {/* RFQ List */}
      {!selectedRFQ ? (
        <div className="space-y-4">
          {filteredRFQs.map(rfq => (
            <Card key={rfq.id} className="p-6 hover:shadow-md transition-shadow cursor-pointer" onClick={() => setSelectedRFQ(rfq.id)}>
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3>{rfq.title}</h3>
                    <Badge variant={rfq.status === "active" ? "default" : rfq.status === "closed" ? "secondary" : "outline"}>
                      {rfq.status}
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground mb-3">
                    {rfq.description}
                  </p>
                  <div className="flex items-center gap-6 text-sm text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Package className="w-4 h-4" />
                      {rfq.category}
                    </span>
                    <span className="flex items-center gap-1">
                      <MessageSquare className="w-4 h-4" />
                      {rfq.responses} responses
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      Due {rfq.deadline}
                    </span>
                  </div>
                </div>
                <Button variant="ghost" size="icon">
                  <MoreHorizontal className="w-4 h-4" />
                </Button>
              </div>
            </Card>
          ))}
        </div>
      ) : (
        /* Response View */
        <div>
          <Button variant="ghost" onClick={() => setSelectedRFQ(null)} className="mb-6">
            ← Back to RFQs
          </Button>
          
          <Card className="p-6 mb-6">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h2 className="mb-2">{mockRFQs[0].title}</h2>
                <p className="text-muted-foreground mb-4">{mockRFQs[0].description}</p>
                <div className="flex items-center gap-6 text-sm text-muted-foreground">
                  <span>Posted: {mockRFQs[0].createdAt}</span>
                  <span>Deadline: {mockRFQs[0].deadline}</span>
                  <span>Category: {mockRFQs[0].category}</span>
                </div>
              </div>
              <Badge>Active</Badge>
            </div>
          </Card>

          <h3 className="mb-4">{mockResponses.length} Responses</h3>
          <div className="space-y-4">
            {mockResponses.map(response => (
              <Card key={response.id} className="p-6">
                <div className="flex items-start gap-4">
                  <Avatar className="w-12 h-12">
                    <AvatarFallback className="bg-blue-100 text-blue-600">
                      {response.logo}
                    </AvatarFallback>
                  </Avatar>
                  
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h4 className="mb-1">{response.companyName}</h4>
                        <div className="flex items-center gap-4 text-sm text-muted-foreground">
                          <span className="flex items-center gap-1">
                            <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                            {response.rating} ({response.reviews} reviews)
                          </span>
                          <span className="flex items-center gap-1">
                            <MapPin className="w-4 h-4" />
                            {response.location}
                          </span>
                        </div>
                      </div>
                      <Button>Contact</Button>
                    </div>

                    <div className="grid md:grid-cols-3 gap-4 mb-4 p-4 bg-muted/50 rounded-lg">
                      <div>
                        <p className="text-sm text-muted-foreground mb-1">Price Range</p>
                        <p>{response.price}</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground mb-1">MOQ</p>
                        <p>{response.moq}</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground mb-1">Lead Time</p>
                        <p>{response.leadTime}</p>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-2 mb-3">
                      {response.capabilities.map((cap, idx) => (
                        <Badge key={idx} variant="secondary">{cap}</Badge>
                      ))}
                    </div>

                    <p className="text-sm text-muted-foreground">{response.message}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

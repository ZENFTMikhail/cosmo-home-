'use client'

import { useState } from "react";
import { Mail, Lock, User, Phone, Building2, ArrowRight, ArrowLeft, CheckCircle2, AlertCircle, Sparkles, Shield, Zap, Globe, Users, TrendingUp, FileCheck, CreditCard, Clock, Eye, EyeOff, CheckCircle } from "lucide-react";
import { Card } from "@/components/UI/card";
import { Input } from "@/components/UI/input";
import { Label } from "@/components/UI/label";
import { Separator } from "@/components/UI/separartor";
import { Logo } from "@/components/UI/logo";
import { Checkbox } from "@/components/UI/checkbox";
import { Badge } from "@/components/UI/badge";
import { Progress } from "@/components/UI/progress";
import { Button } from "@/components/UI/button";

interface RegistrationPageProps {
  onNavigate: (view: string) => void;
  onRegistrationComplete: (userData: any) => void;
}

type UserType = "individual" | "company" | null;
type RegistrationStep = "basic" | "company-details" | "role-selection" | "payment" | "pending";

function RegistrationPage({ onNavigate, onRegistrationComplete }: RegistrationPageProps) {
  const [step, setStep] = useState<RegistrationStep>("basic");
  const [userType, setUserType] = useState<UserType>(null);

  // Basic info
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [emailVerificationSent, setEmailVerificationSent] = useState(false);

  // Company info
  const [companyName, setCompanyName] = useState("");
  const [inn, setInn] = useState("");
  const [legalAddress, setLegalAddress] = useState("");
  const [city, setCity] = useState("");
  const [website, setWebsite] = useState("");
  const [companyPhone, setCompanyPhone] = useState("");
  const [representative, setRepresentative] = useState("");

  // Roles
  const [roles, setRoles] = useState({
    createTenders: false,
    participateTenders: false,
    findSuppliers: false,
    sellOnMarketplace: false,
    findContractManufacturing: false,
    isContractManufacturer: false,
  });

  // Payment info
  const [bankName, setBankName] = useState("");
  const [accountNumber, setAccountNumber] = useState("");
  const [bik, setBik] = useState("");

  const handleRoleToggle = (role: keyof typeof roles) => {
    setRoles(prev => ({ ...prev, [role]: !prev[role] }));
  };

  const handleBasicSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Send email verification
    setEmailVerificationSent(true);
    
    if (userType === "individual") {
      // Individual goes straight to onboarding
      onRegistrationComplete({ userType, email, phone, firstName, lastName });
    } else {
      // Company goes to company details
      setStep("company-details");
    }
  };

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    // Allow only numbers, spaces, +, (, ), and -
    const value = e.target.value.replace(/[^\d\s+()-]/g, '');
    setPhone(value);
  };

  const handleCompanyDetailsSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStep("role-selection");
  };

  const handleRoleSelectionSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStep("payment");
  };

  const handlePaymentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStep("pending");
  };

  const renderProgressBar = () => {
    const steps = userType === "individual" ? 1 : 4;
    const currentStepNumber = 
      step === "basic" ? 1 :
      step === "company-details" ? 2 :
      step === "role-selection" ? 3 :
      step === "payment" ? 4 : 4;
    
    if (userType === "individual") return null;

    const stepLabels = [
      { label: "Контакты", icon: User },
      { label: "Реквизиты", icon: Building2 },
      { label: "Роли", icon: Users },
      { label: "Оплата", icon: CreditCard }
    ];

    return (
      <div className="mb-10">
        {/* Step indicators */}
        <div className="flex items-center justify-between mb-6">
          {stepLabels.map((stepInfo, index) => {
            const stepNum = index + 1;
            const isActive = currentStepNumber === stepNum;
            const isCompleted = currentStepNumber > stepNum;
            const Icon = stepInfo.icon;
            
            return (
              <div key={stepNum} className="flex items-center flex-1">
                <div className="flex flex-col items-center flex-1">
                  <div className={`
                    w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300
                    ${isActive ? 'bg-gradient-to-br from-blue-600 to-purple-600 text-white shadow-lg scale-110' : ''}
                    ${isCompleted ? 'bg-green-600 text-white' : ''}
                    ${!isActive && !isCompleted ? 'bg-gray-200 text-gray-400' : ''}
                  `}>
                    {isCompleted ? (
                      <CheckCircle2 className="w-6 h-6" />
                    ) : (
                      <Icon className="w-6 h-6" />
                    )}
                  </div>
                  <span className={`text-xs mt-2 font-medium transition-colors ${
                    isActive ? 'text-blue-600' : isCompleted ? 'text-green-600' : 'text-gray-400'
                  }`}>
                    {stepInfo.label}
                  </span>
                </div>
                {index < stepLabels.length - 1 && (
                  <div className={`h-1 flex-1 mx-2 rounded-full transition-all duration-300 ${
                    currentStepNumber > stepNum ? 'bg-gradient-to-r from-green-600 to-blue-600' : 'bg-gray-200'
                  }`} />
                )}
              </div>
            );
          })}
        </div>
        
        {/* Progress bar */}
        <div className="relative">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-gray-600">
              Шаг {currentStepNumber} из {steps}
            </span>
            <span className="text-sm font-medium text-blue-600">
              {Math.round((currentStepNumber / steps) * 100)}% завершено
            </span>
          </div>
          <Progress value={(currentStepNumber / steps) * 100} className="h-2" />
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-purple-50">
      

      <div className="max-w-2xl mx-auto px-6 py-12">
        {/* Basic Registration Step */}
        {step === "basic" && (
          <Card className="p-8">
            <div className="text-center mb-8">
              <h1 className="text-3xl mb-2">Регистрация</h1>
              <p className="text-gray-600">Создайте аккаунт CosmoTech by CosmoHome</p>
            </div>

            <form onSubmit={handleBasicSubmit} className="space-y-6">
              {/* Contact Info */}
              <div className="space-y-4">
                <h3 className="font-semibold">Контактная информация</h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="firstName">Имя *</Label>
                    <div className="relative mt-2">
                      <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <Input
                        id="firstName"
                        value={firstName}
                        onChange={(e) => setFirstName(e.target.value)}
                        className="pl-10"
                        placeholder="Иван"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="lastName">Фамилия *</Label>
                    <div className="relative mt-2">
                      <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <Input
                        id="lastName"
                        value={lastName}
                        onChange={(e) => setLastName(e.target.value)}
                        className="pl-10"
                        placeholder="Иванов"
                        required
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <Label htmlFor="email">Email *</Label>
                  <div className="relative mt-2">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <Input
                      id="email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="pl-10"
                      placeholder="ivan@example.com"
                      required
                    />
                  </div>
                  {emailVerificationSent ? (
                    <div className="flex items-center gap-2 mt-2 p-2 bg-green-50 border border-green-200 rounded-lg">
                      <CheckCircle className="w-4 h-4 text-green-600" />
                      <p className="text-xs text-green-700">Письмо для подтверждения отправлено на {email}</p>
                    </div>
                  ) : (
                    <p className="text-xs text-gray-500 mt-1">На этот email будет отправлено письмо для подтверждения</p>
                  )}
                </div>

                <div>
                  <Label htmlFor="phone">Телефон *</Label>
                  <div className="relative mt-2">
                    <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <Input
                      id="phone"
                      type="tel"
                      value={phone}
                      onChange={handlePhoneChange}
                      className="pl-10"
                      placeholder="+7 (999) 123-45-67"
                      required
                    />
                  </div>
                  <p className="text-xs text-gray-500 mt-1">Вводите только цифры и символы (+, -, (), пробелы)</p>
                </div>

                <div>
                  <Label htmlFor="password">Пароль *</Label>
                  <div className="relative mt-2">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <Input
                      id="password"
                      type={showPassword ? "text" : "password"}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="pl-10 pr-10"
                      placeholder="Минимум 8 символов"
                      required
                      minLength={8}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                    >
                      {showPassword ? (
                        <EyeOff className="w-5 h-5" />
                      ) : (
                        <Eye className="w-5 h-5" />
                      )}
                    </button>
                  </div>
                </div>
              </div>

              <Separator />

              {/* User Type Selection */}
              <div className="space-y-4">
                <div className="text-center mb-2">
                  <h3 className="font-semibold mb-1">Выберите тип аккаунта *</h3>
                  <p className="text-sm text-gray-600">Определит доступные функции и процесс регистрации</p>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Individual Card */}
                  <button
                    type="button"
                    onClick={() => setUserType("individual")}
                    className={`group relative p-8 border-2 rounded-2xl transition-all text-left overflow-hidden ${
                      userType === "individual"
                        ? "border-blue-600 bg-gradient-to-br from-blue-50 to-blue-100 shadow-xl scale-[1.02]"
                        : "border-gray-200 hover:border-blue-300 hover:shadow-lg hover:scale-[1.01]"
                    }`}
                  >
                    {/* Background decoration */}
                    <div className={`absolute top-0 right-0 w-32 h-32 rounded-full blur-3xl transition-opacity ${
                      userType === "individual" ? "opacity-20" : "opacity-0"
                    } bg-blue-400`} />
                    
                    <div className="relative">
                      <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-4 transition-all ${
                        userType === "individual" 
                          ? "bg-gradient-to-br from-blue-600 to-blue-700 shadow-lg" 
                          : "bg-gray-100 group-hover:bg-blue-100"
                      }`}>
                        <User className={`w-8 h-8 ${userType === "individual" ? "text-white" : "text-gray-400 group-hover:text-blue-600"}`} />
                      </div>
                      
                      <div className="flex items-center gap-2 mb-2">
                        <h4 className="font-semibold text-lg">Частное лицо</h4>
                        {userType === "individual" && (
                          <Badge className="bg-blue-600 animate-in fade-in slide-in-from-left">
                            <Sparkles className="w-3 h-3 mr-1" />
                            Выбрано
                          </Badge>
                        )}
                      </div>
                      
                      <p className="text-sm text-gray-600 mb-4">
                        Быстрая регистрация для личного использования
                      </p>
                      
                      <div className="space-y-2">
                        <div className="flex items-center gap-2 text-sm text-gray-700">
                          <Zap className="w-4 h-4 text-blue-600" />
                          <span>Мгновенная активация</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm text-gray-700">
                          <CheckCircle2 className="w-4 h-4 text-green-600" />
                          <span>Просмотр маркетплейса</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm text-gray-700">
                          <CheckCircle2 className="w-4 h-4 text-green-600" />
                          <span>Доступ к обучению</span>
                        </div>
                      </div>
                    </div>
                  </button>

                  {/* Company Card */}
                  <button
                    type="button"
                    onClick={() => setUserType("company")}
                    className={`group relative p-8 border-2 rounded-2xl transition-all text-left overflow-hidden ${
                      userType === "company"
                        ? "border-purple-600 bg-gradient-to-br from-purple-50 to-purple-100 shadow-xl scale-[1.02]"
                        : "border-gray-200 hover:border-purple-300 hover:shadow-lg hover:scale-[1.01]"
                    }`}
                  >
                    {/* Background decoration */}
                    <div className={`absolute top-0 right-0 w-32 h-32 rounded-full blur-3xl transition-opacity ${
                      userType === "company" ? "opacity-20" : "opacity-0"
                    } bg-purple-400`} />
                    
                    <div className="relative">
                      <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-4 transition-all ${
                        userType === "company" 
                          ? "bg-gradient-to-br from-purple-600 to-purple-700 shadow-lg" 
                          : "bg-gray-100 group-hover:bg-purple-100"
                      }`}>
                        <Building2 className={`w-8 h-8 ${userType === "company" ? "text-white" : "text-gray-400 group-hover:text-purple-600"}`} />
                      </div>
                      
                      <div className="flex items-center gap-2 mb-2">
                        <h4 className="font-semibold text-lg">Компания (Юридическое лицо)</h4>
                        {userType === "company" && (
                          <Badge className="bg-purple-600 animate-in fade-in slide-in-from-right">
                            <Sparkles className="w-3 h-3 mr-1" />
                            Выбрано
                          </Badge>
                        )}
                      </div>
                      
                      <p className="text-sm text-gray-600 mb-4">
                        Полный B2B функционал для бизнеса
                      </p>
                      
                      <div className="space-y-2">
                        <div className="flex items-center gap-2 text-sm text-gray-700">
                          <TrendingUp className="w-4 h-4 text-purple-600" />
                          <span>Покупка и продажа на маркетплейсе</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm text-gray-700">
                          <Globe className="w-4 h-4 text-purple-600" />
                          <span>Тендеры и закупки</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm text-gray-700">
                          <Shield className="w-4 h-4 text-purple-600" />
                          <span>Верификация профиля</span>
                        </div>
                      </div>
                    </div>
                  </button>
                </div>

                {/* Additional info for selected type */}
                {userType === "individual" && (
                  <div className="p-5 bg-gradient-to-br from-blue-50 to-white border-2 border-blue-200 rounded-xl animate-in fade-in slide-in-from-bottom">
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center flex-shrink-0">
                        <Zap className="w-5 h-5 text-white" />
                      </div>
                      <div className="flex-1">
                        <h4 className="font-semibold mb-2 text-blue-900">Быстрый старт</h4>
                        <p className="text-sm text-blue-800 mb-3">
                          Регистрация займёт всего 1 минуту. После заполнения формы вы сразу получите доступ к платформе.
                        </p>
                        <div className="grid grid-cols-2 gap-2 text-sm">
                          <div className="flex items-center gap-2 text-blue-700">
                            <CheckCircle2 className="w-4 h-4" />
                            <span>Бесплатно</span>
                          </div>
                          <div className="flex items-center gap-2 text-blue-700">
                            <CheckCircle2 className="w-4 h-4" />
                            <span>Без проверки</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {userType === "company" && (
                  <div className="p-5 bg-gradient-to-br from-purple-50 to-white border-2 border-purple-200 rounded-xl animate-in fade-in slide-in-from-bottom">
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 bg-purple-600 rounded-lg flex items-center justify-center flex-shrink-0">
                        <FileCheck className="w-5 h-5 text-white" />
                      </div>
                      <div className="flex-1">
                        <h4 className="font-semibold mb-2 text-purple-900">Процесс регистрации компании</h4>
                        <div className="space-y-3">
                          <div className="flex items-start gap-3">
                            <div className="w-6 h-6 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                              <span className="text-xs font-semibold text-purple-700">1</span>
                            </div>
                            <div>
                              <p className="text-sm font-medium text-purple-900">Заполните реквизиты компании</p>
                              <p className="text-xs text-purple-700">ИНН, юридический адрес, банковские данные</p>
                            </div>
                          </div>
                          <div className="flex items-start gap-3">
                            <div className="w-6 h-6 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                              <span className="text-xs font-semibold text-purple-700">2</span>
                            </div>
                            <div>
                              <p className="text-sm font-medium text-purple-900">Оплатите регистрационный взнос</p>
                              <p className="text-xs text-purple-700">500 ₽ с расчётного счёта компании</p>
                              <p className="text-xs text-purple-600 mt-1 italic">
                                <Shield className="w-3 h-3 inline mr-1" />
                                Взнос не для заработка — это защита от мошенников
                              </p>
                            </div>
                          </div>
                          <div className="flex items-start gap-3">
                            <div className="w-6 h-6 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                              <span className="text-xs font-semibold text-purple-700">3</span>
                            </div>
                            <div>
                              <p className="text-sm font-medium text-purple-900">Дождитесь подтверждения</p>
                              <p className="text-xs text-purple-700">Активация в течение 1-2 рабочих дней</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              <Button 
                type="submit" 
                className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700" 
                size="lg"
                disabled={!userType}
              >
                Продолжить
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </form>
          </Card>
        )}

        {/* Company Details Step */}
        {step === "company-details" && (
          <Card className="p-8">
            {renderProgressBar()}

            <div className="mb-8">
              <h2 className="text-2xl mb-2">Данные компании</h2>
              <p className="text-gray-600">Заполните реквизиты вашей компании</p>
            </div>

            <form onSubmit={handleCompanyDetailsSubmit} className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div className="col-span-2">
                  <Label htmlFor="companyName">Название компании *</Label>
                  <div className="relative mt-2">
                    <Building2 className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <Input
                      id="companyName"
                      value={companyName}
                      onChange={(e) => setCompanyName(e.target.value)}
                      className="pl-10"
                      placeholder="ООО «Косметика Про»"
                      required
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="inn">ИНН *</Label>
                  <Input
                    id="inn"
                    value={inn}
                    onChange={(e) => setInn(e.target.value)}
                    placeholder="1234567890"
                    required
                    maxLength={12}
                  />
                </div>

                <div>
                  <Label htmlFor="city">Город *</Label>
                  <Input
                    id="city"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="Москва"
                    required
                  />
                </div>

                <div className="col-span-2">
                  <Label htmlFor="legalAddress">Юридический адрес *</Label>
                  <Input
                    id="legalAddress"
                    value={legalAddress}
                    onChange={(e) => setLegalAddress(e.target.value)}
                    placeholder="г. Москва, ул. Примерная, д. 1"
                    required
                  />
                </div>

                <div>
                  <Label htmlFor="companyPhone">Телефон компании *</Label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <Input
                      id="companyPhone"
                      type="tel"
                      value={companyPhone}
                      onChange={(e) => setCompanyPhone(e.target.value)}
                      className="pl-10"
                      placeholder="+7 (495) 123-45-67"
                      required
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="website">Веб-сайт</Label>
                  <Input
                    id="website"
                    type="url"
                    value={website}
                    onChange={(e) => setWebsite(e.target.value)}
                    placeholder="https://example.com"
                  />
                </div>

                <div className="col-span-2">
                  <Label htmlFor="representative">ФИО представителя *</Label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <Input
                      id="representative"
                      value={representative}
                      onChange={(e) => setRepresentative(e.target.value)}
                      className="pl-10"
                      placeholder="Иванов Иван Иванович"
                      required
                    />
                  </div>
                </div>
              </div>

              <div className="flex gap-3">
                <Button 
                  type="button" 
                  variant="outline" 
                  onClick={() => setStep("basic")}
                  className="flex-1"
                >
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Назад
                </Button>
                <Button 
                  type="submit" 
                  className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600"
                >
                  Продолжить
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </form>
          </Card>
        )}

        {/* Role Selection Step */}
        {step === "role-selection" && (
          <Card className="p-8">
            {renderProgressBar()}

            <div className="mb-8">
              <h2 className="text-2xl mb-2">Выбор ролей</h2>
              <p className="text-gray-600">Выберите, какие функции платформы вам нужны</p>
            </div>

            <form onSubmit={handleRoleSelectionSubmit} className="space-y-6">
              <div className="space-y-3">
                {[
                  { key: 'createTenders', label: 'Хочу размещать тендеры', desc: 'Создание тендеров на производство' },
                  { key: 'participateTenders', label: 'Хочу участвовать в тендерах', desc: 'Отклик на тендеры других компаний' },
                  { key: 'findSuppliers', label: 'Ищу поставщиков', desc: 'Доступ к базе поставщиков сырья' },
                  { key: 'sellOnMarketplace', label: 'Продаю на маркетплейсе', desc: 'Размещение товаров в маркетплейсе' },
                  { key: 'findContractManufacturing', label: 'Ищу контрактное производство', desc: 'Поиск производителей для вашего бренда' },
                  { key: 'isContractManufacturer', label: 'Я — контрактное производство', desc: 'Предложение услуг контрактного производства' },
                ].map((role) => (
                  <label 
                    key={role.key}
                    className={`block p-4 border-2 rounded-lg cursor-pointer transition-all ${
                      roles[role.key as keyof typeof roles]
                        ? 'border-blue-600 bg-blue-50'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <Checkbox
                        checked={roles[role.key as keyof typeof roles]}
                        onCheckedChange={() => handleRoleToggle(role.key as keyof typeof roles)}
                        className="mt-1"
                      />
                      <div className="flex-1">
                        <p className="font-medium">{role.label}</p>
                        <p className="text-sm text-gray-600">{role.desc}</p>
                      </div>
                    </div>
                  </label>
                ))}
              </div>

              <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                <div className="flex gap-3">
                  <AlertCircle className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-medium text-yellow-900 mb-1">Важная информация</h4>
                    <p className="text-sm text-yellow-800">
                      Вы можете выбрать несколько ролей. Это определит, какие функции будут доступны в вашем аккаунте.
                      Роли можно изменить позже в настройках профиля.
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex gap-3">
                <Button 
                  type="button" 
                  variant="outline" 
                  onClick={() => setStep("company-details")}
                  className="flex-1"
                >
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Назад
                </Button>
                <Button 
                  type="submit" 
                  className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600"
                  disabled={!Object.values(roles).some(v => v)}
                >
                  Продолжить
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </form>
          </Card>
        )}

        {/* Payment Step */}
        {step === "payment" && (
          <Card className="p-8">
            {renderProgressBar()}

            <div className="mb-8">
              <h2 className="text-2xl mb-2">Оплата регистрации</h2>
              <p className="text-gray-600">Для активации аккаунта компании необходимо оплатить регистрационный взнос</p>
            </div>

            <div className="mb-8 p-6 bg-gradient-to-br from-blue-50 to-purple-50 border-2 border-blue-200 rounded-xl">
              <div className="flex items-center justify-between mb-4">
                <span className="text-gray-700">Регистрационный взнос:</span>
                <span className="text-3xl">500 ₽</span>
              </div>
              <Separator className="my-4" />
              <div className="space-y-2 text-sm text-gray-600">
                <p>• Единоразовый платёж</p>
                <p>• Оплата строго с расчётного счёта компании</p>
                <p>• После оплаты — подтверждение в течение 1-2 рабочих дней</p>
              </div>
            </div>

            <form onSubmit={handlePaymentSubmit} className="space-y-6">
              <div className="space-y-4">
                <h3 className="font-semibold">Банковские реквизиты</h3>

                <div>
                  <Label htmlFor="bankName">Название банка *</Label>
                  <Input
                    id="bankName"
                    value={bankName}
                    onChange={(e) => setBankName(e.target.value)}
                    placeholder="ПАО Сбербанк"
                    required
                  />
                </div>

                <div>
                  <Label htmlFor="accountNumber">Расчётный счёт *</Label>
                  <Input
                    id="accountNumber"
                    value={accountNumber}
                    onChange={(e) => setAccountNumber(e.target.value)}
                    placeholder="40702810400000000000"
                    required
                    maxLength={20}
                  />
                </div>

                <div>
                  <Label htmlFor="bik">БИК *</Label>
                  <Input
                    id="bik"
                    value={bik}
                    onChange={(e) => setBik(e.target.value)}
                    placeholder="044525225"
                    required
                    maxLength={9}
                  />
                </div>
              </div>

              <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                <h4 className="font-medium mb-2 flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-blue-600" />
                  Что происходит после оплаты?
                </h4>
                <ol className="text-sm text-gray-700 space-y-1 ml-7 list-decimal">
                  <li>Вам будет сгенерирован счёт на оплату</li>
                  <li>Оплатите счёт с расчётного счёта вашей компании</li>
                  <li>После получения оплаты аккаунт будет активирован</li>
                  <li>До активации аккаунт работает в режиме просмотра</li>
                </ol>
              </div>

              <div className="flex gap-3">
                <Button 
                  type="button" 
                  variant="outline" 
                  onClick={() => setStep("role-selection")}
                  className="flex-1"
                >
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Назад
                </Button>
                <Button 
                  type="submit" 
                  className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600"
                >
                  Сгенерировать счёт
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </form>
          </Card>
        )}

        {/* Pending Approval */}
        {step === "pending" && (
          <Card className="p-8">
            <div className="text-center py-8">
              <div className="w-20 h-20 bg-gradient-to-br from-blue-100 to-purple-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle2 className="w-10 h-10 text-blue-600" />
              </div>

              <h2 className="text-2xl mb-3">Регистрация почти завершена!</h2>
              <p className="text-gray-600 mb-8 max-w-md mx-auto">
                Счёт на оплату отправлен на ваш email: <strong>{email}</strong>
              </p>

              <div className="bg-gradient-to-br from-blue-50 to-purple-50 border-2 border-blue-200 rounded-xl p-6 mb-8 max-w-lg mx-auto">
                <h3 className="font-semibold mb-4">Следующие шаги:</h3>
                <div className="space-y-4 text-left">
                  <div className="flex gap-3">
                    <div className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center flex-shrink-0">1</div>
                    <div>
                      <p className="font-medium">Проверьте email</p>
                      <p className="text-sm text-gray-600">Мы отправили счёт на оплату и инструкции</p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <div className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center flex-shrink-0">2</div>
                    <div>
                      <p className="font-medium">Оплатите счёт</p>
                      <p className="text-sm text-gray-600">Оплата только с расчётного счёта компании — 500 ₽</p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <div className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center flex-shrink-0">3</div>
                    <div>
                      <p className="font-medium">Дождитесь подтверждения</p>
                      <p className="text-sm text-gray-600">Мы активируем ваш аккаунт в течение 1-2 рабочих дней</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg mb-8 max-w-lg mx-auto">
                <div className="flex gap-3 text-left">
                  <AlertCircle className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-medium text-yellow-900 mb-1">Ограниченный доступ</h4>
                    <p className="text-sm text-yellow-800">
                      До подтверждения оплаты вы можете просматривать платформу, но не сможете размещать карточки товаров, отправлять сообщения или участвовать в тендерах.
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex gap-3 justify-center">
                <Button
                  variant="outline"
                  onClick={() => window.open('mailto:' + email)}
                >
                  <Mail className="w-4 h-4 mr-2" />
                  Открыть email
                </Button>
                <Button
                  onClick={() => onNavigate('dashboard')}
                  className="bg-gradient-to-r from-blue-600 to-purple-600"
                >
                  Перейти на платформу
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </div>
          </Card>
        )}
      </div>
    </div>
  );
}

export default RegistrationPage;
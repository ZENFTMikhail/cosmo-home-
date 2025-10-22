"use client"

import { useState } from "react";
import { LandingPage } from "./LandingPage";
import { HeroLandingPage } from "./HeroLandingPage";
import { BrandDashboard } from "./BrandDashboard";
import { SupplierDashboard } from "./SupplierDashboard";
import { MainDashboard } from "./MainDashboard";
import { SuppliersDirectoryPage } from "./SuppliersDirectoryPage";
import RegistrationPage from "./RegistrationPage";
// import { ContractManufacturingPage } from "./components/ContractManufacturingPage";
// import { SupplierProfilePage } from "./components/SupplierProfilePage";
// import { RawMaterialMarketplace } from "./components/RawMaterialMarketplace";
// import { MarketplaceHub } from "./components/MarketplaceHub";
// import { MaterialDetailPage } from "./components/MaterialDetailPage";
// import { FormulatorPage } from "./components/FormulatorPage";
// import { FormulaListPage } from "./components/FormulaListPage";
// import { AuthPage } from "./components/AuthPage";
// import { AccountDashboard } from "./components/AccountDashboard";
// import { PricingPlans } from "./components/PricingPlans";
// import { SellerCabinet } from "./components/SellerCabinet";
// import { TendersPage } from "./components/TendersPage";
// import { ProductManagerDashboard } from "./components/ProductManagerDashboard";
// import { FocusGroupPage } from "./components/FocusGroupPage";
// import { ProductUploadPage } from "./components/ProductUploadPage";
// import { InventoryManagementPage } from "./components/InventoryManagementPage";
// import { ChatInterfacePage } from "./components/ChatInterfacePage";
// import { MessagesPage } from "./components/MessagesPage";
// import { SupportPage } from "./components/SupportPage";
// import { DeliveryTermsHelpPage } from "./components/DeliveryTermsHelpPage";
// import { FactoriesDirectoryPage } from "./components/FactoriesDirectoryPage";
// import { PackagingMarketplacePage } from "./components/PackagingMarketplacePage";
// import { SubscriptionManagement } from "./components/SubscriptionManagement";
// import { PremiumListingManager } from "./components/PremiumListingManager";
// import { CurrencyRatesPage } from "./components/CurrencyRatesPage";
// import { EscrowExplainerPage } from "./components/EscrowExplainerPage";
// import { LearningCenter } from "./components/LearningCenter";
// import { LearningArticlePage } from "./components/LearningArticlePage";
// import { SellerOrdersPage } from "./components/SellerOrdersPage";
// import { SellerAnalyticsPage } from "./components/SellerAnalyticsPage";
// import { CartPage } from "./components/CartPage";
// import { CheckoutPage } from "./components/CheckoutPage";
// import { FragranceBlendsMarketplace } from "./components/FragranceBlendsMarketplace";
// import { FragranceIngredientsMarketplace } from "./components/FragranceIngredientsMarketplace";
// import { FragranceDetailPage } from "./components/FragranceDetailPage";
// import { EventLandingPage } from "./components/EventLandingPage";
// import { EventEmailDesigns } from "./components/EventEmailDesigns";
// import { AdminPanel } from "./components/AdminPanel";
// import { OnboardingModal } from "./components/OnboardingModal";
// import { ProjectsPage } from "./components/ProjectsPage";
// import { UserOnboardingFlow } from "./components/UserOnboardingFlow";
// import { AccountStatusBanner } from "./components/AccountStatusBanner";
// import { ForgotPasswordPage } from "./components/ForgotPasswordPage";
// import { BulkProductImportPage } from "./components/BulkProductImportPage";


type View = "landing" | "hero-landing" | "registration" | "dashboard" | "brand-dashboard" | "supplier-dashboard" | "marketplace" | "marketplace-hub" | "material-detail" | "formulator" | "formula-list" | "auth" | "forgot-password" | "account-dashboard" | "pricing-plans" | "seller-cabinet" | "tenders" | "product-manager" | "focus-group" | "product-upload" | "bulk-import" | "inventory" | "chat" | "messages" | "support" | "admin" | "admin-panel" | "delivery-terms-help" | "factories" | "packaging" | "subscription" | "subscription-management" | "premium-listings" | "currency-rates" | "escrow-explainer" | "learning-center" | "learning-article" | "seller-orders" | "seller-analytics" | "cart" | "checkout" | "fragrance-blends" | "fragrance-ingredients" | "fragrance-detail" | "fragrance-ingredient-detail" | "event-landing" | "event-emails" | "projects" | "suppliers-directory" | "contract-manufacturing" | "supplier-profile";

export default function App() {
  const [currentView, setCurrentView] = useState<View>("landing");
  const [userType, setUserType] = useState<"brand" | "supplier">("brand");
  const [userMode, setUserMode] = useState<"buyer" | "seller">("buyer");
  const [selectedFormulaId, setSelectedFormulaId] = useState<number | undefined>(undefined);
  const [selectedArticleId, setSelectedArticleId] = useState<string | undefined>(undefined);
  const [selectedFragranceId, setSelectedFragranceId] = useState<number | undefined>(undefined);
  const [selectedSupplierId, setSelectedSupplierId] = useState<number | undefined>(undefined);
  const [showOnboarding, setShowOnboarding] = useState(false);
  const [registeredUserType, setRegisteredUserType] = useState<"individual" | "company" | null>(null);
  const [accountStatus, setAccountStatus] = useState<"pending_payment" | "pending_verification" | "verified" | "limited">("verified");

  const handleNavigate = (view: string, param?: number | string) => {
    if (view === "brand-dashboard") {
      setUserType("brand");
      setCurrentView("brand-dashboard");
    } else if (view === "supplier-dashboard") {
      setUserType("supplier");
      setCurrentView("supplier-dashboard");
    } else if (view === "learning-article") {
      setCurrentView("learning-article");
      if (typeof param === 'string') {
        setSelectedArticleId(param);
      }
    } else if (view === "fragrance-detail") {
      setCurrentView("fragrance-detail");
      if (typeof param === 'number') {
        setSelectedFragranceId(param);
      }
    } else if (view === "supplier-profile") {
      setCurrentView("supplier-profile");
      if (typeof param === 'number') {
        setSelectedSupplierId(param);
      }
    } else {
      setCurrentView(view as View);
      if (typeof param === 'number') {
        setSelectedFormulaId(param);
      }
    }
  };

  return (


        <div className="min-h-screen bg-white">
         
          
          {currentView === "hero-landing" && (
            <HeroLandingPage onNavigate={handleNavigate} />
          )}
          
          {currentView === "landing" && (
            <LandingPage onNavigate={handleNavigate} />
          )}
          
          {currentView === "dashboard" && (
            <MainDashboard 
              onNavigate={handleNavigate}
              userType={registeredUserType || "company"}
              userMode={userMode}
            />
          )}
          
          {currentView === "brand-dashboard" && (
            <BrandDashboard onNavigate={handleNavigate} />
          )}
          
          {currentView === "supplier-dashboard" && (
            <SupplierDashboard onNavigate={handleNavigate} />
          )}
          
          {currentView === "suppliers-directory" && (
            <SuppliersDirectoryPage onNavigate={handleNavigate} />
          )}
          
          {/* {currentView === "contract-manufacturing" && (
            <ContractManufacturingPage 
              onNavigate={handleNavigate}
              userType={registeredUserType || "company"}
            />
          )} */}
          
          {/* {currentView === "supplier-profile" && (
            <SupplierProfilePage 
              onNavigate={handleNavigate}
              supplierId={selectedSupplierId}
            />
          )}
           */}
          {/* {currentView === "marketplace" && (
            <RawMaterialMarketplace onNavigate={handleNavigate} />
          )} */}
          
          {/* {currentView === "marketplace-hub" && (
            <MarketplaceHub onNavigate={handleNavigate} userMode={userMode} />
          )}
           */}
          {/* {currentView === "material-detail" && (
            <MaterialDetailPage onNavigate={handleNavigate} />
          )} */}
          
          {/* {currentView === "formula-list" && (
            <FormulaListPage onNavigate={handleNavigate} />
          )} */}
          
          {/* {currentView === "formulator" && (
            <FormulatorPage onNavigate={handleNavigate} formulaId={selectedFormulaId} />
          )} */}
          
          {/* {currentView === "auth" && (
            <AuthPage onNavigate={handleNavigate} />
          )} */}
          
          {/* {currentView === "forgot-password" && (
            <ForgotPasswordPage onNavigate={handleNavigate} />
          )} */}
          
          {currentView === "registration" && (
            <RegistrationPage 
              onNavigate={handleNavigate}
              onRegistrationComplete={(userData: any) => {
                setRegisteredUserType(userData.userType);
                if (userData.userType === "company") {
                  setAccountStatus("pending_payment");
                } else {
                  setAccountStatus("verified");
                }
                setShowOnboarding(true);
              }}
            />
          )}
          
          {/* {currentView === "account-dashboard" && (
            <>
              <AccountStatusBanner 
                status={accountStatus}
                email="user@example.com"
                onViewInvoice={() => {}}
                onContactSupport={() => handleNavigate("support")}
              />
              <AccountDashboard 
                onNavigate={handleNavigate}
                userMode={userMode}
                onUserModeChange={setUserMode}
              />
            </>
          )} */}
          
          {/* {currentView === "pricing-plans" && (
            <PricingPlans onNavigate={handleNavigate} />
          )}
          
          {currentView === "seller-cabinet" && (
            <SellerCabinet onNavigate={handleNavigate} />
          )}
          
          {currentView === "tenders" && (
            <TendersPage onNavigate={handleNavigate} userType={userType === "brand" ? "buyer" : "supplier"} />
          )}
          
          {currentView === "product-manager" && (
            <ProductManagerDashboard onNavigate={handleNavigate} />
          )}
          
          {currentView === "focus-group" && (
            <FocusGroupPage onNavigate={handleNavigate} />
          )}
          
          {currentView === "product-upload" && (
            <ProductUploadPage onNavigate={handleNavigate} />
          )}
          
          {currentView === "bulk-import" && (
            <BulkProductImportPage onNavigate={handleNavigate} />
          )}
          
          {currentView === "inventory" && (
            <InventoryManagementPage onNavigate={handleNavigate} />
          )}
          
          {currentView === "chat" && (
            <ChatInterfacePage onNavigate={handleNavigate} />
          )}
          
          {currentView === "messages" && (
            <MessagesPage onNavigate={handleNavigate} />
          )}
          
          {currentView === "support" && (
            <SupportPage onNavigate={handleNavigate} />
          )}
          
          {currentView === "delivery-terms-help" && (
            <DeliveryTermsHelpPage onNavigate={handleNavigate} />
          )}
          
          {currentView === "factories" && (
            <FactoriesDirectoryPage onNavigate={handleNavigate} />
          )}
          
          {currentView === "packaging" && (
            <PackagingMarketplacePage onNavigate={handleNavigate} />
          )}
          
          {currentView === "subscription" && (
            <SubscriptionManagement onNavigate={handleNavigate} />
          )}
          
          {currentView === "subscription-management" && (
            <SubscriptionManagement onNavigate={handleNavigate} />
          )}
          
          {currentView === "premium-listings" && (
            <PremiumListingManager onNavigate={handleNavigate} />
          )}
          
          {currentView === "admin" && (
            <AdminPanel onNavigate={handleNavigate} />
          )}
          
          {currentView === "admin-panel" && (
            <AdminPanel onNavigate={handleNavigate} />
          )}
          
          {currentView === "currency-rates" && (
            <CurrencyRatesPage onNavigate={handleNavigate} />
          )}
          
          {currentView === "escrow-explainer" && (
            <EscrowExplainerPage onNavigate={handleNavigate} />
          )}
          
          {currentView === "learning-center" && (
            <LearningCenter onNavigate={handleNavigate} />
          )}
          
          {currentView === "learning-article" && (
            <LearningArticlePage onNavigate={handleNavigate} articleId={selectedArticleId} />
          )}
          
          {currentView === "seller-orders" && (
            <SellerOrdersPage onNavigate={handleNavigate} />
          )}
          
          {currentView === "seller-analytics" && (
            <SellerAnalyticsPage onNavigate={handleNavigate} />
          )}
          
          {currentView === "cart" && (
            <CartPage onNavigate={handleNavigate} />
          )}
          
          {currentView === "checkout" && (
            <CheckoutPage onNavigate={handleNavigate} />
          )}
          
          {currentView === "fragrance-blends" && (
            <FragranceBlendsMarketplace onNavigate={handleNavigate} />
          )}
          
          {currentView === "fragrance-ingredients" && (
            <FragranceIngredientsMarketplace onNavigate={handleNavigate} />
          )}
          
          {currentView === "fragrance-detail" && (
            <FragranceDetailPage onNavigate={handleNavigate} fragranceId={selectedFragranceId} />
          )}
          
          {currentView === "fragrance-ingredient-detail" && (
            <MaterialDetailPage onNavigate={handleNavigate} />
          )}
          
          {currentView === "event-landing" && (
            <EventLandingPage onNavigate={handleNavigate} />
          )}
          
          {currentView === "event-emails" && (
            <EventEmailDesigns onNavigate={handleNavigate} />
          )}
          
          {currentView === "projects" && (
            <ProjectsPage onNavigate={handleNavigate} />
          )}
          
          {showOnboarding && (
            <OnboardingModal 
              isOpen={showOnboarding}
              onClose={() => setShowOnboarding(false)} 
              onNavigate={handleNavigate}
              userType={userType}
            />
          )}
          
          {registeredUserType && (
            <UserOnboardingFlow 
              isOpen={showOnboarding && registeredUserType !== null}
              userType={registeredUserType}
              onComplete={() => {
                setShowOnboarding(false);
                setRegisteredUserType(null);
                handleNavigate(registeredUserType === "company" ? "account-dashboard" : "marketplace-hub");
              }}
            />
          )} */}
        </div>



  );
}
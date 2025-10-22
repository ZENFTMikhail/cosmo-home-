export type Language = 'en' | 'ru';

export const translations = {
  en: {
    // Navigation
    nav: {
      home: 'Home',
      marketplace: 'Marketplace',
      brandDashboard: 'Brand Dashboard',
      supplierDashboard: 'Supplier Dashboard',
      myAccount: 'My Account',
      notifications: 'Notifications',
      cart: 'Quote Cart',
      signOut: 'Sign Out',
    },
    
    // Common Actions
    actions: {
      requestSample: 'Request Sample',
      requestQuote: 'Request Quote',
      chatWithSupplier: 'Chat with Supplier',
      addToQuote: 'Add to Quote',
      viewDetails: 'View Details',
      download: 'Download',
      upload: 'Upload',
      send: 'Send',
      cancel: 'Cancel',
      confirm: 'Confirm',
      save: 'Save',
      share: 'Share',
      bookmark: 'Bookmark',
      bookmarked: 'Saved',
      search: 'Search',
      filter: 'Filter',
      sortBy: 'Sort by',
      clearAll: 'Clear all',
      apply: 'Apply',
      edit: 'Edit',
      delete: 'Delete',
      viewAll: 'View All',
      scheduleCall: 'Schedule Call',
      contactSupport: 'Contact Support',
    },
    
    // Hero Section
    hero: {
      title: 'Connect with Verified Cosmetics Manufacturers',
      subtitle: 'Global B2B marketplace for beauty brands, contract manufacturers, and ingredient suppliers',
      ctaBrand: 'Start as Brand',
      ctaSupplier: 'Join as Supplier',
      trustBadge: 'Trusted by 500+ beauty brands worldwide',
    },
    
    // Product Catalog
    catalog: {
      title: 'Raw Materials Catalog',
      searchPlaceholder: 'Search by INCI, CAS, or keyword',
      showingResults: 'Showing',
      materials: 'materials',
      found: 'found',
      noResults: 'No materials found',
      noResultsDescription: 'No materials match your current filters. Try adjusting your selection to see more results.',
      filters: 'Filters',
      category: 'Category',
      useCase: 'Use Case',
      origin: 'Origin',
      certifications: 'Certifications',
      supplier: 'Supplier / Manufacturer',
      country: 'Country of Origin',
      priceRange: 'Price Range',
      moq: 'Min Order Quantity',
      availability: 'Availability',
      inStock: 'In Stock',
      withMSDS: 'With MSDS',
      includePrivateLabel: 'Include private label materials',
      volumePricing: 'Volume Pricing Available',
      calculateTotal: 'Calculate Total Cost',
    },
    
    // Material Detail
    materialDetail: {
      suppliedBy: 'Supplied by',
      reviews: 'reviews',
      keyCharacteristics: 'Key Characteristics',
      inciName: 'INCI Name',
      casNumber: 'CAS Number',
      ecNumber: 'EC Number',
      hsCode: 'HS Code',
      origin: 'Origin',
      source: 'Source',
      form: 'Form',
      solubility: 'Solubility',
      phRange: 'pH Range',
      usageLevel: 'Usage Level',
      shelfLife: 'Shelf Life',
      certifications: 'Certifications',
      
      // Tabs
      description: 'Description',
      specifications: 'Specifications / TDS',
      safety: 'Safety & Docs',
      applications: 'Applications',
      supplierInfo: 'Supplier Info',
      reviewsTab: 'Reviews',
      regulatory: 'Regulatory',
      
      // Description Content
      productDescription: 'Product Description',
      keyBenefits: 'Key Benefits in Formulations',
      recommendedUsage: 'Recommended Usage',
      typicalUsage: 'Typical usage level',
      
      // Specifications
      technicalSpecs: 'Technical Specifications',
      parameter: 'Parameter',
      specification: 'Specification',
      testMethod: 'Test Method',
      downloadTDS: 'Download TDS',
      
      // Safety
      documentation: 'Documentation & Certificates',
      safetyInfo: 'Safety Information',
      safetyWarning: 'Always refer to the Material Safety Data Sheet (MSDS) for complete safety information.',
      
      // Applications
      recommendedApplications: 'Recommended Applications',
      typicalUsageColon: 'Typical usage:',
      formulationSupport: 'Formulation Support',
      formulationSupportText: 'Need help incorporating this ingredient into your formulation? Our technical team can provide sample formulas and application guidance.',
      contactTechnical: 'Contact Technical Support',
      
      // Supplier Info
      companyCertifications: 'Company Certifications',
      otherMaterials: 'Other Materials from This Supplier',
      established: 'Est.',
      
      // Reviews
      customerReviews: 'Customer Reviews',
      outOf: 'out of',
      askQuestion: 'Ask a Question',
      verifiedBuyer: 'Verified Buyer',
      
      // Regulatory
      reachCompliance: 'REACH Compliance',
      reachNumber: 'REACH Registration Number',
      regionalApproval: 'Regional Approval Status',
      restrictions: 'Restrictions & Limitations',
      
      // Pricing Sidebar
      pricingAvailability: 'Pricing & Availability',
      forQuantity: 'For quantities',
      minimumOrder: 'Minimum Order',
      leadTime: 'Lead Time',
      stockStatus: 'Stock Status',
      unitPrice: 'Unit price',
      total: 'Total',
      volumePricingAvailable: 'Volume Pricing Available',
      volumeQuote: 'Request Volume Quote',
      needHelp: 'Need Technical Support?',
      expertHelp: 'Our formulation experts are here to help with your project.',
      getExpertHelp: 'Get Expert Help',
      quantity: 'Quantity',
      savings: 'Savings',
    },
    
    // Sample Request Modal
    sampleRequest: {
      title: 'Request Material Sample',
      description: 'Request a sample of',
      from: 'from',
      freeSample: 'Free Sample',
      shipping: 'shipping',
      sampleSize: 'Sample Size',
      quantity: 'Quantity',
      deliveryAddress: 'Delivery Address',
      addNewAddress: '+ Add new address',
      noteToSupplier: 'Note to Supplier (Optional)',
      notePlaceholder: 'Any specific requirements or questions about the sample...',
      estimatedDelivery: 'Estimated Delivery',
      costBreakdown: 'Cost Breakdown',
      sample: 'Sample',
      shippingCost: 'Shipping',
      ndaAgreement: 'I agree to sign the supplier\'s NDA before receiving the sample',
      confirmRequest: 'Confirm Sample Request',
    },
    
    // Quote Request Modal
    quoteRequest: {
      title: 'Request Price Quote',
      description: 'Get a customized quote from',
      requiredVolume: 'Required Volume',
      deliveryTerms: 'Delivery Terms',
      shippingCountry: 'Shipping Country',
      orderFrequency: 'Order Frequency',
      oneTime: 'One-time',
      monthly: 'Monthly',
      quarterly: 'Quarterly',
      annually: 'Annually',
      requiredCerts: 'Required Certifications (Optional)',
      additionalReqs: 'Additional Requirements / Technical Specifications',
      reqsPlaceholder: 'Specify any technical requirements, quality standards, or special conditions...',
      attachDocs: 'Attach Documents (Optional)',
      uploadPrompt: 'Click to upload or drag and drop',
      uploadHint: 'PDF, DOC, XLS (max. 10MB)',
      expectedResponse: 'Expected Response Time',
      responseText: 'The supplier typically responds to quote requests within 1-3 business days. You\'ll receive a notification when they reply.',
      sendRequest: 'Send Quote Request',
    },
    
    // Chat Interface
    chat: {
      online: 'Online',
      offline: 'Offline',
      discussing: 'Discussing',
      typePlaceholder: 'Type your message...',
      responseTime: 'Typical response time: Within 2 hours during business hours',
      sampleSent: 'Sample request sent • Awaiting confirmation',
      quoteSent: 'Quote request sent',
    },
    
    // Dashboard
    dashboard: {
      welcome: 'Welcome back',
      activeRFQs: 'Active RFQs',
      pendingQuotes: 'Pending Quotes',
      activeOrders: 'Active Orders',
      savedMaterials: 'Saved Materials',
      recentActivity: 'Recent Activity',
      quickActions: 'Quick Actions',
      browseMarketplace: 'Browse Marketplace',
      createRFQ: 'Create RFQ',
      viewOrders: 'View Orders',
      status: 'Status',
      pending: 'Pending',
      inProgress: 'In Progress',
      completed: 'Completed',
      expired: 'Expired',
    },
    
    // Time and Date
    time: {
      today: 'Today',
      yesterday: 'Yesterday',
      daysAgo: 'days ago',
      weeksAgo: 'weeks ago',
      monthsAgo: 'months ago',
      businessDays: 'business days',
      weeks: 'weeks',
    },
    
    // Validation Messages
    validation: {
      required: 'This field is required',
      invalidEmail: 'Invalid email address',
      minLength: 'Minimum length is',
      maxLength: 'Maximum length is',
      invalidFormat: 'Invalid format',
    },
    
    // Status Messages
    status: {
      loading: 'Loading...',
      saving: 'Saving...',
      saved: 'Saved successfully',
      error: 'An error occurred',
      success: 'Success',
      noData: 'No data available',
    },
    
    // Formulator
    formulator: {
      title: 'Formulator',
      newFormula: 'New Formula',
      savedFormulas: 'Saved Formulas',
      backToMaterials: 'Back to Raw Materials',
      backToList: 'Back to Formula List',
      searchFormulas: 'Search formulas...',
      
      // Formula List
      myFormulas: 'My Formulas',
      productType: 'Product Type',
      lastEdited: 'Last Edited',
      createdDate: 'Created Date',
      sortBy: 'Sort By',
      filterByStatus: 'Filter by Status',
      filterByType: 'Filter by Type',
      allStatuses: 'All Statuses',
      allTypes: 'All Types',
      
      // Batch Calculator
      batchCalculator: 'Batch Calculator',
      batchSize: 'Batch Size',
      customSize: 'Custom Size',
      ingredient: 'Ingredient',
      weight: 'Weight',
      
      // Version Comparison
      compareVersions: 'Compare Versions',
      selectVersions: 'Select two versions to compare',
      version1: 'Version 1',
      version2: 'Version 2',
      differences: 'Differences',
      additions: 'Additions',
      removals: 'Removals',
      changes: 'Changes',
      
      // Testing
      addTest: 'Add Test',
      testType: 'Test Type',
      dueDate: 'Due Date',
      overdue: 'Overdue',
      upcoming: 'Upcoming',
      testStatus: 'Test Status',
      notStarted: 'Not Started',
      inProgress: 'In Progress',
      passed: 'Passed',
      failed: 'Failed',
      
      // Formula Overview
      formulaName: 'Formula Name',
      projectName: 'Project / Client',
      formulaNumber: 'Formula Number',
      version: 'Version',
      status: 'Status',
      notes: 'Notes / Description',
      
      // Status Options
      statusDraft: 'Draft',
      statusTesting: 'Testing',
      statusFinalized: 'Finalized',
      
      // Raw Materials Table
      rawMaterials: 'Raw Materials',
      addIngredient: 'Add Ingredient',
      inciName: 'INCI Name',
      tradeName: 'Trade Name',
      percentage: '% Used',
      function: 'Function',
      costPerKg: 'Cost per kg',
      supplier: 'Supplier',
      viewCard: 'View Card',
      totalPercentage: 'Total',
      
      // Add Ingredient Modal
      searchIngredients: 'Search ingredients...',
      baseFormulations: 'Base Formulations',
      tagSystem: 'Tags',
      tagPreservative: 'Preservative',
      tagActive: 'Active',
      tagFragrance: 'Fragrance',
      tagEmulsifier: 'Emulsifier',
      tagThickener: 'Thickener',
      
      // Testing & Stability
      testingStability: 'Testing & Stability',
      sampleVersion: 'Sample Version',
      thermostability: 'Thermostability',
      centrifugeTest: 'Centrifuge Test',
      phTest: 'pH Test',
      microbiologicalTest: 'Microbiological Test',
      testDate: 'Test Date',
      result: 'Result',
      expectedRange: 'Expected Range',
      actualValue: 'Actual Value',
      comments: 'Comments',
      attachments: 'Attachments',
      uploadPhoto: 'Upload Photo',
      setReminder: 'Set Reminder',
      
      // Cost & Export
      costExport: 'Cost & Export',
      costPerBatch: 'Cost per Batch',
      costPer100g: 'Cost per 100g',
      costPer1kg: 'Cost per 1kg',
      profitMargin: 'Profit Margin (%)',
      exportTechCard: 'Export Tech Card (PDF)',
      exportFormula: 'Export Formula (Excel)',
      exportSafetyDocs: 'Export Safety Docs (ZIP)',
      print: 'Print',
      
      // Collaboration
      collaboration: 'Collaboration',
      assignTo: 'Assign to',
      lockFormula: 'Lock Formula',
      unlockFormula: 'Unlock Formula',
      addComment: 'Add comment...',
      
      // Actions
      save: 'Save',
      saveAsDraft: 'Save as Draft',
      duplicate: 'Duplicate',
      delete: 'Delete',
      export: 'Export',
      
      // Currency
      currency: 'Currency',
      exchangeRate: 'Exchange Rate',
    },
    
    // Authentication
    auth: {
      signIn: 'Sign In',
      signUp: 'Sign Up',
      signOut: 'Sign Out',
      email: 'Email',
      password: 'Password',
      confirmPassword: 'Confirm Password',
      fullName: 'Full Name',
      companyName: 'Company Name (Optional)',
      forgotPassword: 'Forgot Password?',
      continueAsGuest: 'Continue as Guest',
      signInWithGoogle: 'Sign in with Google',
      signInWithApple: 'Sign in with Apple',
      alreadyHaveAccount: 'Already have an account?',
      dontHaveAccount: "Don't have an account?",
      createAccount: 'Create Account',
      resetPassword: 'Reset Password',
      backToLogin: 'Back to Login',
    },
    
    // Account/Dashboard
    account: {
      myAccount: 'My Account',
      welcome: 'Welcome back',
      dashboard: 'Dashboard',
      orders: 'Orders',
      savedFormulas: 'Saved Formulas',
      myCompanies: 'My Companies',
      billing: 'Billing & Subscription',
      settings: 'Settings',
      profile: 'Profile',
      teamMembers: 'Team Members',
      adminPanel: 'Admin Panel',
      
      // Orders
      activeOrders: 'Active Orders',
      completedOrders: 'Completed Orders',
      canceledOrders: 'Canceled Orders',
      orderNumber: 'Order №',
      orderDate: 'Order Date',
      totalAmount: 'Total Amount',
      orderStatus: 'Status',
      viewOrder: 'View Order',
      
      // Company
      companyProfile: 'Company Profile',
      companyType: 'Company Type',
      companyDescription: 'Company Description',
      uploadLogo: 'Upload Logo',
      website: 'Website',
      socialMedia: 'Social Media',
      publicProfile: 'Public Profile',
      
      // Team
      inviteMembers: 'Invite Members',
      inviteByEmail: 'Invite by Email',
      role: 'Role',
      owner: 'Owner',
      editor: 'Editor',
      viewer: 'Viewer',
      sendInvite: 'Send Invite',
      removeMember: 'Remove Member',
      
      // Subscription
      currentPlan: 'Current Plan',
      upgradePlan: 'Upgrade Plan',
      cancelSubscription: 'Cancel Subscription',
      renewSubscription: 'Renew Subscription',
      billingHistory: 'Billing History',
    },
    
    // Pricing Plans
    pricing: {
      pricingPlans: 'Pricing Plans',
      choosePlan: 'Choose Your Plan',
      free: 'Free',
      pro: 'Pro',
      enterprise: 'Enterprise',
      perMonth: 'per month',
      perYear: 'per year',
      selectPlan: 'Select Plan',
      currentPlan: 'Current Plan',
      popular: 'Popular',
      features: 'Features',
      compareFeatures: 'Compare Features',
      allFeatures: 'All Features',
    },
    
    // Seller Cabinet
    seller: {
      sellerCabinet: 'Seller Cabinet',
      myProducts: 'My Products',
      addProduct: 'Add Product',
      editProduct: 'Edit Product',
      productTitle: 'Product Title',
      productDescription: 'Product Description',
      uploadPhotos: 'Upload Photos',
      pricing: 'Pricing',
      category: 'Category',
      inventory: 'Warehouse & Inventory',
      sku: 'SKU',
      stockQuantity: 'Stock Quantity',
      salesAnalytics: 'Sales Analytics',
      totalSales: 'Total Sales',
      totalRevenue: 'Total Revenue',
      topProducts: 'Top Products',
      recentOrders: 'Recent Orders',
    },
    
    // Product Manager Dashboard
    productManager: {
      title: 'Product Development Dashboard',
      addNewProduct: 'Add New Product',
      allProjects: 'All Projects',
      myProjects: 'My Projects',
      upcomingDeadlines: 'Upcoming Deadlines',
      
      // Filters
      filterByBrand: 'Filter by Brand',
      filterByType: 'Filter by Type',
      filterByStatus: 'Filter by Status',
      filterByDeadline: 'Filter by Deadline',
      filterByPerson: 'Filter by Person',
      
      // Project Details
      productName: 'Product Name',
      internalCode: 'Internal Code',
      linkedFormulation: 'Linked Formulation',
      responsiblePerson: 'Responsible Person',
      deadline: 'Deadline',
      eta: 'ETA',
      viewTimeline: 'View Timeline',
      progress: 'Progress',
      
      // Status Stages
      statusBrief: 'Product Brief',
      statusRnD: 'R&D',
      statusFormulation: 'Formulation',
      statusLabSample: 'Lab Sample',
      statusStabilityTest: 'Stability Test',
      statusInternalTests: 'Internal Tests',
      statusFocusGroup: 'Focus Group',
      statusPackaging: 'Packaging',
      statusRegulatory: 'Regulatory',
      statusFinalApproval: 'Final Approval',
      statusProduction: 'Production',
      statusLaunchReady: 'Launch Ready',
      statusLaunched: 'Launched',
      
      // Actions
      viewDetails: 'View Details',
      editProject: 'Edit Project',
      archiveProject: 'Archive Project',
      exportData: 'Export Data',
      
      // Timeline
      timeline: 'Project Timeline',
      completedSteps: 'Completed Steps',
      currentStep: 'Current Step',
      upcomingSteps: 'Upcoming Steps',
      
      // Project Info
      projectDetails: 'Project Details',
      teamMembers: 'Team Members',
      attachments: 'Attachments',
      activityLog: 'Activity Log',
      noProjectsYet: 'No projects yet',
      createFirstProject: 'Create your first product development project',
    },
    
    // Focus Group & Feedback
    focusGroup: {
      title: 'Focus Group Testing',
      createFocusGroup: 'Create Focus Group',
      allTests: 'All Tests',
      pendingTests: 'Pending',
      completedTests: 'Completed',
      compareSamples: 'Compare Samples',
      analytics: 'Analytics',
      
      // Test Details
      sampleCode: 'Sample Code',
      testDate: 'Test Date',
      participants: 'Participants',
      panelType: 'Panel Type',
      testType: 'Test Type',
      feedbackScore: 'Feedback Score',
      viewReport: 'View Report',
      
      // Test Types
      typeBlind: 'Blind Test',
      typeOpen: 'Open Test',
      typeInternal: 'Internal',
      typeExternal: 'External',
      
      // Status
      statusPlanned: 'Planned',
      statusInProgress: 'In Progress',
      statusCompleted: 'Completed',
      
      // Feedback Questions
      overallSatisfaction: 'Overall Satisfaction',
      texture: 'Texture',
      scent: 'Scent',
      absorption: 'Absorption',
      skinFeel: 'Skin Feel After Use',
      preference: 'Preference vs Existing Product',
      wouldBuy: 'Would You Buy?',
      
      // Results
      testResults: 'Test Results',
      participantFeedback: 'Participant Feedback',
      openComments: 'Open Comments',
      finalRecommendation: 'Final Recommendation',
      approve: 'Approve',
      improve: 'Improve & Retest',
      reject: 'Reject',
      
      // Create Form
      selectFormula: 'Select Formula',
      targetAudience: 'Target Audience',
      scheduleTest: 'Schedule Test',
      numberOfParticipants: 'Number of Participants',
      testDuration: 'Test Duration (days)',
      feedbackTemplate: 'Feedback Template',
      
      // Charts
      comparisonChart: 'Version Comparison',
      scoreBreakdown: 'Score Breakdown',
      vsMarketLeader: 'vs Market Leader',
      
      noTestsYet: 'No tests yet',
      createFirstTest: 'Create your first focus group test',
    },
    
    // Factories Directory
    factories: {
      title: 'Contract Manufacturing Factories',
      subtitle: 'Find verified manufacturing partners worldwide',
      searchPlaceholder: 'Search by factory name, location, or specialization',
      viewProfile: 'View Profile',
      sendInquiry: 'Send Inquiry',
      monthlyCapacity: 'Monthly Capacity',
      moqRange: 'MOQ Range',
      certifications: 'Certifications',
      specializations: 'Specializations',
      established: 'Established',
      employees: 'Employees',
      backToDirectory: 'Back to Directory',
    },
    
    // Packaging
    packaging: {
      title: 'Packaging & Containers',
      subtitle: 'Find the perfect packaging solution for your cosmetic products',
      searchPlaceholder: 'Search packaging...',
      requestQuote: 'Request Quote',
      addToWishlist: 'Add to Wishlist',
      saved: 'Saved',
      inStock: 'In Stock',
      volume: 'Volume',
      material: 'Material',
      type: 'Type',
      moq: 'MOQ',
      leadTime: 'Lead Time',
      pricePerUnit: 'Price per unit',
      per1000: 'Per 1000',
      availableColors: 'Available Colors',
      specifications: 'Specifications',
      supplierInfo: 'Supplier Information',
      viewAllProducts: 'View All Products',
      quantityRequired: 'Quantity Required',
      customizationReqs: 'Customization Requirements',
      deliveryCountry: 'Delivery Country',
      additionalNotes: 'Additional Notes',
      sendRequest: 'Send Request',
      noPackagingFound: 'No packaging found',
      tryAdjustingFilters: 'Try adjusting your filters or search query',
      clearFilters: 'Clear Filters',
      backToPackaging: 'Back to Packaging',
      shipsFrom: 'Ships from',
      allTypes: 'All Types',
      allMaterials: 'All Materials',
      allCategories: 'All Categories',
      showing: 'Showing',
      results: 'results',
    },
    
    // Tenders & Procurement
    tenders: {
      title: 'Tenders & Procurement',
      createTender: 'Create Tender',
      myTenders: 'My Tenders',
      incomingTenders: 'Incoming Tenders',
      submittedOffers: 'Submitted Offers',
      allTenders: 'All Tenders',
      
      // Tender Form
      productName: 'Product Name',
      desiredQuantity: 'Desired Quantity',
      targetPrice: 'Target Price (Optional)',
      deliveryTerms: 'Delivery Terms (INCOTERMS)',
      responseDeadline: 'Response Deadline',
      uploadSpecs: 'Upload Specifications',
      additionalComments: 'Additional Comments',
      
      // Tender Details
      tenderDetails: 'Tender Details',
      postedBy: 'Posted By',
      postedOn: 'Posted On',
      expiresOn: 'Expires On',
      timeRemaining: 'Time Remaining',
      numberOfOffers: 'Number of Offers',
      bestOffer: 'Best Offer',
      viewOffers: 'View Offers',
      closeTender: 'Close Tender',
      editTender: 'Edit Tender',
      
      // Offer Form
      submitOffer: 'Submit Offer',
      offeredPrice: 'Offered Price',
      minimumOrderQty: 'Minimum Order Quantity',
      deliveryTime: 'Delivery Time (days)',
      uploadDocuments: 'Upload COA/Documents',
      offerComments: 'Comments',
      
      // Status
      statusActive: 'Active',
      statusClosed: 'Closed',
      statusArchived: 'Archived',
      statusPending: 'Pending',
      statusAccepted: 'Accepted',
      statusRejected: 'Rejected',
      
      // Filters
      filterByCategory: 'Filter by Category',
      filterByVolume: 'Filter by Volume',
      filterByLocation: 'Filter by Location',
      sortByNewest: 'Newest First',
      sortByDeadline: 'By Deadline',
      sortByValue: 'By Value',
      
      // Labels
      urgent: 'Urgent',
      exclusive: 'Exclusive',
      daysLeft: 'days left',
      hoursLeft: 'hours left',
      expired: 'Expired',
      watchTender: 'Watch Tender',
      unwatchTender: 'Unwatch Tender',
      compareOffers: 'Compare Offers',
      acceptOffer: 'Accept Offer',
      rejectOffer: 'Reject Offer',
      noTendersYet: 'No tenders yet',
      noOffersYet: 'No offers yet',
      createFirstTender: 'Create your first tender',
      browseIncomingTenders: 'Browse incoming tenders',
    },
  },
  
  ru: {
    // Navigation
    nav: {
      home: 'Главная',
      marketplace: 'Маркетплейс',
      brandDashboard: 'Панель бренда',
      supplierDashboard: 'Панель поставщика',
      myAccount: 'Мой аккаунт',
      notifications: 'Уведомления',
      cart: 'Корзина запросов',
      signOut: 'Выйти',
    },
    
    // Common Actions
    actions: {
      requestSample: 'Запрос обраца',
      requestQuote: 'Запрос цены',
      chatWithSupplier: 'Чат с поставщиком',
      addToQuote: 'Добавить в запрос',
      viewDetails: 'Подробнее',
      download: 'Скачать',
      upload: 'Загрузить',
      send: 'Отправить',
      cancel: 'Отмена',
      confirm: 'Подтвердить',
      save: 'Сохранить',
      share: 'Поделиться',
      bookmark: 'В закладки',
      bookmarked: 'Сохранено',
      search: 'Поиск',
      filter: 'Фиьтр',
      sortBy: 'Сортировать',
      clearAll: 'Очистить всё',
      apply: 'Применить',
      edit: 'Редактировать',
      delete: 'Удалить',
      viewAll: 'Показать всё',
      scheduleCall: 'Назначить звонок',
      contactSupport: 'Связаться с поддержкой',
    },
    
    // Hero Section
    hero: {
      title: 'Связь с проверенными производителями космеики',
      subtitle: 'Глобальный B2B маркетплейс для косметических брендов, контрактных производителей и поставщиков ингредиентов',
      ctaBrand: 'Начать как бренд',
      ctaSupplier: 'Присоединиться как поставщик',
      trustBadge: 'Нам доверяют более 500 косметических брендов по всему миру',
    },
    
    // Product Catalog
    catalog: {
      title: 'Каталог сырья',
      searchPlaceholder: 'Поиск по INCI, CAS или ключевому слову',
      showingResults: 'Показано',
      materials: 'материалов',
      found: 'найдено',
      noResults: 'Материалы не найдены',
      noResultsDescription: 'Нет маериалов, соответствующих вашим фильтрам. Попробуйте изменить настройки для отображения результатов.',
      filters: 'Фильтры',
      category: 'Категория',
      useCase: 'Применение',
      origin: 'Происхождение',
      certifications: 'Сертификаты',
      supplier: 'Поставщик / Производитель',
      country: 'Страна происхождения',
      priceRange: 'Диапазон цен',
      moq: 'Мин. партия',
      availability: 'Доступность',
      inStock: 'В нличии',
      withMSDS: 'С MSDS',
      includePrivateLabel: 'Включить материалы под собственным брендом',
      volumePricing: 'Доступны оптовые цены',
      calculateTotal: 'Рассчитать общую стоимость',
    },
    
    // Material Detail
    materialDetail: {
      suppliedBy: 'Поставщик',
      reviews: 'отзывов',
      keyCharacteristics: 'Ключевые характеристики',
      inciName: 'Название INCI',
      casNumber: 'Номер CAS',
      ecNumber: 'Номер EC',
      hsCode: 'Код ТН ВЭД',
      origin: 'Происхождение',
      source: 'Источник',
      form: 'Форма',
      solubility: 'Растворимость',
      phRange: 'Диапазон pH',
      usageLevel: 'Уровень использования',
      shelfLife: 'Срок годности',
      certifications: 'Сертификаты',
      
      // Tabs
      description: 'Описание',
      specifications: 'Спецификации / ТДС',
      safety: 'Безопасность и документы',
      applications: 'Применение',
      supplierInfo: 'О поставщике',
      reviewsTab: 'Отзывы',
      regulatory: 'Регуляторные данные',
      
      // Description Content
      productDescription: 'Описание продукта',
      keyBenefits: 'Ключевые преимущества в составах',
      recommendedUsage: 'Рекомендуемое применение',
      typicalUsage: 'Типичный уровень использования',
      
      // Specifications
      technicalSpecs: 'Технические характеристики',
      parameter: 'Параметр',
      specification: 'Спецификация',
      testMethod: 'Метод испытания',
      downloadTDS: 'Скачать ТДС',
      
      // Safety
      documentation: 'Документация и сертификаты',
      safetyInfo: 'Информаци о беопасности',
      safetyWarning: 'Всегда обращайтесь к Паспорту безопасности материала (MSDS) для получения полной информации о безопасности.',
      
      // Applications
      recommendedApplications: 'Рекомендуемые области применения',
      typicalUsageColon: 'Типичное использование:',
      formulationSupport: 'Поддержка разработки',
      formulationSupportText: 'Нужна помощь в добавлении этого ингредиента в вашу формулу? Наша техническая команда может предоставить примеры формул и рекомендации по применению.',
      contactTechnical: 'Связаться с технической поддержкой',
      
      // Supplier Info
      companyCertifications: 'Сертификаты компании',
      otherMaterials: 'Другие материалы от этого поставщика',
      established: 'Основана',
      
      // Reviews
      customerReviews: 'Отзывы клиентов',
      outOf: 'из',
      askQuestion: 'Задать вопрос',
      verifiedBuyer: 'Проверенный покупатель',
      
      // Regulatory
      reachCompliance: 'Соответствие REACH',
      reachNumber: 'Регистрационный номер REACH',
      regionalApproval: 'Статус регионального одобрения',
      restrictions: 'Ограничения',
      
      // Pricing Sidebar
      pricingAvailability: 'Цены и наличие',
      forQuantity: 'Для объёма',
      minimumOrder: 'Минимальный заказ',
      leadTime: 'Срок поставки',
      stockStatus: 'Статус наличия',
      unitPrice: 'Цена за единицу',
      total: 'Итого',
      volumePricingAvailable: 'Доступны оптовые цены',
      volumeQuote: 'Запросить оптовую цену',
      needHelp: 'Нужна техническая поддержка?',
      expertHelp: 'Наши эксперты по формулировкам готовы помочь с вашим проектом.',
      getExpertHelp: 'Получить помощь эксперта',
      quantity: 'Количество',
      savings: 'Экономия',
    },
    
    // Sample Request Modal
    sampleRequest: {
      title: 'Запрос образца материала',
      description: 'Запрос образца',
      from: 'от',
      freeSample: 'Бесплатный образец',
      shipping: 'доставка',
      sampleSize: 'Размер образца',
      quantity: 'Количество',
      deliveryAddress: 'Адрес доставки',
      addNewAddress: '+ Добавить новый адрес',
      noteToSupplier: 'Примечание для поставщика (необязательно)',
      notePlaceholder: 'Любые особые требования или вопросы об образце...',
      estimatedDelivery: 'Ориентировочная доставка',
      costBreakdown: 'Стоимость',
      sample: 'Образец',
      shippingCost: 'Доставка',
      ndaAgreement: 'Я согласен подписать соглашение о неразглашении поставщика перед получением образца',
      confirmRequest: 'Подтвердить запрос образца',
    },
    
    // Quote Request Modal
    quoteRequest: {
      title: 'Запрос цены',
      description: 'Получите индивидуальное предложение от',
      requiredVolume: 'Требуемый объём',
      deliveryTerms: 'Условия поставки',
      shippingCountry: 'Страна доставки',
      orderFrequency: 'Частота заказов',
      oneTime: 'Разовый',
      monthly: 'Ежемесячно',
      quarterly: 'Ежеквартально',
      annually: 'Ежегодно',
      requiredCerts: 'Требуемые сертификаты (необязательно)',
      additionalReqs: 'Дополнительные требования / Технические спецификации',
      reqsPlaceholder: 'Укажите любые технические требования, стандарты качества или особые условия...',
      attachDocs: 'Прикрепить документы (необязательно)',
      uploadPrompt: 'Нажмите для загрузки или перетащите',
      uploadHint: 'PDF, DOC, XLS (макс. 10МБ)',
      expectedResponse: 'Ожидаемое время ответа',
      responseText: 'Поставщик обычно отвечает на запросы цен в течение 1-3 рабочих дней. Вы получите уведомление, когда они ответят.',
      sendRequest: 'Отправить запрос цены',
    },
    
    // Chat Interface
    chat: {
      online: 'В сети',
      offline: 'Не в сети',
      discussing: 'Обсуждение',
      typePlaceholder: 'Введите сообщение...',
      responseTime: 'Обычное время ответа: в течение 2 часов в рабочее время',
      sampleSent: 'Запрос образца отправлен • Ожидание подтверждения',
      quoteSent: 'Запрос цены отправлен',
    },
    
    // Dashboard
    dashboard: {
      welcome: 'С возвращением',
      activeRFQs: 'Активные запросы',
      pendingQuotes: 'Ожидающие предложения',
      activeOrders: 'Активные заказы',
      savedMaterials: 'Сохранённые материалы',
      recentActivity: 'Последняя активность',
      quickActions: 'Быстрые действия',
      browseMarketplace: 'Обзор маркетплейса',
      createRFQ: 'Создать запрос',
      viewOrders: 'Просмотр заказов',
      status: 'Статус',
      pending: 'Ожидание',
      inProgress: 'В процессе',
      completed: 'Завершено',
      expired: 'Истекло',
    },
    
    // Time and Date
    time: {
      today: 'Сегодня',
      yesterday: 'Вчера',
      daysAgo: 'дней назад',
      weeksAgo: 'недель назад',
      monthsAgo: 'месяцев назад',
      businessDays: 'рабочих дней',
      weeks: 'недель',
    },
    
    // Validation Messages
    validation: {
      required: 'Это поле обязательно',
      invalidEmail: 'Неверный адрес элктронной почты',
      minLength: 'Минимальная длина',
      maxLength: 'Максимальная длина',
      invalidFormat: 'Неверный формат',
    },
    
    // Status Messages
    status: {
      loading: 'Загрузка...',
      saving: 'Сохранение...',
      saved: 'Успешно сохранено',
      error: 'Произошла ошибка',
      success: 'Успешно',
      noData: 'Нет данных',
    },
    
    // Formulator
    formulator: {
      title: 'Формулятор',
      newFormula: 'Новая формула',
      savedFormulas: 'Сохранённые формулы',
      backToMaterials: 'К каталогу сырья',
      backToList: 'К списку формул',
      searchFormulas: 'Поиск формул...',
      
      // Formula List
      myFormulas: 'Мои формулы',
      productType: 'Тип продукта',
      lastEdited: 'Последнее изменение',
      createdDate: 'Дата создания',
      sortBy: 'Сортировать',
      filterByStatus: 'Фильтр по статусу',
      filterByType: 'Фильтр по типу',
      allStatuses: 'Все статусы',
      allTypes: 'Все типы',
      
      // Batch Calculator
      batchCalculator: 'Калькулятор партии',
      batchSize: 'Размер партии',
      customSize: 'Произвольный размер',
      ingredient: 'Ингредиент',
      weight: 'Вес',
      
      // Version Comparison
      compareVersions: 'Сравнить версии',
      selectVersions: 'Выберите две версии для сравнения',
      version1: 'Версия 1',
      version2: 'Версия 2',
      differences: 'Различия',
      additions: 'Добавления',
      removals: 'Удаления',
      changes: 'Изменения',
      
      // Testing
      addTest: 'Добавить тест',
      testType: 'Тип теста',
      dueDate: 'Срок',
      overdue: 'Просрочено',
      upcoming: 'Предстоящее',
      testStatus: 'Статус теста',
      notStarted: 'Не начато',
      inProgress: 'В процессе',
      passed: 'Пройдено',
      failed: 'Не пройдено',
      
      // Formula Overview
      formulaName: 'Название формулы',
      projectName: 'Проект / Клиент',
      formulaNumber: 'Номер формулы',
      version: 'Версия',
      status: 'Статус',
      notes: 'Примечания / Описание',
      
      // Status Options
      statusDraft: 'Черновик',
      statusTesting: 'Тестирование',
      statusFinalized: 'Финализирована',
      
      // Raw Materials Table
      rawMaterials: 'Сырьевые материалы',
      addIngredient: 'Добавить ингредиент',
      inciName: 'Название INCI',
      tradeName: 'Торговое название',
      percentage: '% Использования',
      function: 'Функция',
      costPerKg: 'Цена за кг',
      supplier: 'Поставщик',
      viewCard: 'Карточка',
      totalPercentage: 'Итого',
      
      // Add Ingredient Modal
      searchIngredients: 'Поиск ингредиентов...',
      baseFormulations: 'Базовые формулы',
      tagSystem: 'Теги',
      tagPreservative: 'Консервант',
      tagActive: 'Активный',
      tagFragrance: 'Отдушка',
      tagEmulsifier: 'Эмульгатор',
      tagThickener: 'Загуститель',
      
      // Testing & Stability
      testingStability: 'Тестирование и стабильность',
      sampleVersion: 'Версия образца',
      thermostability: 'Термостабильность',
      centrifugeTest: 'Тест центрифуги',
      phTest: 'Тест pH',
      microbiologicalTest: 'Микробиологический тест',
      testDate: 'Дата теста',
      result: 'Результат',
      expectedRange: 'Ожидаемый диапазон',
      actualValue: 'Фактическое значение',
      comments: 'Комментарии',
      attachments: 'Вложения',
      uploadPhoto: 'Загрузить фото',
      setReminder: 'Установить напоминание',
      
      // Cost & Export
      costExport: 'Стоимость и экспорт',
      costPerBatch: 'Стоимость партии',
      costPer100g: 'Стоимость за 100г',
      costPer1kg: 'Стоимость за 1кг',
      profitMargin: 'Маржа прибыли (%)',
      exportTechCard: 'Экспорт тех. карты (PDF)',
      exportFormula: 'Экспорт формулы (Excel)',
      exportSafetyDocs: 'Экспорт документов (ZIP)',
      print: 'Печать',
      
      // Collaboration
      collaboration: 'Совместная работа',
      assignTo: 'Назначить',
      lockFormula: 'Заблокировать формулу',
      unlockFormula: 'Разблокировать формулу',
      addComment: 'Добавить комментарий...',
      
      // Actions
      save: 'Сохранить',
      saveAsDraft: 'Сохранить как черновик',
      duplicate: 'Дублировать',
      delete: 'Удалить',
      export: 'Экспорт',
      
      // Currency
      currency: 'Валюта',
      exchangeRate: 'Курс обмена',
    },
    
    // Authentication
    auth: {
      signIn: 'Войти',
      signUp: 'Регистрация',
      signOut: 'Выйти',
      email: 'Электронная почта',
      password: 'Пароль',
      confirmPassword: 'Подтвердите пароль',
      fullName: 'Полное имя',
      companyName: 'Название компании (необязательно)',
      forgotPassword: 'Забыли пароль?',
      continueAsGuest: 'Продолжить как гость',
      signInWithGoogle: 'Войти через Google',
      signInWithApple: 'Войти через Apple',
      alreadyHaveAccount: 'Уже есть аккаунт?',
      dontHaveAccount: 'Нет аккаунта?',
      createAccount: 'Создать аккаунт',
      resetPassword: 'Сбросить пароль',
      backToLogin: 'Вернуться к входу',
    },
    
    // Account/Dashboard
    account: {
      myAccount: 'Мой аккаунт',
      welcome: 'С возвращением',
      dashboard: 'Панель управления',
      orders: 'Заказы',
      savedFormulas: 'Сохранённые формулы',
      myCompanies: 'Мои компании',
      billing: 'Оплата и подписка',
      settings: 'Настройки',
      profile: 'Профиль',
      teamMembers: 'Участники команды',
      adminPanel: 'Админ-панель',
      
      // Orders
      activeOrders: 'Активные заказы',
      completedOrders: 'Завершённые заказы',
      canceledOrders: 'Отменённые заказы',
      orderNumber: 'Заказ №',
      orderDate: 'Дата заказа',
      totalAmount: 'Общая сумма',
      orderStatus: 'Статус',
      viewOrder: 'Посмотреть заказ',
      
      // Company
      companyProfile: 'Профиль компании',
      companyType: 'Тип компании',
      companyDescription: 'Описание компании',
      uploadLogo: 'Загрузить логотип',
      website: 'Веб-сайт',
      socialMedia: 'оциальные сети',
      publicProfile: 'Публичный профиль',
      
      // Team
      inviteMembers: 'Пригласить участников',
      inviteByEmail: 'Пригласить по email',
      role: 'Роль',
      owner: 'Владелец',
      editor: 'Редактор',
      viewer: 'Наблюдатель',
      sendInvite: 'Отправить приглашение',
      removeMember: 'Удалить участника',
      
      // Subscription
      currentPlan: 'Текущий план',
      upgradePlan: 'Улучшить план',
      cancelSubscription: 'Отменить подписку',
      renewSubscription: 'Продлить подписку',
      billingHistory: 'История платежей',
    },
    
    // Pricing Plans
    pricing: {
      pricingPlans: 'Тарифные планы',
      choosePlan: 'Выберите план',
      free: 'Бесплатный',
      pro: 'Профессиональный',
      enterprise: 'Корпоративный',
      perMonth: 'в месяц',
      perYear: 'в год',
      selectPlan: 'Выбрать план',
      currentPlan: 'Текущий план',
      popular: 'Популярный',
      features: 'Возможности',
      compareFeatures: 'Сравнить функции',
      allFeatures: 'Все функции',
    },
    
    // Seller Cabinet
    seller: {
      sellerCabinet: 'Кабинет продавца',
      myProducts: 'Мои продукты',
      addProduct: 'Добавить продукт',
      editProduct: 'Редактировать продукт',
      productTitle: 'Название продукта',
      productDescription: 'Описание продукта',
      uploadPhotos: 'Загрузить фото',
      pricing: 'Ценообразование',
      category: 'Категория',
      inventory: 'Склад и инвентарь',
      sku: 'Артикул',
      stockQuantity: 'Количество на складе',
      salesAnalytics: 'Аналитика продаж',
      totalSales: 'Всего продаж',
      totalRevenue: 'Общий доход',
      topProducts: 'Топ продукты',
      recentOrders: 'Последние заказы',
    },
    
    // Product Manager Dashboard
    productManager: {
      title: 'Панель разработки продуктов',
      addNewProduct: 'Добавить продукт',
      allProjects: 'Все проекты',
      myProjects: 'Мои проекты',
      upcomingDeadlines: 'Предстоящие сроки',
      
      // Filters
      filterByBrand: 'Фильтр по бренду',
      filterByType: 'Фильтр по типу',
      filterByStatus: 'Фильтр по статусу',
      filterByDeadline: 'Фильтр по сроку',
      filterByPerson: 'Фильтр по ответственному',
      
      // Project Details
      productName: 'Название продукта',
      internalCode: 'Внутренний код',
      linkedFormulation: 'Связанная формула',
      responsiblePerson: 'Ответственный',
      deadline: 'Дедлайн',
      eta: 'Ожидаемая дата',
      viewTimeline: 'Посмотреть таймлайн',
      progress: 'Прогресс',
      
      // Status Stages
      statusBrief: 'Бриф продукта',
      statusRnD: 'R&D',
      statusFormulation: 'Формулирование',
      statusLabSample: 'Лабораторный образец',
      statusStabilityTest: 'Тест стабильности',
      statusInternalTests: 'Внутренние тесты',
      statusFocusGroup: 'Фокус-группа',
      statusPackaging: 'Упаковка',
      statusRegulatory: 'Регуляторика',
      statusFinalApproval: 'Финальное утверждение',
      statusProduction: 'Производство',
      statusLaunchReady: 'Готов к запуску',
      statusLaunched: 'Запущен',
      
      // Actions
      viewDetails: 'Детали',
      editProject: 'Редактировать проект',
      archiveProject: 'Архивировать',
      exportData: 'Экспортировать данные',
      
      // Timeline
      timeline: 'Таймлайн проекта',
      completedSteps: 'Завершённые этапы',
      currentStep: 'Текущий этап',
      upcomingSteps: 'Предстоящие этапы',
      
      // Project Info
      projectDetails: 'Детали проекта',
      teamMembers: 'Команда',
      attachments: 'Вложения',
      activityLog: 'Журнал активности',
      noProjectsYet: 'Проектов пока нет',
      createFirstProject: 'Создайте первый проект разработки продукта',
    },
    
    // Focus Group & Feedback
    focusGroup: {
      title: 'Тестирование фокус-групп',
      createFocusGroup: 'Создать фокус-группу',
      allTests: 'Все тесты',
      pendingTests: 'Ожидающие',
      completedTests: 'Завершённые',
      compareSamples: 'Сравнить образцы',
      analytics: 'Аналитика',
      
      // Test Details
      sampleCode: 'Код образца',
      testDate: 'Дата теста',
      participants: 'Участники',
      panelType: 'Тип панели',
      testType: 'Тип теста',
      feedbackScore: 'Оценка',
      viewReport: 'Посмотреть отчёт',
      
      // Test Types
      typeBlind: 'Слепой тест',
      typeOpen: 'Открытый тест',
      typeInternal: 'Внутренний',
      typeExternal: 'Внешний',
      
      // Status
      statusPlanned: 'Запланирован',
      statusInProgress: 'В процессе',
      statusCompleted: 'Завершён',
      
      // Feedback Questions
      overallSatisfaction: 'Общая удовлетворённость',
      texture: 'Текстура',
      scent: 'Запах',
      absorption: 'Впитываемость',
      skinFeel: 'Ощущения после использования',
      preference: 'Предпочтение vs существующий продукт',
      wouldBuy: 'Купили бы?',
      
      // Results
      testResults: 'Результаты теста',
      participantFeedback: 'Отзывы участников',
      openComments: 'Комментарии',
      finalRecommendation: 'Финальная рекомендация',
      approve: 'Одобрить',
      improve: 'Улучшить и повторить',
      reject: 'Отклонить',
      
      // Create Form
      selectFormula: 'Выбрать формулу',
      targetAudience: 'Целевая аудитория',
      scheduleTest: 'Запланировать тест',
      numberOfParticipants: 'Количество участников',
      testDuration: 'Длительность теста (дни)',
      feedbackTemplate: 'Шаблон отзывов',
      
      // Charts
      comparisonChart: 'Сравнение версий',
      scoreBreakdown: 'Детализация оценок',
      vsMarketLeader: 'vs лидер рынка',
      
      noTestsYet: 'Тестов пока нет',
      createFirstTest: 'Создайте первый тест фокус-группы',
    },
    
    // Factories Directory
    factories: {
      title: 'Контрактные производства',
      subtitle: 'Найдите проверенных производственных партнёров по всему миру',
      searchPlaceholder: 'Поиск по названию, локации или специализации',
      viewProfile: 'Посмотреть профиль',
      sendInquiry: 'Отправить запрос',
      monthlyCapacity: 'Месячная производительность',
      moqRange: 'Диапазон МПЗ',
      certifications: 'Сертификаты',
      specializations: 'Специализация',
      established: 'Основано',
      employees: 'Сотрудники',
      backToDirectory: 'К каталогу',
    },
    
    // Packaging
    packaging: {
      title: 'Упаковка и контейнеры',
      subtitle: 'Найдите идеальное упаковочное решение для ваших косметических продуктов',
      searchPlaceholder: 'Поиск упаковки...',
      requestQuote: 'Запросить цену',
      addToWishlist: 'В избранное',
      saved: 'Сохранено',
      inStock: 'В наличии',
      volume: 'Объём',
      material: 'Материал',
      type: 'Тип',
      moq: 'Мин. партия',
      leadTime: 'Срок поставки',
      pricePerUnit: 'Цена за единицу',
      per1000: 'За 1000',
      availableColors: 'Доступные цвета',
      specifications: 'Характеристики',
      supplierInfo: 'О поставщике',
      viewAllProducts: 'Все продукты',
      quantityRequired: 'Требуемое количество',
      customizationReqs: 'Требования к кастомизации',
      deliveryCountry: 'Страна доставки',
      additionalNotes: 'Дополнительные заметки',
      sendRequest: 'Отправить запрос',
      noPackagingFound: 'Упаковка не найдена',
      tryAdjustingFilters: 'Попробуйте изменить фильтры или поисковый запрос',
      clearFilters: 'Очистить фильтры',
      backToPackaging: 'К упаковке',
      shipsFrom: 'Отправка из',
      allTypes: 'Все типы',
      allMaterials: 'Все материалы',
      allCategories: 'Все категории',
      showing: 'Показано',
      results: 'результатов',
    },
    
    // Tenders & Procurement
    tenders: {
      title: 'Тендеры и закупки',
      createTender: 'Создать тендер',
      myTenders: 'Мои тендеры',
      incomingTenders: 'Входящие тендеры',
      submittedOffers: 'Поданные предложения',
      allTenders: 'Все тендеры',
      
      // Tender Form
      productName: 'Название продукта',
      desiredQuantity: 'Требуемое количество',
      targetPrice: 'Целевая цена (необязательно)',
      deliveryTerms: 'Условия поставки (ИНКОТЕРМС)',
      responseDeadline: 'Срок подачи предложений',
      uploadSpecs: 'Загрузить спецификацию',
      additionalComments: 'Дополнительные комментарии',
      
      // Tender Details
      tenderDetails: 'Детали тендера',
      postedBy: 'Опубликовал',
      postedOn: 'Дата публикации',
      expiresOn: 'Истекает',
      timeRemaining: 'Осталось времени',
      numberOfOffers: 'Количество предложений',
      bestOffer: 'Лучшее предложение',
      viewOffers: 'Посмотреть предложения',
      closeTender: 'Закрыть тендер',
      editTender: 'Редактировать тендер',
      
      // Offer Form
      submitOffer: 'Подать предложение',
      offeredPrice: 'Предлагаемая цена',
      minimumOrderQty: 'Минимальная партия',
      deliveryTime: 'Срок поставки (дней)',
      uploadDocuments: 'Загрузить сертификаты',
      offerComments: 'Комментарии',
      
      // Status
      statusActive: 'Активный',
      statusClosed: 'Закрыт',
      statusArchived: 'Архивный',
      statusPending: 'Ожидание',
      statusAccepted: 'Принято',
      statusRejected: 'Отклонено',
      
      // Filters
      filterByCategory: 'Фильтр по категории',
      filterByVolume: 'Фильтр по объёму',
      filterByLocation: 'Фильтр по местоположению',
      sortByNewest: 'Сначала новые',
      sortByDeadline: 'По сроку',
      sortByValue: 'По стоимости',
      
      // Labels
      urgent: 'Срочно',
      exclusive: 'Эксклюзив',
      daysLeft: 'дн. осталось',
      hoursLeft: 'ч. осталось',
      expired: 'Истёк',
      watchTender: 'Следить',
      unwatchTender: 'Не следить',
      compareOffers: 'Сравнить предложения',
      acceptOffer: 'Принять предложение',
      rejectOffer: 'Отклонить предложение',
      noTendersYet: 'Тендеров пока нет',
      noOffersYet: 'Предложений пока нет',
      createFirstTender: 'Создайте первый тендер',
      browseIncomingTenders: 'Просмотреть входящие тендеры',
    },
  },
} as const;

export type TranslationKeys = typeof translations.en;
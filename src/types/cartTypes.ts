export interface CartItem {
  id: string;
  productId: string;
  name: string;
  nameRu: string;
  category: 'raw-materials' | 'packaging' | 'factories';
  subcategory?: string;
  price: number;
  currency: string;
  quantity: number;
  unit: string;
  minOrder?: number;
  image?: string;
  supplier: {
    id: string;
    name: string;
    rating?: number;
    location?: string;
  };
  specifications?: Record<string, string>;
}

export interface DeliveryAddress {
  country: string;
  city: string;
  address: string;
  postalCode: string;
  contactName: string;
  contactPhone: string;
  contactEmail: string;
}

export interface PowerOfAttorneyData {
  fullName: string;
  passportSeries: string;
  passportNumber: string;
  inn?: string;
  documentFileName?: string;
  status?: 'pending' | 'approved' | 'rejected';
}

export interface CartState {
  items: CartItem[];
  deliveryAddress?: DeliveryAddress;
  deliveryTerms?: string;
  paymentMethod?: string;
  powerOfAttorney?: PowerOfAttorneyData;
}

export interface Order {
  id: string;
  orderNumber: string;
  date: string;
  status: 'pending' | 'confirmed' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
  items: CartItem[];
  subtotal: number;
  deliveryFee: number;
  total: number;
  currency: string;
  deliveryAddress: DeliveryAddress;
  deliveryTerms: string;
  paymentMethod: string;
  trackingNumber?: string;
}
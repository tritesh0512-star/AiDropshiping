
export interface Product {
  id: string;
  title: string;
  description: string;
  price: number;
  estimated_price?: number;
  category: string;
  imageUrl: string;
  videoUrl?: string;
  tags: string[];
  sizes?: string[];
  rating: number;
  reviews: number;
  status?: 'published' | 'draft';
}

export interface CartItem extends Product {
  quantity: number;
  selectedSize?: string;
}

export interface Order {
  id: string;
  date: string;
  items: CartItem[];
  total: number;
  status: 'processing' | 'shipped' | 'delivered';
  customer: {
    name: string;
    email: string;
    address: string;
  };
}

export interface AISearchResult {
  products: Partial<Product>[];
  sources: { title: string; uri: string }[];
}

export interface ShopifyConfig {
  storeUrl: string;
  accessToken: string;
  isConnected: boolean;
}

export type StoreView = 'home' | 'product' | 'cart' | 'checkout' | 'account' | 'success';

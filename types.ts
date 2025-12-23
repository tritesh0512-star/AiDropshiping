
export interface Product {
  id: string;
  title: string;
  description: string;
  price: number;
  costPrice: number;
  category: string;
  imageUrl: string;
  sourceUrl: string;
  status: 'draft' | 'ready' | 'published' | 'archived';
  tags: string[];
  specs: Record<string, string>;
  isAIModified: boolean;
  // Temporary storage for AI-estimated price before user confirmation
  estimated_price?: number;
}

export interface ShopifyConfig {
  storeUrl: string;
  accessToken: string;
  isConnected: boolean;
  useProxy?: boolean;
}

export interface GroundingSource {
  title: string;
  uri: string;
}

export interface AISearchResult {
  products: Partial<Product>[];
  sources: GroundingSource[];
}

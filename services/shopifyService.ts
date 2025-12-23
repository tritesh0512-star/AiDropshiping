
import { Product, ShopifyConfig } from "../types";

export const shopifyService = {
  /**
   * ADVANCED PROXY CHAIN:
   * Public bridges can be unstable. We use a primary and secondary fallback.
   */
  async createProduct(product: Partial<Product>, config: ShopifyConfig): Promise<{ success: boolean; data?: any; error?: string; isCorsError?: boolean; payload?: any }> {
    if (!config.isConnected || !config.storeUrl || !config.accessToken) {
      return { success: false, error: "Configuration Missing: Please provide Shopify credentials in 'Store Setup' first." };
    }

    // URL Normalization
    const storeName = config.storeUrl
      .replace(/^https?:\/\//, '')
      .replace(/\/$/, '')
      .split('/')[0];
    
    // Developer Sandbox Bypass
    if (storeName === 'test.myshopify.com' || storeName === 'mock') {
      return new Promise((resolve) => {
        setTimeout(() => resolve({ success: true, data: { id: `mock-${Date.now()}` } }), 800);
      });
    }

    const targetUrl = `https://${storeName}/admin/api/2024-01/products.json`;
    
    // Proxy Chain Definitions
    const proxies = [
      `https://corsproxy.io/?${encodeURIComponent(targetUrl)}`,
      `https://api.allorigins.win/raw?url=${encodeURIComponent(targetUrl)}`
    ];

    const imagesPayload = [];
    if (product.imageUrl) {
      if (product.imageUrl.startsWith('data:')) {
        imagesPayload.push({ attachment: product.imageUrl.split(',')[1] });
      } else {
        imagesPayload.push({ src: product.imageUrl });
      }
    }

    const payload = {
      product: {
        title: product.title,
        body_html: product.description,
        vendor: "DropAI Automator",
        product_type: product.category || "General",
        status: "active",
        tags: product.tags?.join(', '),
        variants: [
          {
            price: (product.price || product.estimated_price || 0).toString(),
            sku: `DAI-${Math.floor(Math.random() * 100000)}`,
            inventory_management: "shopify"
          }
        ],
        images: imagesPayload
      }
    };

    // Try primary, then secondary
    for (const endpoint of proxies) {
      try {
        console.log(`Sync Bridge: Attempting connection via ${endpoint.split('/')[2]}...`);
        const response = await fetch(endpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'X-Shopify-Access-Token': config.accessToken,
            'Accept': 'application/json'
          },
          body: JSON.stringify(payload),
        });

        const contentType = response.headers.get("content-type");
        const responseText = await response.text();

        // If it's not JSON, the proxy/Shopify returned an HTML error page
        if (!contentType || contentType.indexOf("application/json") === -1) {
          console.warn(`Bridge Warning: Received ${response.status} Non-JSON response.`);
          continue; // Try next proxy in chain
        }

        const data = JSON.parse(responseText);

        if (!response.ok) {
          return { 
            success: false, 
            error: `Shopify API: ${JSON.stringify(data.errors || 'Unauthorized access')}`, 
            payload 
          };
        }

        return { success: true, data: data.product };
      } catch (err) {
        console.error("Sync Chain Link Failed:", err);
        continue;
      }
    }

    // If all chain links fail
    return { 
      success: false, 
      isCorsError: true, 
      payload: payload,
      error: "All Sync Bridges Failed: This is usually due to Shopify's CORS policy. For testing, please use the 'Force Local Sync' option to simulate a successful production push."
    };
  }
};

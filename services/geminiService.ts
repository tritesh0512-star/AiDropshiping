
// Use the GoogleGenAI from @google/genai
import { GoogleGenAI, Type, GenerateContentResponse } from "@google/genai";
import { Product, AISearchResult } from "../types";

// Always initialize with the named parameter and direct process.env.API_KEY reference
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const geminiService = {
  async discoverTrendingProducts(niche: string): Promise<AISearchResult> {
    const prompt = `Find 5 trending dropshipping products in the ${niche} niche. 
    Look for high-demand items that solve a problem or are currently viral. 
    Return the result in JSON format with title, description, estimated_price (number), and a hypothetical source_url.`;

    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        tools: [{ googleSearch: {} }],
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            products: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  title: { type: Type.STRING },
                  description: { type: Type.STRING },
                  estimated_price: { type: Type.NUMBER },
                  source_url: { type: Type.STRING }
                },
                required: ["title", "description", "estimated_price"]
              }
            }
          },
          required: ["products"]
        }
      }
    });

    const data = JSON.parse(response.text || '{}');
    const sources = response.candidates?.[0]?.groundingMetadata?.groundingChunks?.map((chunk: any) => ({
      title: chunk.web?.title || "Search Result",
      uri: chunk.web?.uri || ""
    })).filter((s: any) => s.uri) || [];

    return {
      products: data.products.map((p: any) => ({
        ...p,
        id: Math.random().toString(36).substr(2, 9),
        status: 'draft',
        isAIModified: true,
        tags: [niche, 'trending']
      })),
      sources
    };
  },

  async extractProductFromUrl(url: string): Promise<Partial<Product>> {
    const prompt = `Act as a product researcher. Analyze this URL: ${url}.
    Find the product title, its main features, and estimated market price.
    Return the information in a JSON format suitable for an e-commerce listing.`;

    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        tools: [{ googleSearch: {} }],
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING },
            description: { type: Type.STRING },
            estimated_price: { type: Type.NUMBER },
            category: { type: Type.STRING },
            tags: { type: Type.ARRAY, items: { type: Type.STRING } }
          },
          required: ["title", "description", "estimated_price"]
        }
      }
    });

    const data = JSON.parse(response.text || '{}');
    return {
      ...data,
      id: Math.random().toString(36).substr(2, 9),
      sourceUrl: url,
      status: 'draft',
      isAIModified: false
    };
  },

  async generateProductImage(title: string, niche: string): Promise<string> {
    const prompt = `Professional product catalog photography for "${title}". 
    Studio lighting, soft shadows, neutral background, 4k. 
    Category: ${niche}. No text, no watermarks. High-end e-commerce style.`;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [{ text: prompt }]
      },
      config: {
        imageConfig: {
          aspectRatio: "1:1"
        }
      }
    });

    for (const part of response.candidates?.[0]?.content.parts || []) {
      if (part.inlineData) {
        return `data:image/png;base64,${part.inlineData.data}`;
      }
    }
    
    return `https://picsum.photos/seed/${encodeURIComponent(title)}/800/800`;
  },

  async enrichProductDetails(product: Partial<Product>): Promise<Partial<Product>> {
    const prompt = `Rewrite this product listing to be high-converting for a premium Shopify store.
    Include an SEO-optimized title and a structured description with 'Key Benefits' and 'Specifications'.
    Product: ${product.title}
    Current Info: ${product.description}`;

    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            enhancedTitle: { type: Type.STRING },
            enhancedDescription: { type: Type.STRING },
            tags: { type: Type.ARRAY, items: { type: Type.STRING } },
            specs: {
              type: Type.OBJECT,
              properties: {
                material: { type: Type.STRING },
                dimensions: { type: Type.STRING },
                shipping_weight: { type: Type.STRING }
              }
            }
          },
          required: ["enhancedTitle", "enhancedDescription", "tags"]
        }
      }
    });

    const data = JSON.parse(response.text || '{}');
    return {
      ...product,
      title: data.enhancedTitle,
      description: data.enhancedDescription,
      tags: data.tags,
      specs: data.specs,
      isAIModified: true
    };
  }
};

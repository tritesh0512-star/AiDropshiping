
import { GoogleGenAI, Type, Modality } from "@google/genai";
import { Product, AISearchResult } from "../types";

// Initialize the Google GenAI client using the API key from process.env.API_KEY.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const geminiService = {
  /**
   * Generates conversational shopping advice based on the catalog and user query.
   */
  async getShoppingAdvice(query: string, availableProducts: any[]): Promise<string> {
    const productsContext = availableProducts.map(p => `${p.title} ($${p.price})`).join(", ");
    const prompt = `You are a helpful personal shopper for an elite e-commerce store called DropStore.
    User asks: "${query}"
    Current Inventory: ${productsContext}
    Provide a concise, persuasive recommendation. If a product matches, mention it. If not, suggest what to look for. Keep it under 60 words.`;

    try {
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: prompt,
      });
      return response.text || "I'm here to help you find the perfect item!";
    } catch (error) {
      return "I can help you pick the best products. What are you looking for today?";
    }
  },

  /**
   * Researches trending products in a specific niche and returns structured JSON data.
   */
  async discoverTrendingProducts(query: string): Promise<AISearchResult> {
    const prompt = `Identify top 3 high-performance trending products in the "${query}" sports niche for professional athletes.
    Focus on high-liquidity, premium items suitable for an elite dropshipping store.
    Return the data as a JSON object with a 'products' array.
    Each product must include: id (string), title, description (persuasive, editorial), estimated_price (number), category, and tags (array of keywords).`;

    try {
      const response = await ai.models.generateContent({
        model: "gemini-3-pro-preview",
        contents: prompt,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              products: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    id: { type: Type.STRING },
                    title: { type: Type.STRING },
                    description: { type: Type.STRING },
                    estimated_price: { type: Type.NUMBER },
                    category: { type: Type.STRING },
                    tags: { type: Type.ARRAY, items: { type: Type.STRING } },
                  },
                  required: ["id", "title", "description", "estimated_price", "category", "tags"]
                }
              }
            },
            required: ["products"]
          }
        }
      });

      const data = JSON.parse(response.text || '{"products":[]}');
      return {
        products: data.products,
        sources: [{ title: 'Neural Market Analysis', uri: 'https://trends.google.com' }]
      };
    } catch (error) {
      console.error("Discovery failed", error);
      throw error;
    }
  },

  /**
   * Extracts structured product data from a text-based source or URL description.
   */
  async extractProductFromUrl(url: string): Promise<Partial<Product>> {
    const prompt = `Parse and extract premium product information from this source: ${url}. 
    Refine the title and description to match an elite, athletic editorial tone.
    Provide high-quality metadata in JSON format including title, description, estimated_price, and category.`;

    try {
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: prompt,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              title: { type: Type.STRING },
              description: { type: Type.STRING },
              estimated_price: { type: Type.NUMBER },
              category: { type: Type.STRING },
            },
            required: ["title", "description", "estimated_price", "category"]
          }
        }
      });
      const data = JSON.parse(response.text || '{}');
      return {
        ...data,
        id: `ext-${Date.now()}`,
        tags: [data.category || 'imported', 'elite', 'verified'],
      };
    } catch (error) {
      console.error("Extraction failed", error);
      throw error;
    }
  },

  /**
   * Enhances existing product copy for higher SEO and conversion.
   */
  async enrichProductDetails(product: Partial<Product>): Promise<Partial<Product>> {
    const prompt = `Rewrite this product listing for an elite, performance-focused sports laboratory. 
    Tone: Scientific, Aggressive, Luxurious. Focus on technical materials and metabolic advantages.
    Current Title: ${product.title}
    Current Description: ${product.description}
    Return JSON with optimized: title, description.`;

    try {
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: prompt,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              title: { type: Type.STRING },
              description: { type: Type.STRING },
            },
            required: ["title", "description"]
          }
        }
      });
      const data = JSON.parse(response.text || '{}');
      return { ...product, ...data };
    } catch (error) {
      return product;
    }
  },

  /**
   * Generates a high-fidelity product image using the Gemini image generation model.
   */
  async generateProductImage(title: string, category: string): Promise<string> {
    try {
      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash-image',
        contents: {
          parts: [
            {
              text: `High-end commercial photography of ${title}, category: ${category}. Dramatic shadows, lava orange lighting accents, professional sports equipment aesthetic, ultra-high resolution, 4k.`,
            },
          ],
        },
        config: {
          imageConfig: {
            aspectRatio: "1:1"
          }
        }
      });

      // Find the image part in the response candidates.
      for (const part of response.candidates[0].content.parts) {
        if (part.inlineData) {
          const base64EncodeString: string = part.inlineData.data;
          return `data:image/png;base64,${base64EncodeString}`;
        }
      }
      return 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&q=80&w=800';
    } catch (error) {
      console.error("Image generation error", error);
      return 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&q=80&w=800';
    }
  },

  /**
   * Generates a short product showcase video using Veo.
   */
  async generateProductVideo(product: Partial<Product>): Promise<string> {
    const freshAi = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const prompt = `A cinematic, high-speed product showcase video for ${product.title}. 
    Focus on the materials, elite engineering, and performance. 
    Lava orange highlights, carbon fiber textures, sleek camera movements, 4k, professional sports commercial style. Rapid cuts and kinetic energy.`;

    try {
      let operation = await freshAi.models.generateVideos({
        model: 'veo-3.1-fast-generate-preview',
        prompt: prompt,
        config: {
          numberOfVideos: 1,
          resolution: '720p',
          aspectRatio: '16:9'
        }
      });

      while (!operation.done) {
        await new Promise(resolve => setTimeout(resolve, 10000));
        operation = await freshAi.operations.getVideosOperation({ operation: operation });
      }

      const downloadLink = operation.response?.generatedVideos?.[0]?.video?.uri;
      const videoResponse = await fetch(`${downloadLink}&key=${process.env.API_KEY}`);
      const videoBlob = await videoResponse.blob();
      return URL.createObjectURL(videoBlob);
    } catch (error) {
      console.error("Video generation failed", error);
      throw error;
    }
  }
};

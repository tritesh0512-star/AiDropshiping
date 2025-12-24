
import React, { useState, useEffect } from 'react';
import { 
  Search, 
  Sparkles, 
  ShoppingCart, 
  Loader2, 
  CheckCircle2, 
  Zap, 
  Link as LinkIcon, 
  X,
  ArrowRight,
  Terminal,
  ShieldCheck,
  Cpu,
  Settings,
  Code,
  AlertTriangle,
  History,
  Video,
  Play,
  Activity,
  Command,
  Info,
  ExternalLink
} from 'lucide-react';
import { geminiService } from '../services/geminiService';
import { shopifyService } from '../services/shopifyService';
import { Product, AISearchResult, ShopifyConfig } from '../types';

interface AIDiscoveryProps {
  shopifyConfig: ShopifyConfig;
  onPublishSuccess: (product: Product) => void;
}

const RENDER_MESSAGES = [
  'INITIALIZING VEO CORE...',
  'SYNTHESIZING KINETIC ASSETS...',
  'APPLYING CINEMATIC LIGHTING...',
  'PERFORMING NEURAL UPSCALE...',
  'FINALIZING RENDER NODES...',
  'OPTIMIZING FRAME VELOCITY...',
  'ALMOST READY FOR DEPLOYMENT...'
];

const AIDiscovery: React.FC<AIDiscoveryProps> = ({ shopifyConfig, onPublishSuccess }) => {
  const [activeTab, setActiveTab] = useState<'trends' | 'import'>('trends');
  const [inputValue, setInputValue] = useState('');
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<AISearchResult | null>(null);
  const [processingId, setProcessingId] = useState<string | null>(null);
  const [reviewProduct, setReviewProduct] = useState<Partial<Product> | null>(null);
  const [isPublishing, setIsPublishing] = useState(false);
  const [publishError, setPublishError] = useState<{message: string, isCors?: boolean, payload?: any} | null>(null);
  const [showPayload, setShowPayload] = useState(false);
  const [syncStep, setSyncStep] = useState('');
  const [isGeneratingVideo, setIsGeneratingVideo] = useState(false);
  const [videoUrl, setVideoUrl] = useState<string | null>(null);
  const [renderMessageIndex, setRenderMessageIndex] = useState(0);

  // Cycle through rendering messages to provide a reassuring user experience
  useEffect(() => {
    let interval: number;
    if (isGeneratingVideo) {
      interval = window.setInterval(() => {
        setRenderMessageIndex((prev) => (prev + 1) % RENDER_MESSAGES.length);
      }, 8000);
    } else {
      setRenderMessageIndex(0);
    }
    return () => clearInterval(interval);
  }, [isGeneratingVideo]);

  const handleDiscovery = async () => {
    if (!inputValue) return;
    setLoading(true);
    setResults(null);
    try {
      if (activeTab === 'trends') {
        const data = await geminiService.discoverTrendingProducts(inputValue);
        setResults(data);
      } else {
        const product = await geminiService.extractProductFromUrl(inputValue);
        setResults({
          products: [product],
          sources: [{ title: 'Import Source', uri: inputValue }]
        });
      }
    } catch (error) {
      alert("Research failed. Try a more general keyword.");
    } finally {
      setLoading(false);
    }
  };

  const handleStartReview = async (product: Partial<Product>) => {
    setProcessingId(product.id!);
    setSyncStep('Initializing Neural Scan...');
    try {
      const enriched = await geminiService.enrichProductDetails(product);
      setSyncStep('Generating Assets...');
      const imageUrl = await geminiService.generateProductImage(enriched.title!, enriched.category || 'General');
      setReviewProduct({ ...enriched, imageUrl });
      setVideoUrl(null);
    } catch (error) {
      alert("Generation failed.");
    } finally {
      setProcessingId(null);
      setSyncStep('');
    }
  };

  const handleGenerateVideo = async () => {
    if (!reviewProduct) return;
    try {
      const hasKey = await window.aistudio.hasSelectedApiKey();
      if (!hasKey) {
        await window.aistudio.openSelectKey();
        // Race condition: Assume success and proceed to generate
      }
      
      setIsGeneratingVideo(true);
      const url = await geminiService.generateProductVideo(reviewProduct);
      setVideoUrl(url);
    } catch (err: any) {
      console.error("Veo Error:", err);
      if (err.message?.includes("Requested entity was not found")) {
        alert("API Key verification failed. Please select a valid paid project API key.");
        await window.aistudio.openSelectKey();
      } else {
        alert("Veo video generation requires a paid API key and may take 2-3 minutes. Check console for details.");
      }
    } finally {
      setIsGeneratingVideo(false);
    }
  };

  const forceLocalSync = () => {
    if (!reviewProduct) return;
    setIsPublishing(true);
    setSyncStep('Simulating Deployment...');
    setTimeout(() => {
      const finalProduct: Product = {
        ...(reviewProduct as Product),
        id: reviewProduct.id || `local-${Date.now()}`,
        status: 'published',
        price: reviewProduct.price || reviewProduct.estimated_price || 0,
        imageUrl: reviewProduct.imageUrl || '',
        videoUrl: videoUrl || undefined,
        rating: 4.5,
        reviews: 0,
        tags: reviewProduct.tags || []
      } as Product;
      onPublishSuccess(finalProduct);
      if (results) {
        setResults({ ...results, products: results.products.map(p => p.id === finalProduct.id ? finalProduct : p) });
      }
      setReviewProduct(null);
      setIsPublishing(false);
      setSyncStep('');
      setPublishError(null);
      setShowPayload(false);
      setVideoUrl(null);
    }, 1200);
  };

  const handleFinalPublish = async () => {
    if (!reviewProduct) return;
    setIsPublishing(true);
    setPublishError(null);
    setSyncStep('Handshaking Shopify...');
    try {
      const result = await shopifyService.createProduct(reviewProduct, shopifyConfig);
      if (result.success) {
        const finalProduct: Product = { ...(reviewProduct as Product), status: 'published', price: reviewProduct.price || reviewProduct.estimated_price || 0, videoUrl: videoUrl || undefined, rating: 4.5, reviews: 0 } as Product;
        onPublishSuccess(finalProduct);
        if (results) setResults({ ...results, products: results.products.map(p => p.id === finalProduct.id ? finalProduct : p) });
        setSyncStep('Success');
        setTimeout(() => setReviewProduct(null), 1000);
      } else {
        setPublishError({ message: result.error || 'Failed.', isCors: result.isCorsError, payload: result.payload });
      }
    } catch (err: any) {
      setPublishError({ message: "Critical runtime error." });
    } finally {
      setIsPublishing(false);
    }
  };

  return (
    <div className="p-12 max-w-[1400px] mx-auto w-full min-h-screen bg-black">
      <div className="mb-20 text-center max-w-4xl mx-auto space-y-6">
        <div className="flex items-center justify-center gap-4 mb-4">
           <Command className="text-[#ff4d00]" size={20} />
           <p className="text-[10px] font-black text-zinc-500 uppercase tracking-[0.5em]">Inventory Deployment System</p>
        </div>
        <h2 className="text-8xl font-black text-white tracking-tighter bg-clip-text text-transparent bg-gradient-to-b from-white to-zinc-700 font-sport italic uppercase leading-none">
          Neural Sourcing Node
        </h2>
        <p className="text-zinc-500 text-xl font-medium italic">Scanning global markets for high-liquidity performance assets.</p>
        
        <div className="flex p-2 bg-zinc-900/50 rounded-full border border-zinc-800 w-fit mx-auto shadow-inner mt-12">
          <button onClick={() => setActiveTab('trends')} className={`px-10 py-4 rounded-full text-[10px] font-black uppercase tracking-widest transition-all flex items-center gap-3 ${activeTab === 'trends' ? 'bg-[#ff4d00] text-black shadow-lava-sm' : 'text-zinc-600 hover:text-white'}`}>
            <Sparkles size={14} /> Market Analysis
          </button>
          <button onClick={() => setActiveTab('import')} className={`px-10 py-4 rounded-full text-[10px] font-black uppercase tracking-widest transition-all flex items-center gap-3 ${activeTab === 'import' ? 'bg-[#ff4d00] text-black shadow-lava-sm' : 'text-zinc-600 hover:text-white'}`}>
            <LinkIcon size={14} /> URL Bridge
          </button>
        </div>

        <div className="relative group mt-10">
          <div className="absolute -inset-1 bg-[#ff4d00] rounded-[40px] blur opacity-5 group-hover:opacity-10 transition duration-1000"></div>
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder={activeTab === 'trends' ? "QUERY MARKET (e.g. Ultra-light Tennis Gear)" : "ENTER ASSET SOURCE URL"}
            className="relative w-full bg-zinc-950 border border-zinc-800 rounded-[40px] px-12 py-8 pr-56 focus:outline-none focus:ring-1 focus:ring-[#ff4d00] text-white text-xl transition-all font-bold placeholder:text-zinc-800 placeholder:italic"
          />
          <button onClick={handleDiscovery} disabled={loading} className="absolute right-4 top-4 bottom-4 bg-white hover:bg-[#ff4d00] text-black px-12 rounded-[32px] font-black text-[11px] uppercase tracking-widest flex items-center gap-3 shadow-deep active:scale-95 transition-all">
            {loading ? <Loader2 className="animate-spin" size={18} /> : <Search size={18} />}
            {activeTab === 'trends' ? 'EXECUTE DISCOVERY' : 'BRIDGE ASSET'}
          </button>
        </div>
      </div>

      {results && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 animate-in fade-in slide-in-from-bottom-8 duration-700">
          {results.products.map((product) => (
            <div key={product.id} className="bg-zinc-950 rounded-[56px] overflow-hidden border border-zinc-900 flex flex-col group shadow-2xl hover:border-[#ff4d00]/30 transition-all border-glow">
              <div className="relative aspect-[4/3] bg-zinc-900 overflow-hidden">
                {product.imageUrl ? <img src={product.imageUrl} className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-1000" alt="" /> : <div className="w-full h-full flex items-center justify-center opacity-5"><ShoppingCart size={80} /></div>}
                {product.status === 'published' && (
                  <div className="absolute top-8 right-8 bg-[#ff4d00] text-black text-[9px] font-black px-5 py-2.5 rounded-full flex items-center gap-2 shadow-lava-sm">
                    <CheckCircle2 size={14} /> ASSET LIVE
                  </div>
                )}
              </div>
              <div className="p-12 flex-1 flex flex-col">
                <div className="flex justify-between items-start mb-6">
                   <h3 className="text-2xl font-black text-white truncate max-w-[70%] font-sport uppercase italic tracking-tight">{product.title}</h3>
                   <span className="text-[#ff4d00] font-black text-2xl font-sport italic">${product.price || product.estimated_price}</span>
                </div>
                <p className="text-zinc-600 text-sm mb-12 line-clamp-2 leading-relaxed font-medium">{product.description}</p>
                <div className="mt-auto">
                  {product.status === 'published' ? (
                    <div className="w-full bg-[#ff4d00]/10 text-[#ff4d00] py-6 rounded-3xl font-black text-[10px] uppercase tracking-widest text-center border border-[#ff4d00]/20 flex items-center justify-center gap-3">
                      <ShieldCheck size={18} /> Asset Secured
                    </div>
                  ) : (
                    <button onClick={() => handleStartReview(product)} disabled={!!processingId} className="w-full bg-zinc-900 hover:bg-[#ff4d00] text-white hover:text-black py-6 rounded-3xl font-black text-[10px] uppercase tracking-[0.3em] flex items-center justify-center gap-3 active:scale-95 transition-all shadow-xl disabled:bg-zinc-950 disabled:text-zinc-800">
                      {processingId === product.id ? <><Loader2 className="animate-spin" size={18} /> {syncStep}</> : <><Zap size={18} fill="currentColor" /> Initialize Asset</>}
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {reviewProduct && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center p-6 bg-black/95 backdrop-blur-2xl animate-in fade-in duration-500">
          <div className="bg-[#050505] w-full max-w-7xl rounded-[64px] border border-zinc-900 shadow-lava overflow-hidden max-h-[95vh] flex flex-col border-glow">
            <div className="p-12 border-b border-zinc-900 flex justify-between items-center bg-zinc-950">
              <div className="flex items-center gap-8">
                <div className="w-16 h-16 bg-[#ff4d00] rounded-2xl flex items-center justify-center text-black shadow-lava-sm"><Cpu size={32} /></div>
                <div>
                  <h3 className="text-4xl font-black text-white tracking-tight uppercase font-sport italic">Deployment Terminal</h3>
                  <p className="text-[10px] text-zinc-600 font-black uppercase tracking-[0.5em]">Asset Node Identification: Valid</p>
                </div>
              </div>
              <button onClick={() => { setReviewProduct(null); setPublishError(null); setShowPayload(false); setVideoUrl(null); }} className="p-4 hover:bg-zinc-900 rounded-full text-zinc-600 transition-colors"><X size={32} /></button>
            </div>

            <div className="flex-1 overflow-y-auto p-16 scrollbar-hide space-y-16">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-20">
                <div className="lg:col-span-5 space-y-12">
                  <div className="relative aspect-square rounded-[56px] overflow-hidden border border-zinc-900 bg-zinc-950 shadow-2xl group border-glow">
                    <img src={reviewProduct.imageUrl} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-1000" alt="" />
                    <div className="absolute top-10 left-10 bg-black/80 backdrop-blur-md px-6 py-3 rounded-2xl text-[10px] font-black text-[#ff4d00] border border-white/5 uppercase tracking-[0.3em]">Captured Specimen</div>
                  </div>
                  
                  <div className="p-12 bg-zinc-900/30 border border-zinc-900 rounded-[56px] space-y-10 relative">
                       <div className="flex items-center justify-between">
                          <div className="flex items-center gap-4">
                             <Video className="text-[#ff4d00]" size={24} />
                             <h4 className="text-[11px] font-black text-white uppercase tracking-widest">Veo Cinematic Node</h4>
                          </div>
                          <a 
                            href="https://ai.google.dev/gemini-api/docs/billing" 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="text-[8px] font-black text-zinc-500 hover:text-white flex items-center gap-1 uppercase tracking-widest transition-colors"
                          >
                            Billing Requirements <ExternalLink size={10} />
                          </a>
                       </div>
                       
                       {videoUrl ? (
                         <div className="relative aspect-video rounded-3xl overflow-hidden border border-zinc-800 bg-black shadow-2xl group/vid">
                            <video src={videoUrl} className="w-full h-full object-cover" controls autoPlay loop />
                            <button 
                              onClick={() => setVideoUrl(null)}
                              className="absolute top-4 right-4 bg-black/60 hover:bg-black p-2 rounded-full text-white opacity-0 group-hover/vid:opacity-100 transition-opacity"
                            >
                              <History size={14} />
                            </button>
                         </div>
                       ) : (
                         <div className="space-y-4">
                           <button 
                             onClick={handleGenerateVideo} 
                             disabled={isGeneratingVideo} 
                             className="w-full py-10 bg-zinc-950 hover:bg-[#ff4d00] text-zinc-500 hover:text-black rounded-3xl border border-zinc-900 flex flex-col items-center justify-center gap-4 transition-all group active:scale-95 disabled:opacity-50 border-glow relative overflow-hidden"
                           >
                              {isGeneratingVideo ? (
                                <>
                                  <div className="absolute inset-0 bg-zinc-900 overflow-hidden">
                                     <div className="w-full h-full opacity-20 bg-[linear-gradient(90deg,transparent_0%,rgba(255,77,0,0.5)_50%,transparent_100%)] animate-[shimmer_2s_infinite]"></div>
                                  </div>
                                  <Loader2 className="animate-spin relative z-10" size={32} />
                                  <div className="text-center relative z-10">
                                     <span className="text-[10px] font-black uppercase tracking-[0.2em]">{RENDER_MESSAGES[renderMessageIndex]}</span>
                                     <p className="text-[8px] text-zinc-600 font-bold uppercase mt-1">Average synthesis time: 120s</p>
                                  </div>
                                </>
                              ) : (
                                <>
                                  <div className="w-14 h-14 rounded-full border border-zinc-800 flex items-center justify-center group-hover:border-black transition-colors">
                                     <Play size={24} fill="currentColor" />
                                  </div>
                                  <div className="text-center">
                                     <span className="text-[10px] font-black uppercase tracking-[0.3em]">EXECUTE VEO RENDER</span>
                                     <p className="text-[8px] text-zinc-700 font-bold uppercase mt-1">Industrial Promotional Synthesis</p>
                                  </div>
                                </>
                              )}
                           </button>
                           
                           {!isGeneratingVideo && (
                             <div className="flex items-start gap-3 p-4 bg-zinc-900/50 rounded-2xl border border-zinc-800/50">
                                <Info size={14} className="text-[#ff4d00] shrink-0 mt-0.5" />
                                <p className="text-[9px] text-zinc-600 leading-relaxed font-medium">
                                   Requires a <span className="text-zinc-400">Paid API Project</span>. Synthesis generates a unique 720p cinematic asset based on neural product analysis.
                                </p>
                             </div>
                           )}
                         </div>
                       )}
                  </div>
                </div>

                <div className="lg:col-span-7 space-y-12 flex flex-col">
                  <div className="space-y-4">
                    <label className="text-[10px] font-black text-[#ff4d00] uppercase tracking-widest ml-4">Optimized Asset Designation</label>
                    <input type="text" value={reviewProduct.title} className="w-full bg-zinc-950 border border-zinc-900 rounded-3xl text-4xl font-black text-white px-10 py-8 focus:outline-none focus:border-[#ff4d00] transition-all font-sport italic uppercase tracking-tight" onChange={(e) => setReviewProduct({...reviewProduct, title: e.target.value})} />
                  </div>
                  <div className="space-y-4 flex-1">
                    <label className="text-[10px] font-black text-[#ff4d00] uppercase tracking-widest ml-4">Intelligence Analysis Report</label>
                    <textarea className="w-full bg-zinc-950 border border-zinc-900 rounded-[56px] p-12 text-zinc-400 text-lg leading-relaxed h-[400px] focus:outline-none focus:border-[#ff4d00] transition-all scrollbar-hide font-medium" value={reviewProduct.description} onChange={(e) => setReviewProduct({...reviewProduct, description: e.target.value})} />
                  </div>
                </div>
              </div>
            </div>

            <div className="p-12 border-t border-zinc-900 bg-zinc-950 flex items-center justify-between">
              <div className="flex items-center gap-6">
                 <Activity className="text-zinc-700" size={24} />
                 <span className="text-[10px] font-black tracking-[0.5em] text-zinc-600 uppercase">System Ready for Deployment</span>
              </div>
              <div className="flex gap-8">
                <button onClick={() => setReviewProduct(null)} className="px-10 py-6 text-zinc-600 font-black text-[10px] uppercase tracking-widest hover:text-white transition-colors">Terminate Node</button>
                <button onClick={handleFinalPublish} disabled={isPublishing} className="bg-white hover:bg-[#ff4d00] text-black px-24 py-6 rounded-[32px] font-black text-[11px] uppercase tracking-[0.4em] shadow-lava flex items-center gap-4 disabled:bg-zinc-900 disabled:text-zinc-800 transition-all active:scale-95">
                  {isPublishing ? <Loader2 className="animate-spin" size={20} /> : 'DEPLOY ASSET'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
      
      <style>{`
        @keyframes shimmer {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
      `}</style>
    </div>
  );
};

export default AIDiscovery;

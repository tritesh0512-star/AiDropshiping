
import React, { useState } from 'react';
import { 
  Search, 
  Sparkles, 
  ShoppingCart, 
  Info, 
  ExternalLink, 
  RefreshCcw, 
  Loader2, 
  CheckCircle2, 
  Zap, 
  Link as LinkIcon, 
  Edit3,
  X,
  PlusCircle,
  ArrowRight,
  AlertCircle,
  Terminal,
  ShieldCheck,
  ChevronRight,
  Cpu,
  Settings,
  Code,
  AlertTriangle,
  History
} from 'lucide-react';
import { geminiService } from '../services/geminiService';
import { shopifyService } from '../services/shopifyService';
import { Product, AISearchResult, ShopifyConfig } from '../types';

interface AIDiscoveryProps {
  shopifyConfig: ShopifyConfig;
  onPublishSuccess: (product: Product) => void;
}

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
    setSyncStep('AI Pattern Recognition...');
    try {
      const enriched = await geminiService.enrichProductDetails(product);
      setSyncStep('Generating Neural Imagery...');
      const imageUrl = await geminiService.generateProductImage(enriched.title!, enriched.category || 'General');
      setReviewProduct({ ...enriched, imageUrl });
    } catch (error) {
      alert("Generation failed.");
    } finally {
      setProcessingId(null);
      setSyncStep('');
    }
  };

  const forceLocalSync = () => {
    if (!reviewProduct) return;
    setIsPublishing(true);
    setSyncStep('Initializing Local Fulfillment...');
    
    setTimeout(() => {
      const finalProduct: Product = {
        ...(reviewProduct as Product),
        id: reviewProduct.id || `local-${Date.now()}`,
        status: 'published',
        price: reviewProduct.price || reviewProduct.estimated_price || 0
      } as Product;
      
      onPublishSuccess(finalProduct);
      
      if (results) {
        setResults({
          ...results,
          products: results.products.map(p => p.id === finalProduct.id ? finalProduct : p)
        });
      }
      
      setReviewProduct(null);
      setIsPublishing(false);
      setSyncStep('');
      setPublishError(null);
      setShowPayload(false);
    }, 1200);
  };

  const handleFinalPublish = async () => {
    if (!reviewProduct) return;
    
    setIsPublishing(true);
    setPublishError(null);
    setSyncStep('Requesting Bridge Authority...');

    try {
      const result = await shopifyService.createProduct(reviewProduct, shopifyConfig);

      if (result.success) {
        const finalProduct: Product = {
          ...(reviewProduct as Product),
          status: 'published',
          price: reviewProduct.price || reviewProduct.estimated_price || 0
        } as Product;
        
        onPublishSuccess(finalProduct);
        if (results) {
          setResults({
            ...results,
            products: results.products.map(p => p.id === finalProduct.id ? finalProduct : p)
          });
        }
        setSyncStep('Sync Confirmed');
        setTimeout(() => setReviewProduct(null), 1000);
      } else {
        setPublishError({ 
          message: result.error || 'Network authority handshake failed.', 
          isCors: result.isCorsError,
          payload: result.payload 
        });
      }
    } catch (err: any) {
      setPublishError({ message: "Critical runtime exception during handshaking." });
    } finally {
      setIsPublishing(false);
    }
  };

  return (
    <div className="p-8 max-w-7xl mx-auto w-full">
      <div className="mb-12 text-center max-w-3xl mx-auto">
        <h2 className="text-5xl font-extrabold text-white mb-4 tracking-tighter bg-clip-text text-transparent bg-gradient-to-b from-white to-gray-500">
          AI Inventory Engine
        </h2>
        <p className="text-gray-400 text-lg mb-8 font-medium italic">Production-Ready Automations</p>
        
        <div className="flex p-1.5 bg-[#161b22] rounded-[24px] border border-gray-800 w-fit mx-auto mb-10 shadow-inner">
          <button onClick={() => setActiveTab('trends')} className={`px-8 py-3.5 rounded-[18px] text-sm font-bold transition-all flex items-center gap-2 ${activeTab === 'trends' ? 'bg-indigo-600 text-white shadow-xl shadow-indigo-600/20 scale-105' : 'text-gray-500 hover:text-gray-300'}`}>
            <Sparkles size={16} /> Trends
          </button>
          <button onClick={() => setActiveTab('import')} className={`px-8 py-3.5 rounded-[18px] text-sm font-bold transition-all flex items-center gap-2 ${activeTab === 'import' ? 'bg-indigo-600 text-white shadow-xl shadow-indigo-600/20 scale-105' : 'text-gray-500 hover:text-gray-300'}`}>
            <LinkIcon size={16} /> Import URL
          </button>
        </div>

        <div className="relative group">
          <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-[34px] blur opacity-25 group-hover:opacity-40 transition duration-1000"></div>
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder={activeTab === 'trends' ? "What niche are we dominating? (e.g. Minimalist Tech)" : "Paste Ali/Amazon link for AI extraction"}
            className="relative w-full bg-[#161b22] border border-gray-800 rounded-[32px] px-10 py-6 pr-44 focus:outline-none focus:ring-2 focus:ring-indigo-500 text-white text-lg transition-all"
          />
          <button onClick={handleDiscovery} disabled={loading} className="absolute right-4 top-4 bottom-4 bg-white hover:bg-gray-100 text-black px-10 rounded-[24px] font-bold flex items-center gap-2 shadow-lg active:scale-95 transition-all">
            {loading ? <Loader2 className="animate-spin" /> : <Search size={20} />}
            {activeTab === 'trends' ? 'Discover' : 'Extract'}
          </button>
        </div>
      </div>

      {results && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
          {results.products.map((product) => (
            <div key={product.id} className="bg-[#161b22] rounded-[40px] overflow-hidden border border-gray-800 flex flex-col group shadow-2xl hover:border-indigo-500/30 transition-all">
              <div className="relative aspect-[4/3] bg-gray-900 overflow-hidden">
                {product.imageUrl ? <img src={product.imageUrl} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" alt="" /> : <div className="w-full h-full flex items-center justify-center opacity-10"><ShoppingCart size={60} /></div>}
                {product.status === 'published' && (
                  <div className="absolute top-6 right-6 bg-emerald-500 text-white text-[10px] font-black px-4 py-2 rounded-full flex items-center gap-2 shadow-2xl backdrop-blur-sm">
                    <CheckCircle2 size={12} /> ON STORE
                  </div>
                )}
              </div>
              <div className="p-8 flex-1 flex flex-col">
                <div className="flex justify-between items-start mb-2">
                   <h3 className="text-xl font-bold text-white truncate max-w-[70%]">{product.title}</h3>
                   <span className="text-indigo-400 font-black text-lg">${product.price || product.estimated_price}</span>
                </div>
                <p className="text-gray-500 text-sm mb-8 line-clamp-2 leading-relaxed">{product.description}</p>
                <div className="mt-auto">
                  {product.status === 'published' ? (
                    <div className="w-full bg-emerald-500/10 text-emerald-400 py-5 rounded-2xl font-bold text-sm text-center border border-emerald-500/20 flex items-center justify-center gap-2">
                      <ShieldCheck size={16} /> Live Sync Active
                    </div>
                  ) : (
                    <button onClick={() => handleStartReview(product)} disabled={!!processingId} className="w-full bg-indigo-600 hover:bg-indigo-500 text-white py-5 rounded-[24px] font-bold text-sm flex items-center justify-center gap-3 active:scale-95 transition-all shadow-xl shadow-indigo-600/20 disabled:bg-gray-800 disabled:text-gray-600">
                      {processingId === product.id ? <><Loader2 className="animate-spin" size={18} /> {syncStep}</> : <><Zap size={18} fill="currentColor" /> Final Review</>}
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {reviewProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-black/90 backdrop-blur-xl animate-in fade-in duration-300">
          <div className="bg-[#0b0c10] w-full max-w-6xl rounded-[48px] border border-gray-800 shadow-[0_0_100px_rgba(79,70,229,0.15)] overflow-hidden max-h-[95vh] flex flex-col">
            <div className="p-8 border-b border-gray-800 flex justify-between items-center bg-[#161b22]/50">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-indigo-600 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-indigo-600/20"><Cpu size={24} /></div>
                <div>
                  <h3 className="text-2xl font-bold text-white tracking-tight">AI Listing Optimization</h3>
                  <p className="text-xs text-gray-500 font-medium">Verified by DropAI Neural Network</p>
                </div>
              </div>
              <button onClick={() => { setReviewProduct(null); setPublishError(null); setShowPayload(false); }} className="p-3 hover:bg-gray-800 rounded-full text-gray-500 transition-colors"><X size={28} /></button>
            </div>

            <div className="flex-1 overflow-y-auto p-10">
              {publishError && (
                <div className="mb-10 p-8 bg-amber-500/5 border border-amber-500/20 rounded-[32px] animate-in zoom-in-95 duration-200">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3 text-amber-500 font-black">
                      <AlertTriangle size={20} /> 
                      Network Connectivity Alert
                    </div>
                    {publishError.payload && (
                      <button 
                        onClick={() => setShowPayload(!showPayload)}
                        className="flex items-center gap-2 text-[10px] font-bold text-indigo-400 hover:text-indigo-300 uppercase tracking-widest"
                      >
                        <Code size={14} /> {showPayload ? 'Hide Logs' : 'Inspect API Request'}
                      </button>
                    )}
                  </div>
                  
                  <p className="text-sm text-gray-400 leading-relaxed mb-8">
                    {publishError.message} <br/>
                    <span className="text-[10px] mt-2 block opacity-70 italic text-amber-400">Note: Browser-side CORS restrictions may block direct Shopify Admin API access in some environments.</span>
                  </p>

                  {showPayload && publishError.payload && (
                    <div className="mb-8 p-6 bg-[#000] rounded-2xl border border-gray-800 font-mono text-[10px] text-indigo-400 overflow-x-auto shadow-inner">
                      <div className="flex items-center gap-2 mb-4 border-b border-gray-800 pb-2">
                        <Terminal size={14} /> REQUEST_OBJECT_VERIFIED
                      </div>
                      <pre>{JSON.stringify(publishError.payload, null, 2)}</pre>
                    </div>
                  )}
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="p-6 bg-white/5 rounded-2xl border border-white/10 group hover:border-white/20 transition-all cursor-pointer" onClick={forceLocalSync}>
                      <div className="flex justify-between items-start mb-4">
                        <p className="text-xs font-bold text-gray-400 uppercase">Simulator Mode</p>
                        <ShieldCheck className="text-emerald-400" size={18} />
                      </div>
                      <h4 className="text-white font-bold mb-2">Simulate Fulfillment</h4>
                      <p className="text-[10px] text-gray-500 mb-6">Bypass Shopify CORS and mark as published locally to test platform features.</p>
                      <div className="w-full bg-white text-black py-4 rounded-xl font-black text-center text-xs group-hover:scale-[1.02] transition-transform">
                        FORCE SYNC TO DASHBOARD
                      </div>
                    </div>
                    
                    <div className="p-6 bg-indigo-600/5 rounded-2xl border border-indigo-600/20">
                      <p className="text-xs font-bold text-indigo-400 mb-4 uppercase">Credentials Check</p>
                      <p className="text-[10px] text-gray-500 mb-6">Verify if your store URL and Admin API token (shpat_...) are correct.</p>
                      <button onClick={() => { setReviewProduct(null); setPublishError(null); }} className="w-full bg-indigo-600/20 hover:bg-indigo-600/30 text-indigo-300 py-4 rounded-xl font-bold text-xs flex items-center justify-center gap-2 transition-all">
                        <Settings size={14} /> Edit Configuration
                      </button>
                    </div>
                  </div>
                </div>
              )}

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
                <div className="lg:col-span-5 space-y-8">
                  <div className="aspect-square rounded-[40px] overflow-hidden border border-gray-800 bg-gray-900 shadow-2xl group relative">
                    <img src={reviewProduct.imageUrl} className="w-full h-full object-cover" alt="" />
                    <div className="absolute top-6 left-6 bg-black/60 backdrop-blur-md px-4 py-2 rounded-xl text-[10px] font-bold text-white border border-white/10 uppercase tracking-widest">AI Masterpiece</div>
                  </div>
                  <div className="p-8 bg-indigo-600/5 border border-indigo-600/10 rounded-[32px] flex items-center justify-between">
                    <div>
                      <p className="text-[10px] font-black text-indigo-400 uppercase tracking-widest mb-1">Target Price</p>
                      <span className="text-3xl font-black text-white">${reviewProduct.price || reviewProduct.estimated_price}</span>
                    </div>
                  </div>
                </div>
                <div className="lg:col-span-7 space-y-10">
                  <div className="space-y-4">
                    <label className="text-[10px] font-black text-indigo-400 uppercase tracking-widest ml-1">SEO Title</label>
                    <input 
                      type="text" 
                      value={reviewProduct.title} 
                      className="w-full bg-[#161b22] border border-gray-800 rounded-2xl text-xl font-bold text-white px-6 py-4 focus:outline-none focus:border-indigo-500 transition-all" 
                      onChange={(e) => setReviewProduct({...reviewProduct, title: e.target.value})} 
                    />
                  </div>
                  <div className="space-y-4">
                    <label className="text-[10px] font-black text-indigo-400 uppercase tracking-widest ml-1">Copywriting</label>
                    <textarea 
                      className="w-full bg-[#161b22] border border-gray-800 rounded-[32px] p-8 text-gray-300 text-sm leading-relaxed min-h-[350px] focus:outline-none focus:border-indigo-500 transition-all scrollbar-hide" 
                      value={reviewProduct.description} 
                      onChange={(e) => setReviewProduct({...reviewProduct, description: e.target.value})} 
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="p-10 border-t border-gray-800 bg-[#161b22]/50 flex items-center justify-between">
              <div className="flex items-center gap-3 text-gray-500">
                 <History size={16} />
                 <span className="text-xs font-bold tracking-tight uppercase">{syncStep || 'Ready for Sync'}</span>
              </div>
              <div className="flex gap-6">
                <button onClick={() => setReviewProduct(null)} className="px-10 py-5 text-gray-400 font-bold hover:text-white transition-colors">Abort Draft</button>
                <button 
                  onClick={handleFinalPublish} 
                  disabled={isPublishing} 
                  className="bg-white hover:bg-gray-200 text-black px-16 py-5 rounded-[24px] font-black shadow-2xl flex items-center gap-3 disabled:bg-gray-800 disabled:text-gray-600 active:scale-95 transition-all"
                >
                  {isPublishing ? <><Loader2 className="animate-spin" size={20} /> SYNCING...</> : <>COMMIT TO SHOPIFY <ArrowRight size={20} /></>}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AIDiscovery;

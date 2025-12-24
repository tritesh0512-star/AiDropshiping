
import React, { useState } from 'react';
import { 
  ArrowLeft, 
  ShoppingCart, 
  ShieldCheck, 
  Zap, 
  Star, 
  ChevronRight, 
  Share2, 
  Info,
  Maximize2
} from 'lucide-react';
import { Product } from '../types';

interface ProductDetailProps {
  product: Product;
  onBack: () => void;
  onAddToCart: (p: Product, size?: string) => void;
}

const ProductDetail: React.FC<ProductDetailProps> = ({ product, onBack, onAddToCart }) => {
  const [selectedSize, setSelectedSize] = useState<string | null>(product.sizes?.[0] || null);
  const [activeMedia, setActiveMedia] = useState<'image' | 'video'>(product.videoUrl ? 'video' : 'image');

  // Intelligent size labels based on category
  const isFootwear = product.category.toLowerCase().includes('footwear');
  const sizeLabel = isFootwear ? 'US SIZE' : (product.category.toLowerCase().includes('weights') ? 'LBS' : 'VARIANT');

  return (
    <div className="max-w-[1400px] mx-auto px-6 py-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
      {/* Top Bar */}
      <div className="flex justify-between items-center mb-12">
        <button 
          onClick={onBack}
          className="flex items-center gap-3 text-zinc-500 hover:text-white transition-colors group"
        >
          <div className="w-10 h-10 rounded-full border border-zinc-800 flex items-center justify-center group-hover:bg-[#ff4d00] group-hover:text-black transition-all">
            <ArrowLeft size={18} />
          </div>
          <span className="text-[10px] font-black uppercase tracking-[0.3em]">Return to Locker</span>
        </button>
        <div className="flex gap-4">
          <button className="w-10 h-10 rounded-full border border-zinc-800 flex items-center justify-center text-zinc-500 hover:text-white transition-all">
            <Share2 size={18} />
          </button>
          <button className="w-10 h-10 rounded-full border border-zinc-800 flex items-center justify-center text-zinc-500 hover:text-white transition-all">
            <Maximize2 size={18} />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
        {/* Media Column */}
        <div className="lg:col-span-7 space-y-6">
          <div className="relative aspect-square lg:aspect-[4/5] rounded-[48px] overflow-hidden bg-zinc-950 border border-zinc-900 shadow-lava group">
            {activeMedia === 'video' && product.videoUrl ? (
              <video 
                src={product.videoUrl} 
                className="w-full h-full object-cover" 
                autoPlay 
                loop 
                muted 
                controls
              />
            ) : (
              <img 
                src={product.imageUrl} 
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" 
                alt={product.title} 
              />
            )}

            <div className="absolute top-8 left-8 flex gap-3">
              <div className="px-4 py-2 bg-black/80 backdrop-blur-md rounded-2xl text-[9px] font-black text-[#ff4d00] border border-white/5 uppercase tracking-widest flex items-center gap-2">
                <Zap size={14} fill="#ff4d00" /> Neural Asset
              </div>
            </div>

            {product.videoUrl && (
              <div className="absolute bottom-8 left-8 right-8 flex justify-center gap-4">
                <button 
                  onClick={() => setActiveMedia('image')}
                  className={`px-6 py-2 rounded-full text-[9px] font-black uppercase tracking-widest border transition-all ${activeMedia === 'image' ? 'bg-white text-black border-white' : 'bg-black/40 text-white border-white/10 backdrop-blur-md'}`}
                >
                  Still Capture
                </button>
                <button 
                  onClick={() => setActiveMedia('video')}
                  className={`px-6 py-2 rounded-full text-[9px] font-black uppercase tracking-widest border transition-all ${activeMedia === 'video' ? 'bg-white text-black border-white' : 'bg-black/40 text-white border-white/10 backdrop-blur-md'}`}
                >
                  Veo Commercial
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Content Column */}
        <div className="lg:col-span-5 flex flex-col pt-4">
          <div className="space-y-2 mb-6">
            <div className="flex items-center gap-3">
              <span className="text-[10px] font-black text-[#ff4d00] uppercase tracking-[0.4em]">{product.category}</span>
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={10} className={i < Math.floor(product.rating) ? 'text-[#ff4d00] fill-[#ff4d00]' : 'text-zinc-800'} />
                ))}
              </div>
              <span className="text-[10px] text-zinc-600 font-black uppercase">({product.reviews} Verification Logs)</span>
            </div>
            <h1 className="text-6xl font-black text-white leading-none tracking-tighter font-sport italic uppercase">
              {product.title}
            </h1>
          </div>

          <p className="text-zinc-400 text-lg mb-12 leading-relaxed font-medium">
            {product.description}
          </p>

          <div className="mb-12 p-8 bg-zinc-950 rounded-[40px] border border-zinc-900 shadow-inner">
            <div className="flex items-center justify-between mb-8">
               <span className="text-[10px] font-black text-zinc-600 uppercase tracking-widest">{sizeLabel} SELECTION</span>
               <button className="text-[9px] font-black text-white uppercase tracking-widest hover:text-[#ff4d00] transition-colors flex items-center gap-2">
                 Size Chart <ChevronRight size={12} />
               </button>
            </div>
            
            <div className="flex flex-wrap gap-4">
              {(product.sizes || (isFootwear ? ['8', '9', '10', '11', '12'] : ['Standard', 'Elite', 'Pro'])).map((size) => (
                <button
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  className={`min-w-[70px] h-14 rounded-2xl border font-black text-xs uppercase tracking-widest transition-all ${
                    selectedSize === size 
                      ? 'bg-[#ff4d00] border-[#ff4d00] text-black shadow-lava scale-105' 
                      : 'bg-zinc-900 border-zinc-800 text-zinc-500 hover:border-zinc-700'
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-auto space-y-6">
            <div className="flex items-end justify-between">
              <div className="space-y-1">
                <span className="text-[10px] font-black text-zinc-600 uppercase tracking-widest">Protocol Value</span>
                <p className="text-6xl font-black text-white font-sport italic tracking-tighter">
                  ${product.price.toFixed(2)}
                </p>
              </div>
              <div className="text-right">
                <span className="text-[9px] font-black text-emerald-500 bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/20 uppercase tracking-widest">In Stock</span>
              </div>
            </div>

            <button 
              onClick={() => onAddToCart(product, selectedSize || undefined)}
              className="w-full bg-white hover:bg-[#ff4d00] text-black py-7 rounded-[32px] font-black text-[12px] uppercase tracking-[0.4em] shadow-deep transition-all active:scale-95 flex items-center justify-center gap-4 group"
            >
              Secure Acquisition <ShoppingCart size={20} className="group-hover:translate-x-1 transition-transform" />
            </button>

            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 bg-zinc-900/50 rounded-2xl border border-zinc-900 flex items-center gap-3">
                <ShieldCheck className="text-[#ff4d00]" size={18} />
                <span className="text-[9px] font-black text-zinc-500 uppercase tracking-widest">Authenticity Secure</span>
              </div>
              <div className="p-4 bg-zinc-900/50 rounded-2xl border border-zinc-900 flex items-center gap-3">
                <Info className="text-zinc-500" size={18} />
                <span className="text-[9px] font-black text-zinc-500 uppercase tracking-widest">Technical Specs</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Cross-Sell / Features */}
      <div className="mt-32 pt-20 border-t border-zinc-900 grid grid-cols-1 md:grid-cols-3 gap-12">
        <div className="space-y-4">
          <div className="w-12 h-12 rounded-2xl bg-zinc-900 flex items-center justify-center text-[#ff4d00]">
            <Zap size={24} fill="currentColor" />
          </div>
          <h4 className="text-xl font-black text-white uppercase font-sport italic">Hyper-Efficiency</h4>
          <p className="text-sm text-zinc-600 font-medium leading-relaxed">Engineered for the elite 1%. Every millimeter is optimized for peak performance velocity.</p>
        </div>
        <div className="space-y-4">
          <div className="w-12 h-12 rounded-2xl bg-zinc-900 flex items-center justify-center text-[#ff4d00]">
            <ShieldCheck size={24} />
          </div>
          <h4 className="text-xl font-black text-white uppercase font-sport italic">Sovereign Build</h4>
          <p className="text-sm text-zinc-600 font-medium leading-relaxed">Proprietary carbon-composite structures that withstand high-intensity metabolic output.</p>
        </div>
        <div className="space-y-4">
          <div className="w-12 h-12 rounded-2xl bg-zinc-900 flex items-center justify-center text-[#ff4d00]">
            <ArrowLeft className="rotate-180" size={24} />
          </div>
          <h4 className="text-xl font-black text-white uppercase font-sport italic">Elite Fulfillment</h4>
          <p className="text-sm text-zinc-600 font-medium leading-relaxed">Global logistics chain ensures your gear arrives via prioritized neural routing paths.</p>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;


import React, { useState } from 'react';
import { Product } from '../types';
import { Plus, ShieldCheck, Zap, Play, ArrowUpRight } from 'lucide-react';

interface ProductGridProps {
  products: Product[];
  onAddToCart: (p: Product) => void;
  onViewDetails: (p: Product) => void;
}

const ProductGrid: React.FC<ProductGridProps> = ({ products, onAddToCart, onViewDetails }) => {
  const [activeVideoId, setActiveVideoId] = useState<string | null>(null);
  
  // Show all products in the grid to highlight the full high-performance catalog
  const displayProducts = products;

  return (
    <section className="max-w-[1300px] mx-auto px-6 py-32 bg-black">
      <div className="flex flex-col md:flex-row justify-between items-start mb-24 gap-12">
        <div className="space-y-4">
          <div className="flex items-center gap-4">
             <span className="w-12 h-px bg-[#ff4d00]"></span>
             <h2 className="text-[10px] font-black text-[#ff4d00] uppercase tracking-[0.5em]">Inventory Stream</h2>
          </div>
          <h3 className="text-7xl font-black text-white tracking-tighter font-sport italic uppercase">Elite Infrastructure</h3>
          <p className="text-zinc-500 text-lg max-w-lg font-medium">Curated performance assets, analyzed by neural networks, deployed for the absolute top 1%.</p>
        </div>
        <div className="bg-zinc-900/50 border border-zinc-800 text-white px-8 py-4 rounded-full text-[10px] font-black uppercase tracking-[0.2em] flex items-center gap-3">
           <Zap size={16} className="text-[#ff4d00]" /> {products.length} NODES DISCOVERED
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-16">
        {displayProducts.map((product, i) => (
          <div 
            key={product.id} 
            className="group cursor-pointer reveal flex flex-col" 
            /* Corrected the animation delay calculation by removing the syntax error '0.1s' which was being interpreted as a variable 's' */
            style={{ animationDelay: `${i * 0.1}s` }}
            onMouseEnter={() => product.videoUrl && setActiveVideoId(product.id)}
            onMouseLeave={() => setActiveVideoId(null)}
            onClick={() => onViewDetails(product)}
          >
            <div className="relative aspect-[4/5] rounded-[40px] overflow-hidden bg-[#0a0a0a] mb-8 border border-zinc-900 group-hover:border-[#ff4d00]/40 transition-all duration-700 shadow-2xl">
              {activeVideoId === product.id && product.videoUrl ? (
                <video 
                  src={product.videoUrl} 
                  className="w-full h-full object-cover animate-in fade-in duration-700" 
                  autoPlay 
                  loop 
                  muted 
                  playsInline
                />
              ) : (
                <img 
                  src={product.imageUrl} 
                  className="w-full h-full object-cover transition-all duration-1000 grayscale group-hover:grayscale-0 group-hover:scale-105" 
                  alt={product.title} 
                />
              )}
              
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col justify-end p-8">
                <button 
                  onClick={(e) => { e.stopPropagation(); onAddToCart(product); }}
                  className="w-full bg-white text-black py-5 rounded-3xl font-black text-[10px] uppercase tracking-[0.3em] hover:bg-[#ff4d00] hover:text-black transition-all shadow-lava transform translate-y-4 group-hover:translate-y-0"
                >
                  Quick Acquire
                </button>
              </div>

              <div className="absolute top-6 left-6 flex flex-col gap-2">
                 <div className="bg-black/90 backdrop-blur-md px-3 py-1.5 rounded-xl text-[8px] font-black text-[#ff4d00] border border-[#ff4d00]/20 uppercase tracking-widest flex items-center gap-2">
                   <Zap size={12} fill="#ff4d00" /> Neural Match
                 </div>
                 {product.videoUrl && (
                   <div className="bg-white/10 backdrop-blur-md px-3 py-1.5 rounded-xl text-[8px] font-black text-white border border-white/10 uppercase tracking-widest flex items-center gap-2">
                     <Play size={12} fill="currentColor" /> Cinematic preview
                   </div>
                 )}
              </div>
            </div>

            <div className="space-y-4 px-2">
              <div className="flex justify-between items-start">
                <div className="space-y-1">
                  <p className="text-[9px] font-black text-[#ff4d00] uppercase tracking-[0.3em]">{product.category}</p>
                  <h3 className="text-3xl font-black text-white tracking-tight group-hover:text-[#ff4d00] transition-colors uppercase font-sport italic">{product.title}</h3>
                </div>
                <div className="text-right">
                    <p className="text-2xl font-black text-white tracking-tighter font-sport">${product.price.toFixed(2)}</p>
                    <p className="text-[8px] font-black text-zinc-600 uppercase tracking-widest">Protocol Value</p>
                </div>
              </div>
              
              <div className="flex items-center gap-4 pt-2">
                 <div className="flex-1 h-px bg-zinc-900 group-hover:bg-[#ff4d00]/30 transition-colors"></div>
                 <div className="flex items-center gap-2 text-[9px] font-black text-zinc-500 uppercase tracking-[0.2em]">
                    Verified Grade <ShieldCheck size={14} className="text-[#ff4d00]" />
                 </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ProductGrid;

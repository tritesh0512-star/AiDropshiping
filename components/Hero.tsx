
import React from 'react';
import { MoveRight, Zap, Target, Cpu } from 'lucide-react';

interface HeroProps {
  onQuickAdd: (id: string) => void;
}

const Hero: React.FC<HeroProps> = ({ onQuickAdd }) => {
  return (
    <section className="relative w-full min-h-[90vh] flex items-center pt-24 pb-20 overflow-hidden bg-black">
      {/* Background Grid/Lines */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-full bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px]"></div>
        <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-black to-transparent"></div>
      </div>

      <div className="max-w-[1300px] mx-auto px-6 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Column: Expressive Copy */}
        <div className="lg:col-span-8 space-y-8 z-10 relative">
          <div className="flex items-center gap-4 reveal">
            <span className="px-3 py-1 bg-[#ff4d00]/10 text-[#ff4d00] border border-[#ff4d00]/20 rounded-md text-[9px] font-black uppercase tracking-[0.3em]">Neural Drop v.25</span>
            <div className="w-12 h-px bg-zinc-800"></div>
            <p className="text-[9px] font-bold text-zinc-500 uppercase tracking-widest">Authorized Access Only</p>
          </div>
          
          <div className="space-y-0 reveal stagger-1">
            <h1 className="text-[80px] lg:text-[140px] font-black leading-[0.85] tracking-tighter text-white font-sport uppercase italic">
              ENGINEERED <br />
              <span className="text-gradient-lava ml-12">FOR CHAOS</span>
            </h1>
            <div className="absolute -top-12 -left-12 opacity-5 pointer-events-none">
              <span className="text-[200px] font-black font-sport italic select-none">LIMITLESS</span>
            </div>
          </div>

          <div className="flex flex-col md:flex-row gap-12 pt-8 reveal stagger-2">
            <div className="max-w-md">
              <p className="text-lg text-zinc-400 leading-relaxed font-medium">
                The world's first sports infrastructure fueled by <span className="text-white border-b border-[#ff4d00]">Neural Sourcing</span>. We don't just sell gear; we deploy performance nodes to the global elite.
              </p>
              <div className="flex gap-6 mt-10">
                <button 
                  onClick={() => onQuickAdd('sport-1')}
                  className="bg-[#ff4d00] text-black px-12 py-5 rounded-full font-black text-[11px] uppercase tracking-[0.3em] hover:bg-white transition-all flex items-center gap-3 group shadow-lava active:scale-95"
                >
                  Enter Locker
                  <MoveRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </button>
                <button className="text-white border border-zinc-800 px-12 py-5 rounded-full font-black text-[11px] uppercase tracking-[0.3em] hover:bg-zinc-900 transition-all active:scale-95">
                  The Manifesto
                </button>
              </div>
            </div>

            <div className="flex-1 border-l border-zinc-900 pl-12 space-y-6 hidden md:block">
               <div className="flex items-center gap-4 group">
                  <div className="w-10 h-10 rounded-xl bg-zinc-900 flex items-center justify-center text-[#ff4d00] group-hover:bg-[#ff4d00] group-hover:text-black transition-all">
                    <Cpu size={20} />
                  </div>
                  <div className="space-y-1">
                    <p className="text-[9px] font-black text-white uppercase tracking-widest">Global Sync</p>
                    <p className="text-[10px] text-zinc-500 font-bold uppercase">42 Nodes Online</p>
                  </div>
               </div>
               <div className="flex items-center gap-4 group">
                  <div className="w-10 h-10 rounded-xl bg-zinc-900 flex items-center justify-center text-[#ff4d00] group-hover:bg-[#ff4d00] group-hover:text-black transition-all">
                    <Target size={20} />
                  </div>
                  <div className="space-y-1">
                    <p className="text-[9px] font-black text-white uppercase tracking-widest">Precision Sourcing</p>
                    <p className="text-[10px] text-zinc-500 font-bold uppercase">100% Quality Index</p>
                  </div>
               </div>
            </div>
          </div>
        </div>

        {/* Right Column: Dynamic Art */}
        <div className="lg:col-span-4 relative flex justify-end reveal stagger-1">
          <div className="relative w-full aspect-[3/4] group">
            <div className="absolute -inset-4 bg-[#ff4d00]/20 rounded-[50px] blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-1000"></div>
            <div className="relative h-full bg-[#0a0a0a] rounded-[50px] border border-zinc-900 overflow-hidden shadow-2xl transition-transform duration-700 group-hover:scale-[1.02]">
              <img 
                src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=1200" 
                className="w-full h-full object-cover grayscale transition-all duration-[2s] group-hover:grayscale-0 group-hover:scale-110"
                alt="Elite Sport Performance"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-60"></div>
              
              <div className="absolute bottom-10 left-10 space-y-2">
                 <div className="flex items-center gap-2">
                    <span className="w-8 h-px bg-[#ff4d00]"></span>
                    <p className="text-[9px] font-black text-[#ff4d00] uppercase tracking-widest">Asset Identified</p>
                 </div>
                 <p className="text-3xl font-black font-sport text-white italic">Neural Catalyst V.1</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

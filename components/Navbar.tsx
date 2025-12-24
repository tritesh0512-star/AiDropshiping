
import React from 'react';
import { ShoppingCart, Search, User, ArrowUpRight, Zap } from 'lucide-react';

interface NavbarProps {
  cartCount: number;
  onCartClick: () => void;
  onLogoClick: () => void;
  onAdminClick: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ cartCount, onCartClick, onLogoClick, onAdminClick }) => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 px-4 py-3 flex justify-center pointer-events-none">
      <div className="w-full max-w-[1200px] flex items-center justify-between pointer-events-auto bg-black/80 backdrop-blur-lg border border-white/5 rounded-2xl h-12 px-6 shadow-deep">
        {/* Brand Side */}
        <div className="flex items-center gap-8">
          <button onClick={onLogoClick} className="flex items-center gap-2 group">
            <div className="w-8 h-8 bg-[#ff4d00] rounded-lg flex items-center justify-center text-black shadow-lava transition-transform group-hover:scale-105">
              <Zap size={16} fill="black" />
            </div>
            <span className="text-xl font-black tracking-tighter text-white font-sport">ELITESPORT</span>
          </button>

          <div className="hidden md:flex items-center gap-6 text-[9px] font-black uppercase tracking-[0.2em] text-zinc-500">
            <a href="#" className="hover:text-[#ff4d00] transition-colors">Equipment</a>
            <a href="#" className="hover:text-[#ff4d00] transition-colors">Training</a>
            <a href="#" className="hover:text-[#ff4d00] transition-colors">Elite+</a>
            <button onClick={onAdminClick} className="flex items-center gap-1 text-white hover:text-[#ff4d00] transition-colors">
              Hub <ArrowUpRight size={12} className="text-[#ff4d00]" />
            </button>
          </div>
        </div>

        {/* Interaction Side */}
        <div className="flex items-center gap-4">
          <div className="hidden sm:flex items-center h-8 px-4 bg-zinc-900 border border-zinc-800 rounded-full group">
            <Search size={14} className="text-zinc-600 group-focus-within:text-[#ff4d00]" />
            <input 
              type="text" 
              placeholder="Search gear..." 
              className="bg-transparent border-none focus:outline-none text-[10px] font-bold w-24 ml-2 text-white placeholder:text-zinc-700" 
            />
          </div>

          <div className="flex items-center gap-2">
            <button className="w-8 h-8 flex items-center justify-center text-zinc-500 hover:text-white transition-colors">
              <User size={18} />
            </button>
            <button 
              onClick={onCartClick} 
              className="relative w-8 h-8 bg-white rounded-full flex items-center justify-center text-black hover:bg-[#ff4d00] transition-all shadow-deep"
            >
              <ShoppingCart size={14} />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-[#ff4d00] text-black text-[8px] font-black rounded-full flex items-center justify-center border border-black">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

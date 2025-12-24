
import React from 'react';
import { X, ShoppingBag, Plus, Minus, ArrowRight, Truck } from 'lucide-react';
import { CartItem } from '../types';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQuantity: (id: string, q: number) => void;
  onCheckout: () => void;
}

const CartDrawer: React.FC<CartDrawerProps> = ({ isOpen, onClose, items, onUpdateQuantity, onCheckout }) => {
  const subtotal = items.reduce((acc, item) => acc + (item.price * item.quantity), 0);

  return (
    <>
      <div className={`fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-[50] transition-opacity duration-500 ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`} onClick={onClose} />
      <div className={`fixed right-0 top-0 h-full w-full max-w-md bg-white z-[60] shadow-2xl transition-transform duration-500 cubic-bezier(0.16, 1, 0.3, 1) flex flex-col ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="p-10 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 bg-slate-900 rounded-xl flex items-center justify-center text-white">
              <ShoppingBag size={20} />
            </div>
            <h2 className="text-xl font-black text-slate-900">Your Selection</h2>
          </div>
          <button onClick={onClose} className="p-2.5 hover:bg-slate-100 rounded-full text-slate-400 transition-colors"><X size={24} /></button>
        </div>

        <div className="flex-1 overflow-y-auto p-10 space-y-10 scrollbar-hide">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center opacity-40">
              <ShoppingBag size={80} className="mb-8 text-slate-200" />
              <p className="font-black text-2xl text-slate-900 mb-2">Bag is Empty</p>
              <p className="text-slate-500 font-medium italic">Discover excellence to start shopping.</p>
            </div>
          ) : (
            items.map((item, idx) => (
              <div key={`${item.id}-${item.selectedSize}-${idx}`} className="flex gap-8 animate-in slide-in-from-right-4 duration-300">
                <div className="w-28 h-28 rounded-3xl overflow-hidden border border-slate-100 bg-slate-50 shrink-0">
                  <img src={item.imageUrl} className="w-full h-full object-cover" alt="" />
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="font-black text-slate-900 truncate mb-1 text-lg uppercase font-sport tracking-tight">{item.title}</h4>
                  <div className="flex gap-2 mb-4">
                    <p className="text-[#ff4d00] font-black">${item.price.toFixed(2)}</p>
                    {item.selectedSize && (
                      <span className="text-[10px] font-black text-zinc-400 border border-zinc-100 px-2 rounded uppercase">Size: {item.selectedSize}</span>
                    )}
                  </div>
                  <div className="flex items-center bg-slate-50 rounded-2xl p-1.5 border border-slate-100 w-fit">
                    <button onClick={() => onUpdateQuantity(item.id, item.quantity - 1)} className="p-2 hover:bg-white hover:shadow-sm rounded-xl transition-all text-slate-400"><Minus size={16} /></button>
                    <span className="w-10 text-center text-sm font-black text-slate-900">{item.quantity}</span>
                    <button onClick={() => onUpdateQuantity(item.id, item.quantity + 1)} className="p-2 hover:bg-white hover:shadow-sm rounded-xl transition-all text-slate-400"><Plus size={16} /></button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {items.length > 0 && (
          <div className="p-10 border-t border-slate-100 bg-white space-y-8">
            <div className="space-y-4">
              <div className="flex justify-between text-sm font-bold text-slate-500">
                <span>Items Subtotal</span>
                <span className="text-slate-900 font-black">${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-sm font-bold text-slate-500">
                <span>Shipping Fee</span>
                <span className="text-emerald-600 font-black uppercase tracking-widest text-[10px]">Complimentary</span>
              </div>
              <div className="flex justify-between pt-6 border-t border-slate-100 text-2xl font-black text-slate-900">
                <span>Total Due</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
            </div>
            
            <button 
              onClick={onCheckout}
              className="w-full bg-slate-900 text-white py-6 rounded-[28px] font-black shadow-2xl flex items-center justify-center gap-4 hover:bg-[#ff4d00] transition-all active:scale-95"
            >
              Enter Checkout <ArrowRight size={22} />
            </button>
            <div className="flex items-center justify-center gap-2 text-[10px] font-black text-slate-400 uppercase tracking-widest">
              <Truck size={14} /> Global Logistics Active
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default CartDrawer;


import React, { useState } from 'react';
import { Sparkles, X, Send, Loader2, Bot } from 'lucide-react';
import { geminiService } from '../services/geminiService';
import { Product } from '../types';

interface AIShopperProps {
  products: Product[];
}

const AIShopper: React.FC<AIShopperProps> = ({ products }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [history, setHistory] = useState<{ role: 'user' | 'bot', text: string }[]>([]);
  const [loading, setLoading] = useState(false);

  const handleAsk = async () => {
    if (!query || loading) return;
    
    const userMsg = query;
    setQuery('');
    setHistory(prev => [...prev, { role: 'user', text: userMsg }]);
    setLoading(true);

    const advice = await geminiService.getShoppingAdvice(userMsg, products);
    
    setHistory(prev => [...prev, { role: 'bot', text: advice }]);
    setLoading(false);
  };

  return (
    <div className="fixed bottom-12 right-12 z-[100]">
      {isOpen ? (
        <div className="bg-white w-[380px] h-[550px] rounded-[48px] border border-slate-200 shadow-[0_32px_128px_-16px_rgba(0,0,0,0.15)] flex flex-col overflow-hidden animate-in zoom-in-95 duration-500 cubic-bezier(0.16, 1, 0.3, 1)">
          <div className="p-8 bg-slate-900 flex justify-between items-center text-white">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-indigo-600 rounded-2xl flex items-center justify-center">
                <Bot size={20} />
              </div>
              <div>
                <h4 className="font-black text-sm tracking-tight">DropStore Concierge</h4>
                <p className="text-[10px] opacity-60 uppercase tracking-widest font-black">Intelligent Support</p>
              </div>
            </div>
            <button onClick={() => setIsOpen(false)} className="hover:bg-white/10 p-2 rounded-full transition-colors"><X size={20} /></button>
          </div>

          <div className="flex-1 overflow-y-auto p-8 space-y-6 scrollbar-hide bg-slate-50/30">
            {history.length === 0 && (
              <div className="text-center py-16 opacity-30">
                <Sparkles size={40} className="mx-auto mb-6 text-indigo-600" />
                <p className="text-[10px] font-black uppercase tracking-widest text-slate-900">How can I refine your search today?</p>
              </div>
            )}
            {history.map((msg, i) => (
              <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'} animate-in slide-up-4`}>
                <div className={`max-w-[85%] px-5 py-4 rounded-[24px] text-xs leading-relaxed font-bold ${msg.role === 'user' ? 'bg-indigo-600 text-white shadow-lg' : 'bg-white text-slate-700 border border-slate-100 shadow-sm'}`}>
                  {msg.text}
                </div>
              </div>
            ))}
            {loading && (
              <div className="flex justify-start">
                <div className="bg-white px-5 py-4 rounded-[24px] border border-slate-100 shadow-sm">
                  <Loader2 size={18} className="animate-spin text-indigo-600" />
                </div>
              </div>
            )}
          </div>

          <div className="p-8 border-t border-slate-100 flex gap-3 bg-white">
            <input 
              type="text" 
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleAsk()}
              placeholder="Ask about premium watches..."
              className="flex-1 bg-slate-50 border border-slate-100 rounded-[22px] px-5 py-4 text-xs font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-100 placeholder:text-slate-300"
            />
            <button 
              onClick={handleAsk}
              className="bg-slate-900 hover:bg-indigo-600 text-white p-4 rounded-2xl transition-all shadow-xl active:scale-95"
            >
              <Send size={18} />
            </button>
          </div>
        </div>
      ) : (
        <button 
          onClick={() => setIsOpen(true)}
          className="w-20 h-20 bg-slate-900 rounded-[30px] flex items-center justify-center text-white shadow-2xl hover:scale-110 hover:bg-indigo-600 transition-all duration-300 group"
        >
          <Sparkles className="group-hover:rotate-12 transition-transform" size={32} />
        </button>
      )}
    </div>
  );
};

export default AIShopper;

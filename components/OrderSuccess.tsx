
import React from 'react';
import { CheckCircle2, ShoppingBag, Download, ArrowRight, Truck } from 'lucide-react';
import { Order } from '../types';

interface OrderSuccessProps {
  order: Order;
  onContinue: () => void;
}

const OrderSuccess: React.FC<OrderSuccessProps> = ({ order, onContinue }) => {
  return (
    <div className="max-w-2xl mx-auto px-8 py-32 text-center animate-in zoom-in-95 duration-500">
      <div className="w-24 h-24 bg-emerald-500/10 rounded-[32px] flex items-center justify-center text-emerald-500 mx-auto mb-10 shadow-2xl">
        <CheckCircle2 size={48} />
      </div>
      
      <h2 className="text-5xl font-black tracking-tighter mb-4">Transaction Confirmed.</h2>
      <p className="text-gray-400 text-lg mb-12">Your order <span className="text-white font-bold">#{order.id}</span> is being processed for elite fulfillment.</p>
      
      <div className="bg-[#161b22] p-10 rounded-[40px] border border-gray-800 mb-12 text-left">
        <div className="flex items-center justify-between mb-8 pb-8 border-b border-gray-800">
          <div>
            <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest mb-1">Status</p>
            <p className="font-bold text-emerald-400 flex items-center gap-2">
              <Truck size={16} /> Preparing Shipment
            </p>
          </div>
          <div className="text-right">
            <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest mb-1">Total Paid</p>
            <p className="font-bold text-white">${order.total.toFixed(2)}</p>
          </div>
        </div>
        
        <p className="text-xs text-gray-500 leading-relaxed italic">
          A confirmation email with your digital invoice and real-time tracking link has been dispatched to {order.customer.email}.
        </p>
      </div>

      <div className="flex flex-col sm:flex-row gap-6 justify-center">
        <button 
          onClick={onContinue}
          className="bg-white text-black px-12 py-5 rounded-[24px] font-black shadow-2xl flex items-center justify-center gap-3 hover:bg-gray-200 transition-all active:scale-95"
        >
          Return to Store <ArrowRight size={20} />
        </button>
        <button className="px-12 py-5 rounded-[24px] font-bold text-gray-400 border border-gray-800 flex items-center justify-center gap-3 hover:border-gray-600 transition-all">
          <Download size={20} /> Save Invoice
        </button>
      </div>
    </div>
  );
};

export default OrderSuccess;

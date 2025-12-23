
import React from 'react';
import { Product } from '../types';
import { Package, ExternalLink, Tag, Globe, CheckCircle2, MoreVertical } from 'lucide-react';

interface InventoryProps {
  items: Product[];
}

const Inventory: React.FC<InventoryProps> = ({ items }) => {
  return (
    <div className="p-8 max-w-7xl mx-auto w-full">
      <header className="mb-10 flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-bold text-white mb-2">My Inventory</h2>
          <p className="text-gray-400">Manage your synced products and monitor live Shopify listings.</p>
        </div>
        <div className="flex gap-4">
          <div className="px-6 py-3 bg-[#161b22] border border-gray-800 rounded-xl text-sm font-medium text-gray-300 flex items-center gap-2">
            <Globe size={16} className="text-indigo-400" />
            {items.length} Products Active
          </div>
        </div>
      </header>

      {items.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-32 border-2 border-dashed border-gray-800 rounded-[40px] bg-gray-900/10">
          <div className="w-20 h-20 bg-gray-800 rounded-3xl flex items-center justify-center text-gray-600 mb-6">
            <Package size={40} />
          </div>
          <h3 className="text-xl font-bold text-white mb-2">No active products yet</h3>
          <p className="text-gray-500 max-w-sm text-center">Use the AI Discovery tool to find and publish your first winning products.</p>
        </div>
      ) : (
        <div className="bg-[#161b22] border border-gray-800 rounded-[32px] overflow-hidden shadow-2xl">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-gray-800 bg-gray-900/50">
                <th className="p-6 text-xs font-bold text-gray-500 uppercase tracking-widest">Product Info</th>
                <th className="p-6 text-xs font-bold text-gray-500 uppercase tracking-widest">Pricing</th>
                <th className="p-6 text-xs font-bold text-gray-500 uppercase tracking-widest">Category</th>
                <th className="p-6 text-xs font-bold text-gray-500 uppercase tracking-widest">Sync Status</th>
                <th className="p-6 text-xs font-bold text-gray-500 uppercase tracking-widest">Actions</th>
              </tr>
            </thead>
            <tbody>
              {items.map((item) => (
                <tr key={item.id} className="border-b border-gray-800 hover:bg-gray-800/20 transition-colors group">
                  <td className="p-6">
                    <div className="flex items-center gap-4">
                      <div className="w-16 h-16 rounded-xl overflow-hidden border border-gray-800 bg-gray-900">
                        <img src={item.imageUrl} alt="" className="w-full h-full object-cover" />
                      </div>
                      <div className="max-w-xs">
                        <p className="text-white font-bold truncate">{item.title}</p>
                        <p className="text-xs text-gray-500 flex items-center gap-1 mt-1">
                          <Tag size={12} /> {item.tags?.[0] || 'General'}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="p-6">
                    <p className="text-white font-bold">${item.price}</p>
                    <p className="text-[10px] text-gray-500 uppercase font-medium">Retail Price</p>
                  </td>
                  <td className="p-6">
                    <span className="px-3 py-1.5 bg-indigo-600/10 text-indigo-400 rounded-lg text-xs font-bold border border-indigo-600/20">
                      {item.category || 'Dropship'}
                    </span>
                  </td>
                  <td className="p-6">
                    <div className="flex items-center gap-2">
                      <CheckCircle2 size={14} className="text-emerald-500" />
                      <span className="text-xs font-bold text-emerald-400">Published</span>
                    </div>
                  </td>
                  <td className="p-6">
                    <div className="flex items-center gap-3">
                      <button className="p-2 bg-gray-800 hover:bg-gray-700 text-gray-400 hover:text-white rounded-lg transition-colors">
                        <ExternalLink size={16} />
                      </button>
                      <button className="p-2 text-gray-600 hover:text-white">
                        <MoreVertical size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default Inventory;

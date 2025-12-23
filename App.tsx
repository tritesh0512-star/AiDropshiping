
import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import AIDiscovery from './components/AIDiscovery';
import StoreSettings from './components/StoreSettings';
import Inventory from './components/Inventory';
import { TrendingUp, Zap, Clock } from 'lucide-react';
import { ShopifyConfig, Product } from './types';

const App: React.FC = () => {
  const [activeView, setActiveView] = useState('dashboard');
  const [inventory, setInventory] = useState<Product[]>([]);
  const [shopifyConfig, setShopifyConfig] = useState<ShopifyConfig>({
    storeUrl: '',
    accessToken: '',
    isConnected: false,
    useProxy: true 
  });

  // Load config and inventory from local storage
  useEffect(() => {
    try {
      const savedConfig = localStorage.getItem('shopify_config');
      if (savedConfig) setShopifyConfig(JSON.parse(savedConfig));
      
      const savedInventory = localStorage.getItem('dropai_inventory');
      if (savedInventory) setInventory(JSON.parse(savedInventory));
    } catch (e) {
      console.error("Failed to load local storage state:", e);
    }
  }, []);

  const handleUpdateConfig = (newConfig: ShopifyConfig) => {
    setShopifyConfig(newConfig);
    localStorage.setItem('shopify_config', JSON.stringify(newConfig));
  };

  const addToInventory = (product: Product) => {
    const updated = [product, ...inventory];
    setInventory(updated);
    localStorage.setItem('dropai_inventory', JSON.stringify(updated));
  };

  const renderView = () => {
    switch (activeView) {
      case 'dashboard':
        return <Dashboard inventory={inventory || []} />;
      case 'discover':
        return <AIDiscovery shopifyConfig={shopifyConfig} onPublishSuccess={addToInventory} />;
      case 'inventory':
        return <Inventory items={inventory || []} />;
      case 'settings':
        return <StoreSettings config={shopifyConfig} setConfig={handleUpdateConfig} />;
      case 'analytics':
      case 'automations':
        return (
          <div className="flex flex-col items-center justify-center min-h-screen p-8 text-center bg-[#0b0c10]">
            <div className="w-24 h-24 bg-indigo-600/10 border border-indigo-600/20 rounded-[32px] flex items-center justify-center text-indigo-500 mb-8 shadow-2xl">
              {activeView === 'analytics' ? <TrendingUp size={48} /> : <Zap size={48} />}
            </div>
            <h2 className="text-3xl font-bold text-white mb-3 capitalize tracking-tight">{activeView} Intelligence</h2>
            <p className="text-gray-400 max-w-md text-sm leading-relaxed">
              This module is currently processing deep-market data in the cloud. Core discovery and Shopify fulfillment are active.
            </p>
            <div className="mt-8 flex items-center gap-2 text-[10px] font-black text-indigo-400 uppercase tracking-widest bg-indigo-500/5 px-4 py-2 rounded-full border border-indigo-500/10">
              <Clock size={12} /> Live Sync Scheduled
            </div>
          </div>
        );
      default:
        return <Dashboard inventory={inventory || []} />;
    }
  };

  return (
    <div className="flex min-h-screen w-full bg-[#0b0c10]">
      <Sidebar activeView={activeView} setActiveView={setActiveView} />
      <main className="flex-1 h-screen overflow-y-auto custom-scrollbar">
        {renderView()}
      </main>
    </div>
  );
};

export default App;

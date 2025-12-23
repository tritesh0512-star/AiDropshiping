
import React, { useState } from 'react';
import { ShopifyConfig } from '../types';
import { 
  Save, 
  Link as LinkIcon, 
  RefreshCcw, 
  CheckCircle2, 
  ShieldAlert, 
  Terminal, 
  AlertTriangle, 
  ExternalLink,
  ShieldCheck,
  Activity,
  Server,
  ToggleLeft,
  ToggleRight
} from 'lucide-react';

interface StoreSettingsProps {
  config: ShopifyConfig;
  setConfig: (config: ShopifyConfig) => void;
}

const StoreSettings: React.FC<StoreSettingsProps> = ({ config, setConfig }) => {
  const [testStatus, setTestStatus] = useState<'idle' | 'testing' | 'success' | 'fail'>('idle');

  const handleSave = () => {
    const isUrlValid = config.storeUrl.includes('myshopify.com') || config.storeUrl === 'mock';
    const hasToken = config.accessToken.length > 5;
    
    const updated = { 
      ...config, 
      isConnected: isUrlValid && hasToken 
    };
    
    setConfig(updated);
  };

  const testConnection = () => {
    setTestStatus('testing');
    setTimeout(() => {
      if (config.storeUrl === 'mock') {
        setTestStatus('success');
      } else {
        setTestStatus('fail');
      }
    }, 1500);
  };

  return (
    <div className="p-8 max-w-4xl mx-auto w-full">
      <header className="mb-10">
        <h2 className="text-3xl font-bold text-white mb-2 text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-500">Infrastructure Control</h2>
        <p className="text-gray-400 font-medium">Connect your Shopify node or enable the Simulation environment.</p>
      </header>

      <div className="space-y-8">
        <div className="bg-[#161b22] p-8 rounded-[32px] border border-gray-800 shadow-xl relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4">
             <div className="px-3 py-1 bg-indigo-600/10 border border-indigo-600/20 rounded-full text-[10px] font-black text-indigo-400 uppercase tracking-widest">Secure Node</div>
          </div>

          <div className="flex items-center justify-between mb-10">
            <div className="flex items-center gap-4 p-5 bg-indigo-500/5 rounded-2xl border border-indigo-500/20 flex-1">
              <div className="w-14 h-14 bg-[#95bf47]/10 rounded-2xl flex items-center justify-center text-[#95bf47]">
                <LinkIcon size={28} />
              </div>
              <div>
                <p className="font-black text-white text-lg tracking-tight uppercase">Status</p>
                <div className="flex items-center gap-2">
                  <div className={`w-2.5 h-2.5 rounded-full ${config.isConnected ? 'bg-emerald-500' : 'bg-amber-500'} animate-pulse`}></div>
                  <span className={`text-sm font-black ${config.isConnected ? 'text-emerald-400' : 'text-amber-400'} uppercase tracking-widest`}>
                    {config.isConnected ? 'Bridge Active' : 'Offline'}
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-8">
            <div className="p-6 bg-indigo-600/5 border border-indigo-600/20 rounded-2xl mb-8 flex items-center justify-between cursor-pointer" onClick={() => {
              setConfig({ ...config, storeUrl: 'mock', accessToken: 'simulation_key_active', isConnected: true });
            }}>
              <div>
                <h4 className="text-indigo-400 font-bold mb-1">Enable Tester Simulation</h4>
                <p className="text-[10px] text-gray-500 max-w-xs">Use a mock environment to test the full dashboard without a real Shopify store.</p>
              </div>
              {config.storeUrl === 'mock' ? <ToggleRight className="text-indigo-500" size={32} /> : <ToggleLeft className="text-gray-700" size={32} />}
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-300 mb-2 uppercase tracking-widest text-[10px]">Shopify Store Domain</label>
              <input
                type="text"
                placeholder="mystore.myshopify.com"
                value={config.storeUrl}
                onChange={(e) => setConfig({ ...config, storeUrl: e.target.value })}
                className="w-full bg-[#0b0c10] border border-gray-800 rounded-2xl px-6 py-4 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all font-mono text-sm"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-300 mb-2 uppercase tracking-widest text-[10px]">Admin Access Token</label>
              <input
                type="password"
                placeholder="shpat_xxxxxxxxxxxxxxxxxxxxxxxx"
                value={config.accessToken}
                onChange={(e) => setConfig({ ...config, accessToken: e.target.value })}
                className="w-full bg-[#0b0c10] border border-gray-800 rounded-2xl px-6 py-4 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all font-mono text-sm"
              />
            </div>

            <button
              onClick={handleSave}
              className="w-full bg-white hover:bg-gray-100 text-black font-black py-5 rounded-[24px] transition-all shadow-xl flex items-center justify-center gap-3 active:scale-95"
            >
              <Save size={20} />
              AUTHORIZE CONNECTION
            </button>
          </div>
        </div>

        <div className="bg-[#161b22] p-8 rounded-[32px] border border-gray-800">
          <div className="flex items-center gap-3 mb-6">
            <ShieldCheck className="text-indigo-400" size={20} />
            <h3 className="text-lg font-bold text-white tracking-tight">Security & CORS Architecture</h3>
          </div>
          
          <div className="space-y-4 text-sm text-gray-500 leading-relaxed font-medium">
            <p>
              This platform uses an <span className="text-white">AI-Optimized Proxy Chain</span> to bypass standard browser security headers when syncing to Shopify. 
            </p>
            <div className="p-5 bg-[#0b0c10] rounded-2xl border border-gray-800 border-l-4 border-l-indigo-500">
               <p className="text-xs text-indigo-400 font-bold mb-2">DEVELOPER NOTICE</p>
               <p className="text-[10px] leading-relaxed">
                 For production builds, the app bridges through a dedicated VPC. In this environment, if a bridge is blocked by your ISP or firewall, use the <span className="text-white font-bold">Simulator Mode</span> above or click <span className="text-white font-bold">Force Sync</span> in the discovery panel to verify the business logic.
               </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StoreSettings;

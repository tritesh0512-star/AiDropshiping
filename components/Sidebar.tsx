
import React from 'react';
import { 
  LayoutDashboard, 
  Search, 
  Package, 
  Settings, 
  TrendingUp, 
  Zap,
  LogOut
} from 'lucide-react';

interface SidebarProps {
  activeView: string;
  setActiveView: (view: string) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeView, setActiveView }) => {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'discover', label: 'AI Discovery', icon: Search },
    { id: 'inventory', label: 'My Inventory', icon: Package },
    { id: 'analytics', label: 'Analytics', icon: TrendingUp },
    { id: 'automations', label: 'Automations', icon: Zap },
    { id: 'settings', label: 'Store Setup', icon: Settings },
  ];

  return (
    <div className="w-64 h-screen bg-[#161b22] border-r border-gray-800 flex flex-col sticky top-0">
      <div className="p-6 flex items-center gap-3">
        <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/20">
          <Zap className="text-white fill-white" size={24} />
        </div>
        <h1 className="text-xl font-bold tracking-tight text-white">DropAI</h1>
      </div>

      <nav className="flex-1 px-4 py-4 space-y-1">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveView(item.id)}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 group ${
              activeView === item.id 
                ? 'bg-indigo-600/10 text-indigo-400 border border-indigo-600/20' 
                : 'text-gray-400 hover:bg-gray-800/50 hover:text-gray-100'
            }`}
          >
            <item.icon size={20} className={activeView === item.id ? 'text-indigo-400' : 'text-gray-500 group-hover:text-gray-300'} />
            <span className="font-medium">{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="p-4 border-t border-gray-800">
        <div className="p-4 bg-gradient-to-br from-indigo-900/40 to-purple-900/40 rounded-xl border border-indigo-500/20 mb-4">
          <p className="text-xs text-indigo-300 font-semibold mb-1 uppercase tracking-wider">Plan</p>
          <p className="text-sm text-white font-medium">Free Automation</p>
          <div className="w-full bg-gray-700 h-1 rounded-full mt-3 overflow-hidden">
            <div className="bg-indigo-500 h-full w-2/3"></div>
          </div>
          <p className="text-[10px] text-gray-400 mt-2">12/20 items synced this week</p>
        </div>
        <button className="w-full flex items-center gap-3 px-4 py-2 text-gray-400 hover:text-red-400 transition-colors">
          <LogOut size={18} />
          <span className="text-sm font-medium">Log out</span>
        </button>
      </div>
    </div>
  );
};

export default Sidebar;

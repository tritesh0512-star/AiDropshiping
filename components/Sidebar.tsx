
import React from 'react';
import { 
  LayoutDashboard, 
  Search, 
  Package, 
  Settings, 
  TrendingUp, 
  Zap,
  ChevronLeft
} from 'lucide-react';

interface SidebarProps {
  activeView: string;
  setActiveView: (view: string) => void;
  onExit: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeView, setActiveView, onExit }) => {
  const menuItems = [
    { id: 'dashboard', label: 'DASHBOARD', icon: LayoutDashboard },
    { id: 'discover', label: 'AI DISCOVERY', icon: Search },
    { id: 'inventory', label: 'INVENTORY', icon: Package },
    { id: 'analytics', label: 'ANALYTICS', icon: TrendingUp },
    { id: 'settings', label: 'SETUP', icon: Settings },
  ];

  return (
    <div className="w-80 h-screen bg-black border-r border-zinc-900 flex flex-col sticky top-0 z-50">
      <div className="p-10 flex items-center justify-between border-b border-zinc-900">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-deep">
            <Zap className="text-black fill-black" size={24} />
          </div>
          <h1 className="text-2xl font-black tracking-tighter text-white">Hub</h1>
        </div>
      </div>

      <nav className="flex-1 px-6 py-12 space-y-4">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveView(item.id)}
            className={`w-full flex items-center gap-6 px-8 py-5 rounded-[24px] transition-all group ${
              activeView === item.id 
                ? 'bg-zinc-900 text-white shadow-deep border border-zinc-800' 
                : 'text-zinc-600 hover:text-white'
            }`}
          >
            <item.icon size={22} className={activeView === item.id ? 'text-cyan-400' : 'text-zinc-700 group-hover:text-zinc-400'} />
            <span className="font-black text-xs tracking-[0.2em]">{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="p-8 space-y-6">
        <div className="p-8 bg-zinc-900/50 rounded-[40px] border border-zinc-900">
          <p className="text-[10px] text-zinc-600 font-black uppercase tracking-[0.3em] mb-4">Node Load</p>
          <div className="w-full bg-zinc-800 h-1.5 rounded-full overflow-hidden mb-4">
            <div className="bg-cyan-400 h-full w-2/3 shadow-[0_0_10px_rgba(34,211,238,0.5)] transition-all duration-1000"></div>
          </div>
          <p className="text-[10px] text-zinc-400 font-black uppercase tracking-widest">14/20 Assets Syncing</p>
        </div>
        
        <button 
          onClick={onExit}
          className="w-full flex items-center justify-center gap-3 px-8 py-5 text-zinc-600 hover:text-white hover:bg-zinc-900 rounded-[24px] transition-all font-black text-xs uppercase tracking-widest"
        >
          <ChevronLeft size={18} /> Exit Hub
        </button>
      </div>
    </div>
  );
};

export default Sidebar;


import React from 'react';
import { 
  ArrowUpRight, 
  ShoppingBag, 
  Users, 
  DollarSign, 
  Zap,
  Plus
} from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Product } from '../types';

const data = [
  { name: 'Mon', sales: 4000 },
  { name: 'Tue', sales: 3000 },
  { name: 'Wed', sales: 5000 },
  { name: 'Thu', sales: 2780 },
  { name: 'Fri', sales: 1890 },
  { name: 'Sat', sales: 2390 },
  { name: 'Sun', sales: 3490 },
];

const StatCard = ({ title, value, change, icon: Icon, color }: any) => (
  <div className="bg-[#161b22] p-6 rounded-2xl border border-gray-800 hover:border-indigo-500/30 transition-all group">
    <div className="flex justify-between items-start mb-4">
      <div className={`p-3 rounded-xl ${color} bg-opacity-10`}>
        <Icon className={color.replace('bg-', 'text-')} size={24} />
      </div>
      <span className="flex items-center text-green-400 text-xs font-bold bg-green-400/10 px-2 py-1 rounded-full">
        {change} <ArrowUpRight size={14} className="ml-1" />
      </span>
    </div>
    <h3 className="text-gray-400 text-sm font-medium mb-1">{title}</h3>
    <p className="text-2xl font-bold text-white tracking-tight">{value}</p>
  </div>
);

interface DashboardProps {
  inventory: Product[];
}

const Dashboard: React.FC<DashboardProps> = ({ inventory }) => {
  return (
    <div className="p-8 max-w-7xl mx-auto w-full">
      <header className="flex justify-between items-end mb-10">
        <div>
          <h2 className="text-3xl font-bold text-white mb-2">Admin Control Center</h2>
          <p className="text-gray-400">Live metrics from your synchronized Shopify store.</p>
        </div>
        <button className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white px-5 py-2.5 rounded-xl font-semibold transition-all shadow-lg shadow-indigo-600/20 active:scale-95">
          <Plus size={20} />
          Bulk Action
        </button>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard title="Total Revenue" value="$0.00" change="+0%" icon={DollarSign} color="bg-emerald-500" />
        <StatCard title="Total Orders" value="0" change="+0%" icon={ShoppingBag} color="bg-blue-500" />
        <StatCard title="Inventory Size" value={inventory.length} change="+100%" icon={Zap} color="bg-amber-500" />
        <StatCard title="Session Conv." value="0.00%" change="+0%" icon={Users} color="bg-indigo-500" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-[#161b22] p-6 rounded-2xl border border-gray-800 shadow-xl">
          <h3 className="text-lg font-bold text-white mb-6">Store Performance</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" vertical={false} />
                <XAxis dataKey="name" stroke="#6b7280" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#6b7280" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `$${value}`} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1f2937', border: 'none', borderRadius: '12px', color: '#fff' }}
                  itemStyle={{ color: '#6366f1' }}
                />
                <Area type="monotone" dataKey="sales" stroke="#6366f1" fillOpacity={1} fill="url(#colorSales)" strokeWidth={3} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-[#161b22] p-6 rounded-2xl border border-gray-800 shadow-xl">
          <h3 className="text-lg font-bold text-white mb-6">Sync Activity</h3>
          <div className="space-y-4">
            {inventory.length > 0 ? (
              inventory.slice(0, 4).map((item, idx) => (
                <div key={idx} className="flex items-center justify-between p-3 rounded-xl bg-gray-800/30 border border-transparent hover:border-gray-700 transition-all cursor-pointer group">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg overflow-hidden border border-gray-700">
                      <img src={item.imageUrl} className="w-full h-full object-cover" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-white group-hover:text-indigo-400 transition-colors truncate max-w-[120px]">{item.title}</p>
                      <p className="text-[10px] text-emerald-400 font-bold uppercase tracking-widest">Active Sync</p>
                    </div>
                  </div>
                  <span className="text-[10px] font-bold text-gray-500 uppercase">
                    Just Now
                  </span>
                </div>
              ))
            ) : (
              <div className="py-12 text-center">
                <p className="text-sm text-gray-600">No recent activity detected.</p>
              </div>
            )}
          </div>
          <button className="w-full mt-6 py-2.5 rounded-xl border border-gray-700 text-gray-400 font-medium hover:bg-gray-800 transition-all text-sm">
            View Cloud Logs
          </button>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

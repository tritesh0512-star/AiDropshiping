
import React from 'react';
import { 
  ArrowUpRight, 
  ShoppingBag, 
  DollarSign, 
  Zap,
  Activity,
  Globe,
  Plus,
  Cpu
} from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Product } from '../types';

const data = [
  { name: 'M', sales: 4000 },
  { name: 'T', sales: 3000 },
  { name: 'W', sales: 5000 },
  { name: 'T', sales: 4500 },
  { name: 'F', sales: 7000 },
  { name: 'S', sales: 8500 },
  { name: 'S', sales: 8000 },
];

const Metric = ({ title, value, change, icon: Icon }: any) => (
  <div className="bg-zinc-950 p-10 rounded-[48px] shadow-soft border border-zinc-900 group hover:border-cyan-500/30 transition-all duration-500 hover:shadow-floating">
    <div className="flex justify-between items-start mb-10">
      <div className={`w-14 h-14 rounded-2xl bg-zinc-900 flex items-center justify-center text-cyan-400 group-hover:bg-cyan-400 group-hover:text-black transition-all`}>
        <Icon size={24} />
      </div>
      <div className="flex items-center gap-1 text-[10px] font-black text-cyan-400 bg-cyan-400/10 px-3 py-1.5 rounded-full border border-cyan-400/20">
        {change} <ArrowUpRight size={12} />
      </div>
    </div>
    <p className="text-[10px] font-black text-zinc-500 uppercase tracking-[0.2em] mb-1">{title}</p>
    <p className="text-5xl font-black text-white tracking-tighter">{value}</p>
  </div>
);

interface DashboardProps {
  inventory: Product[];
}

const Dashboard: React.FC<DashboardProps> = ({ inventory }) => {
  return (
    <div className="p-12 max-w-[1600px] mx-auto w-full reveal bg-black min-h-screen">
      <header className="flex flex-col md:flex-row justify-between items-end mb-24 gap-12">
        <div className="space-y-4">
          <div className="flex items-center gap-4">
            <span className="px-4 py-1.5 bg-cyan-400/10 text-cyan-400 border border-cyan-400/20 rounded-xl text-[10px] font-black uppercase tracking-[0.2em]">Neural Node 07</span>
          </div>
          <h2 className="text-7xl font-black text-white tracking-tighter text-gradient">Operations Hub</h2>
          <p className="text-xl text-zinc-500 font-medium">Monitoring real-time liquidity and sourcing nodes.</p>
        </div>
        <div className="flex gap-6">
          <div className="bg-zinc-950 px-8 py-5 rounded-full border border-zinc-900 flex items-center gap-4">
            <div className="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-pulse shadow-[0_0_10px_rgba(34,211,238,0.8)]"></div>
            <span className="text-[10px] font-black text-white uppercase tracking-widest">Network Operational</span>
          </div>
          <button className="bg-white text-black p-5 rounded-full shadow-deep hover:bg-cyan-400 transition-all active:scale-95">
            <Plus size={28} />
          </button>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-20">
        <Metric title="Global Revenue" value="$42,120" change="+14%" icon={DollarSign} />
        <Metric title="Node Orders" value="284" change="+11%" icon={ShoppingBag} />
        <Metric title="Asset Count" value={inventory.length} change="+4" icon={Zap} />
        <Metric title="Sourcing Points" value="21" change="+2%" icon={Globe} />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-12">
        <div className="xl:col-span-2 bg-zinc-950 p-14 rounded-[64px] border border-zinc-900 hover:border-cyan-500/10 transition-colors">
          <div className="flex justify-between items-center mb-16">
            <h3 className="text-3xl font-black text-white tracking-tight">Growth Velocity</h3>
            <div className="flex bg-zinc-900 p-1.5 rounded-2xl border border-zinc-800">
              <button className="px-8 py-2.5 bg-zinc-800 text-white rounded-xl text-[10px] font-black uppercase tracking-widest shadow-deep">7D Window</button>
              <button className="px-8 py-2.5 rounded-xl text-[10px] font-black text-zinc-600 uppercase tracking-widest hover:text-white transition-colors">30D Window</button>
            </div>
          </div>
          <div className="h-[450px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#22d3ee" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="#22d3ee" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                <XAxis dataKey="name" stroke="#475569" fontSize={11} tickLine={false} axisLine={false} tick={{ fontWeight: 900, fill: '#64748b' }} dy={20} />
                <YAxis stroke="#475569" fontSize={11} tickLine={false} axisLine={false} tickFormatter={(v) => `$${v/1000}k`} tick={{ fontWeight: 900, fill: '#64748b' }} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#000', border: '1px solid #1e293b', borderRadius: '24px', boxShadow: '0 25px 50px -12px rgba(0,0,0,0.8)' }}
                  itemStyle={{ color: '#22d3ee', fontWeight: 900, fontSize: '12px', textTransform: 'uppercase' }}
                  cursor={{ stroke: '#22d3ee', strokeWidth: 2 }}
                />
                <Area type="monotone" dataKey="sales" stroke="#22d3ee" fillOpacity={1} fill="url(#colorSales)" strokeWidth={4} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-zinc-950 p-14 rounded-[64px] border border-zinc-900 flex flex-col hover:border-cyan-500/10 transition-colors shadow-deep">
          <div className="flex items-center gap-4 mb-16">
            <div className="w-12 h-12 bg-cyan-400/10 rounded-2xl flex items-center justify-center text-cyan-400">
               <Cpu size={24} />
            </div>
            <h3 className="text-3xl font-black text-white tracking-tight">Active Nodes</h3>
          </div>
          <div className="space-y-12 flex-1 overflow-y-auto no-scrollbar">
            {inventory.length > 0 ? (
              inventory.map((item, idx) => (
                <div key={idx} className="flex items-center justify-between group cursor-pointer reveal" style={{ animationDelay: `${idx * 0.1}s` }}>
                  <div className="flex items-center gap-8">
                    <div className="w-24 h-24 rounded-[32px] overflow-hidden bg-zinc-900 border border-zinc-800 p-1">
                      <img src={item.imageUrl} className="w-full h-full object-cover rounded-[24px] grayscale group-hover:grayscale-0 transition-all duration-700" />
                    </div>
                    <div>
                      <p className="text-lg font-black text-white mb-2 group-hover:text-cyan-400 transition-colors">{item.title}</p>
                      <div className="flex items-center gap-2">
                         <div className="w-2 h-2 rounded-full bg-cyan-400 shadow-[0_0_8px_rgba(34,211,238,0.8)]"></div>
                         <p className="text-[10px] text-zinc-500 font-black uppercase tracking-[0.2em]">Sync Active</p>
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-xl font-black text-white mb-1">${item.price}</p>
                    <p className="text-[9px] text-zinc-700 font-black uppercase tracking-widest">Locked</p>
                  </div>
                </div>
              ))
            ) : (
              <div className="py-20 text-center opacity-10">
                <Activity size={48} className="mx-auto mb-6" />
                <p className="text-[10px] font-black uppercase tracking-[0.3em]">No Pulse Detected</p>
              </div>
            )}
          </div>
          <button className="w-full mt-12 py-7 rounded-[32px] bg-white text-black font-black hover:bg-cyan-400 transition-all text-[11px] tracking-[0.3em] uppercase shadow-deep">
            System Scan
          </button>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;


import React from 'react';
import { StatsCard } from '../components/StatsCard';
import { ICONS } from '../constants';
import { useApp } from '../store/AppContext';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';

const data = [
  { name: 'Mon', admissions: 12 },
  { name: 'Tue', admissions: 19 },
  { name: 'Wed', admissions: 15 },
  { name: 'Thu', admissions: 22 },
  { name: 'Fri', admissions: 30 },
  { name: 'Sat', admissions: 25 },
  { name: 'Sun', admissions: 18 },
];

const revenueData = [
  { month: 'Jan', amount: 45000 },
  { month: 'Feb', amount: 52000 },
  { month: 'Mar', amount: 48000 },
  { month: 'Apr', amount: 61000 },
  { month: 'May', amount: 55000 },
  { month: 'Jun', amount: 67000 },
];

export const Dashboard: React.FC = () => {
  const { state } = useApp();

  return (
    <div className="p-8 space-y-8 animate-in fade-in duration-700">
      <header className="flex justify-between items-end">
        <div>
          <h2 className="text-4xl font-bold tracking-tight mb-2">Systems Overview</h2>
          <p className="text-white/50 font-medium">Welcome back, Admin. Here's what's happening at VWings today.</p>
        </div>
        <div className="flex gap-3">
          <button className="px-6 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-sm font-bold border border-white/10 transition-all">Download Report</button>
          <button className="px-6 py-2 rounded-xl bg-gradient-to-r from-brand-pink to-brand-purple text-sm font-bold shadow-lg shadow-brand-pink/20 transition-all hover:scale-105">Refresh Hub</button>
        </div>
      </header>

      {/* KPI Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsCard title="Total Students" value="1,284" trend="12%" isPositive icon={<ICONS.Students />} />
        <StatsCard title="Monthly Revenue" value="$42,500" trend="8%" isPositive icon={<ICONS.Finance />} />
        <StatsCard title="Active Enquiries" value={state.enquiries.length} trend="24%" isPositive icon={<ICONS.Counsellors />} />
        <StatsCard title="Classrooms" value="32" icon={<ICONS.Classrooms />} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Weekly Admissions Chart */}
        <div className="glass p-8 rounded-[2rem] h-[400px]">
          <h3 className="text-xl font-bold mb-8 flex items-center gap-2">
            <span className="w-1.5 h-6 bg-brand-pink rounded-full"></span>
            Weekly Student Intake
          </h3>
          <ResponsiveContainer width="100%" height="80%">
            <BarChart data={data}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#ffffff10" />
              <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#ffffff50', fontSize: 12}} />
              <YAxis axisLine={false} tickLine={false} tick={{fill: '#ffffff50', fontSize: 12}} />
              <Tooltip 
                contentStyle={{backgroundColor: '#271433', border: 'none', borderRadius: '12px', color: '#fff'}}
                cursor={{fill: '#ffffff05'}}
              />
              <Bar dataKey="admissions" fill="url(#barGradient)" radius={[6, 6, 0, 0]} />
              <defs>
                <linearGradient id="barGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#c14b9e" />
                  <stop offset="100%" stopColor="#5a0969" />
                </linearGradient>
              </defs>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Revenue Area Chart */}
        <div className="glass p-8 rounded-[2rem] h-[400px]">
          <h3 className="text-xl font-bold mb-8 flex items-center gap-2">
             <span className="w-1.5 h-6 bg-brand-coral rounded-full"></span>
            Monthly Revenue Flow
          </h3>
          <ResponsiveContainer width="100%" height="80%">
            <AreaChart data={revenueData}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#ffffff10" />
              <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{fill: '#ffffff50', fontSize: 12}} />
              <YAxis axisLine={false} tickLine={false} tick={{fill: '#ffffff50', fontSize: 12}} />
              <Tooltip 
                 contentStyle={{backgroundColor: '#271433', border: 'none', borderRadius: '12px', color: '#fff'}}
              />
              <Area type="monotone" dataKey="amount" stroke="#d34e49" strokeWidth={3} fill="url(#areaGradient)" />
              <defs>
                <linearGradient id="areaGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#d34e49" stopOpacity={0.3} />
                  <stop offset="100%" stopColor="#d34e49" stopOpacity={0} />
                </linearGradient>
              </defs>
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 glass rounded-[2rem] p-8">
           <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-bold">Recent Admissions</h3>
              <button className="text-brand-pink text-sm font-semibold hover:underline">View All</button>
           </div>
           <div className="overflow-x-auto">
             <table className="w-full text-left">
               <thead>
                 <tr className="border-b border-white/5 text-white/40 text-sm uppercase tracking-wider">
                   <th className="pb-4 font-semibold">Student</th>
                   <th className="pb-4 font-semibold">Course</th>
                   <th className="pb-4 font-semibold">Counsellor</th>
                   <th className="pb-4 font-semibold text-right">Status</th>
                 </tr>
               </thead>
               <tbody className="divide-y divide-white/5">
                 {[1,2,3,4].map((i) => (
                   <tr key={i} className="group hover:bg-white/5 transition-colors">
                     <td className="py-4">
                       <div className="flex items-center gap-3">
                         <div className="w-10 h-10 rounded-full bg-brand-purple/30 flex items-center justify-center font-bold text-brand-pink border border-brand-pink/20">JS</div>
                         <div>
                            <p className="font-bold">John Doe {i}</p>
                            <p className="text-xs text-white/40">Registered: 2h ago</p>
                         </div>
                       </div>
                     </td>
                     <td className="py-4 font-medium text-white/70">Aviation Expert</td>
                     <td className="py-4 font-medium text-white/70">Counsellor Jane</td>
                     <td className="py-4 text-right">
                        <span className="px-3 py-1 rounded-full text-[10px] font-black uppercase bg-green-500/10 text-green-500 border border-green-500/20">Verified</span>
                     </td>
                   </tr>
                 ))}
               </tbody>
             </table>
           </div>
        </div>

        <div className="glass rounded-[2rem] p-8">
          <h3 className="text-xl font-bold mb-6">Top Performers</h3>
          <div className="space-y-6">
            {state.counsellors.map((c, i) => (
              <div key={i} className="flex items-center justify-between group">
                <div className="flex items-center gap-3">
                  <div className="relative">
                    <img src={`https://picsum.photos/seed/${c.id}/80`} className="w-12 h-12 rounded-2xl object-cover grayscale group-hover:grayscale-0 transition-all" />
                    <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-brand-pink text-[10px] flex items-center justify-center rounded-full font-bold border-2 border-brand-obsidian">#{i+1}</div>
                  </div>
                  <div>
                    <p className="font-bold">{c.name}</p>
                    <p className="text-xs text-white/40">{c.conversions} Conversions</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-mono text-brand-pink font-bold">{((c.conversions/c.totalEnquiries)*100).toFixed(1)}%</p>
                  <p className="text-[10px] uppercase text-white/30 tracking-widest font-black">Rating</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

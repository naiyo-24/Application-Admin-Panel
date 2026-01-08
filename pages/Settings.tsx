
import React from 'react';
import { useApp } from '../store/AppContext';

export const Settings: React.FC = () => {
  const { state } = useApp();

  return (
    <div className="p-8 space-y-8 animate-in slide-in-from-bottom-4 duration-500">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-4xl font-bold tracking-tight">Terminal Config</h2>
          <p className="text-white/50">Manage your administrative profile and system preferences.</p>
        </div>
      </div>

      <div className="max-w-4xl space-y-10">
        <section className="glass p-10 rounded-[2.5rem] border border-white/5">
          <div className="flex items-center gap-8 mb-10">
            <div className="relative group">
              <div className="w-32 h-32 rounded-[2rem] bg-gradient-to-tr from-brand-pink to-brand-purple p-1">
                <div className="w-full h-full rounded-[1.8rem] bg-brand-obsidian flex items-center justify-center overflow-hidden">
                  <img src="https://api.dicebear.com/7.x/bottts/svg?seed=admin" className="w-24 h-24" />
                </div>
              </div>
              <button className="absolute -bottom-2 -right-2 w-10 h-10 rounded-full bg-brand-pink text-white flex items-center justify-center border-4 border-brand-obsidian hover:scale-110 transition-all">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" x2="12" y1="3" y2="15"/></svg>
              </button>
            </div>
            <div>
              <h3 className="text-3xl font-bold">{state.currentUser?.name}</h3>
              <p className="text-brand-pink font-bold">Supreme Administrator</p>
              <p className="text-sm text-white/40 mt-1 italic">Last login: Today, 10:24 AM • IP: 192.168.1.1</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8">
            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase tracking-widest text-white/40 ml-1">Email Identifier</label>
              <input type="text" disabled defaultValue={state.currentUser?.email} className="w-full bg-white/5 border border-white/10 px-6 py-4 rounded-2xl text-white/50 cursor-not-allowed outline-none" />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase tracking-widest text-white/40 ml-1">Portal Alias</label>
              <input type="text" defaultValue="Admin_X1" className="w-full bg-brand-obsidian/50 border border-white/10 px-6 py-4 rounded-2xl outline-none focus:border-brand-pink" />
            </div>
          </div>
          <button className="mt-8 px-8 py-4 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 font-bold transition-all">Save Profile Changes</button>
        </section>

        <section className="space-y-6">
           <h3 className="text-xl font-bold px-2">System Security</h3>
           <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="glass p-6 rounded-3xl border border-white/5 flex items-center justify-between">
                 <div className="flex items-center gap-4">
                    <div className="p-3 bg-blue-500/10 text-blue-400 rounded-xl">
                       <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10"/></svg>
                    </div>
                    <p className="font-bold">Two-Factor Auth</p>
                 </div>
                 <div className="w-12 h-6 rounded-full bg-green-500/20 p-1 relative">
                    <div className="w-4 h-4 rounded-full bg-green-500 ml-auto"></div>
                 </div>
              </div>
              <div className="glass p-6 rounded-3xl border border-white/5 flex items-center justify-between">
                 <div className="flex items-center gap-4">
                    <div className="p-3 bg-brand-red/10 text-brand-red rounded-xl">
                       <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
                    </div>
                    <p className="font-bold">Password Policy</p>
                 </div>
                 <button className="text-xs font-black text-brand-pink uppercase tracking-widest">Update</button>
              </div>
           </div>
        </section>
      </div>
    </div>
  );
};

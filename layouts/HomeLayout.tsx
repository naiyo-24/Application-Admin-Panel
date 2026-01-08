
import React from 'react';
import { useApp } from '../store/AppContext';

export const HomeLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <div className="animate-in fade-in duration-500">
      {/* Home Module Sub-Header */}
      <div className="px-8 pt-8 flex flex-col md:flex-row justify-between items-end gap-6 border-b border-white/5 pb-8 mb-4">
        <div className="flex items-center gap-6">
          <div className="w-16 h-16 rounded-[2rem] bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400 shadow-lg shadow-blue-500/5">
            <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><circle cx="12" cy="12" r="10"/><path d="m16 12-4-4-4 4"/><path d="M12 16V8"/></svg>
          </div>
          <div>
            <h2 className="text-3xl font-black italic uppercase tracking-tighter text-white">Command Center</h2>
            <p className="text-[10px] font-black uppercase tracking-[0.4em] text-white/30">Module: Global Operations & Live Telemetry</p>
          </div>
        </div>
        
        <div className="flex gap-4">
          <div className="glass px-6 py-3 rounded-2xl border border-white/5 flex flex-col items-end">
            <p className="text-[9px] font-black uppercase text-white/20 tracking-widest">Operational Status</p>
            <p className="text-xl font-black italic text-green-500 uppercase">Optimal</p>
          </div>
          <div className="glass px-6 py-3 rounded-2xl border border-white/5 flex flex-col items-end">
            <p className="text-[9px] font-black uppercase text-white/20 tracking-widest">System Uptime</p>
            <p className="text-xl font-black italic text-blue-400">99.98%</p>
          </div>
        </div>
      </div>
      {children}
    </div>
  );
};

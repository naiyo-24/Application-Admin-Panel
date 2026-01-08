
import React from 'react';
import { useApp } from '../store/AppContext';

export const SystemLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { state } = useApp();

  return (
    <div className="animate-in fade-in duration-500">
      {/* System Module Sub-Header */}
      <div className="px-8 pt-8 flex flex-col md:flex-row justify-between items-end gap-6 border-b border-white/5 pb-8 mb-4">
        <div className="flex items-center gap-6">
          <div className="w-16 h-16 rounded-[2rem] bg-white/5 border border-white/10 flex items-center justify-center text-white/60 shadow-lg">
            <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
          </div>
          <div>
            <h2 className="text-3xl font-black italic uppercase tracking-tighter text-white">System Core</h2>
            <p className="text-[10px] font-black uppercase tracking-[0.4em] text-white/30">Module: Terminal Config & Protocols</p>
          </div>
        </div>
        
        <div className="flex gap-4">
          <div className="glass px-6 py-3 rounded-2xl border border-white/5 flex flex-col items-end">
            <p className="text-[9px] font-black uppercase text-white/20 tracking-widest">Clearance Level</p>
            <p className="text-xl font-black italic text-brand-pink uppercase">{state.currentUser?.role}</p>
          </div>
          <div className="glass px-6 py-3 rounded-2xl border border-white/5 flex flex-col items-end">
            <p className="text-[9px] font-black uppercase text-white/20 tracking-widest">Security Status</p>
            <p className="text-xl font-black italic text-green-500 uppercase">Encrypted</p>
          </div>
        </div>
      </div>
      {children}
    </div>
  );
};

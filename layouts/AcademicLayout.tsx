
import React from 'react';
import { useApp } from '../store/AppContext';

export const AcademicLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { state } = useApp();
  
  return (
    <div className="animate-in fade-in duration-500">
      {/* Academic Module Sub-Header */}
      <div className="px-8 pt-8 flex flex-col md:flex-row justify-between items-end gap-6 border-b border-white/5 pb-8 mb-4">
        <div className="flex items-center gap-6">
          <div className="w-16 h-16 rounded-[2rem] bg-brand-purple/10 border border-brand-purple/20 flex items-center justify-center text-brand-purple shadow-lg shadow-brand-purple/5">
            <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1-2.5-2.5Z"/><path d="M8 7h6"/><path d="M8 11h8"/></svg>
          </div>
          <div>
            <h2 className="text-3xl font-black italic uppercase tracking-tighter text-white">Academic Ops</h2>
            <p className="text-[10px] font-black uppercase tracking-[0.4em] text-white/30">Module: Curriculum & Hub Control</p>
          </div>
        </div>
        
        <div className="flex gap-4">
          <div className="glass px-6 py-3 rounded-2xl border border-white/5 flex flex-col items-end">
            <p className="text-[9px] font-black uppercase text-white/20 tracking-widest">Active Hubs</p>
            <p className="text-xl font-black italic text-brand-purple">{state.classrooms.length}</p>
          </div>
          <div className="glass px-6 py-3 rounded-2xl border border-white/5 flex flex-col items-end">
            <p className="text-[9px] font-black uppercase text-white/20 tracking-widest">Incoming Leads</p>
            <p className="text-xl font-black italic text-brand-coral">{state.enquiries.length}</p>
          </div>
        </div>
      </div>
      {children}
    </div>
  );
};

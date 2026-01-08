
import React from 'react';
import { useApp } from '../store/AppContext';

export const FleetLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { state } = useApp();
  
  const totalPersonnel = state.teachers.length + state.counsellors.length + state.students.length;
  const activeStudents = state.students.filter(s => s.status === 'ACTIVE').length;

  return (
    <div className="animate-in fade-in duration-500">
      {/* Fleet Module Sub-Header */}
      <div className="px-8 pt-8 flex flex-col md:flex-row justify-between items-end gap-6 border-b border-white/5 pb-8 mb-4">
        <div className="flex items-center gap-6">
          <div className="w-16 h-16 rounded-[2rem] bg-brand-pink/10 border border-brand-pink/20 flex items-center justify-center text-brand-pink shadow-lg shadow-brand-pink/5">
            <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
          </div>
          <div>
            <h2 className="text-3xl font-black italic uppercase tracking-tighter text-white">Fleet Personnel</h2>
            <p className="text-[10px] font-black uppercase tracking-[0.4em] text-white/30">Module: Personnel & Cadet Management</p>
          </div>
        </div>
        
        <div className="flex gap-4">
          <div className="glass px-6 py-3 rounded-2xl border border-white/5 flex flex-col items-end">
            <p className="text-[9px] font-black uppercase text-white/20 tracking-widest">Global Personnel</p>
            <p className="text-xl font-black italic text-brand-pink">{totalPersonnel}</p>
          </div>
          <div className="glass px-6 py-3 rounded-2xl border border-white/5 flex flex-col items-end">
            <p className="text-[9px] font-black uppercase text-white/20 tracking-widest">Active Cadets</p>
            <p className="text-xl font-black italic text-green-500">{activeStudents}</p>
          </div>
        </div>
      </div>
      {children}
    </div>
  );
};

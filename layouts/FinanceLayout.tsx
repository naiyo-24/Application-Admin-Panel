
import React from 'react';
import { useApp } from '../store/AppContext';

export const FinanceLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { state } = useApp();
  
  const totalRevenue = state.students.reduce((acc, s) => acc + s.totalPaid, 0);
  const totalPayouts = state.payouts.reduce((acc, p) => acc + p.amount, 0);

  return (
    <div className="animate-in fade-in duration-500">
      {/* Finance Module Sub-Header */}
      <div className="px-8 pt-8 flex flex-col md:flex-row justify-between items-end gap-6 border-b border-white/5 pb-8 mb-4">
        <div className="flex items-center gap-6">
          <div className="w-16 h-16 rounded-[2rem] bg-brand-coral/10 border border-brand-coral/20 flex items-center justify-center text-brand-coral shadow-lg shadow-brand-coral/5">
            <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><line x1="12" x2="12" y1="2" y2="22"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>
          </div>
          <div>
            <h2 className="text-3xl font-black italic uppercase tracking-tighter text-white">Vault Control</h2>
            <p className="text-[10px] font-black uppercase tracking-[0.4em] text-white/30">Module: Financial Clearing & Payouts</p>
          </div>
        </div>
        
        <div className="flex gap-4">
          <div className="glass px-6 py-3 rounded-2xl border border-white/5 flex flex-col items-end">
            <p className="text-[9px] font-black uppercase text-white/20 tracking-widest">Total Fleet Revenue</p>
            <p className="text-xl font-black italic text-green-500">₹{totalRevenue.toLocaleString()}</p>
          </div>
          <div className="glass px-6 py-3 rounded-2xl border border-white/5 flex flex-col items-end">
            <p className="text-[9px] font-black uppercase text-white/20 tracking-widest">Total Dispersion</p>
            <p className="text-xl font-black italic text-brand-coral">₹{totalPayouts.toLocaleString()}</p>
          </div>
        </div>
      </div>
      {children}
    </div>
  );
};

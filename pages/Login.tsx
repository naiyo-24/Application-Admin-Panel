
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../store/AppContext';
import { UserRole } from '../types';
import { AuthLayout } from '../layouts/AuthLayout';

export const Login: React.FC = () => {
  const { dispatch } = useApp();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      dispatch({
        type: 'LOGIN',
        payload: {
          id: 'admin-1',
          name: 'Supreme Admin',
          email: 'admin@vwings.com',
          role: UserRole.ADMIN,
          status: 'ACTIVE'
        }
      });
      setLoading(false);
      navigate('/');
    }, 1500);
  };

  return (
    <AuthLayout>
      <div className="glass p-10 rounded-[2.5rem] shadow-2xl border border-white/5 relative group">
        <div className="absolute inset-0 bg-gradient-to-br from-brand-pink/5 to-transparent rounded-[2.5rem] opacity-0 group-hover:opacity-100 transition-opacity"></div>
        
        <form onSubmit={handleLogin} className="space-y-6 relative">
          <div className="space-y-2">
            <label className="text-[10px] font-black uppercase tracking-widest text-white/40 ml-1">Admin Signal (Email)</label>
            <input 
              type="email" 
              required
              className="w-full bg-brand-obsidian/50 border border-white/10 px-6 py-5 rounded-2xl text-white placeholder-white/20 focus:border-brand-pink focus:ring-4 focus:ring-brand-pink/10 transition-all outline-none font-bold"
              placeholder="admin@vwings24x7.com"
            />
          </div>
          <div className="space-y-2">
            <label className="text-[10px] font-black uppercase tracking-widest text-white/40 ml-1">Secure Encryption (Password)</label>
            <input 
              type="password" 
              required
              className="w-full bg-brand-obsidian/50 border border-white/10 px-6 py-5 rounded-2xl text-white placeholder-white/20 focus:border-brand-pink focus:ring-4 focus:ring-brand-pink/10 transition-all outline-none font-bold"
              placeholder="••••••••••••"
            />
          </div>

          <div className="flex items-center justify-between text-xs px-1">
            <label className="flex items-center gap-2 cursor-pointer group/check">
              <input type="checkbox" className="w-5 h-5 rounded-lg border-2 border-white/10 bg-brand-obsidian text-brand-pink focus:ring-offset-0 focus:ring-0 checked:bg-brand-pink transition-all" />
              <span className="text-white/50 group-hover/check:text-white font-bold uppercase tracking-tighter">Stay Synchronized</span>
            </label>
            <a href="#" className="text-brand-pink font-black uppercase tracking-tighter hover:text-brand-coral transition-colors">Emergency Reset</a>
          </div>

          <button 
            disabled={loading}
            className={`w-full py-6 rounded-2xl bg-gradient-to-r from-brand-pink via-brand-purple to-brand-coral text-white font-black text-xl shadow-xl shadow-brand-pink/20 transition-all active:scale-[0.98] uppercase italic tracking-tighter ${loading ? 'opacity-70 cursor-wait' : 'hover:scale-[1.02]'}`}
          >
            {loading ? (
              <span className="flex items-center justify-center gap-3">
                <svg className="animate-spin h-6 w-6 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                Syncing Hub...
              </span>
            ) : "Take Command"}
          </button>
        </form>
      </div>
    </AuthLayout>
  );
};

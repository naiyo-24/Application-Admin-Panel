
import React from 'react';

export const AuthLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-brand-obsidian relative overflow-hidden p-6 font-['Outfit']">
      {/* Background Decorative Elements */}
      <div className="absolute top-[-10%] left-[-5%] w-[60%] h-[60%] bg-brand-purple/10 blur-[150px] rounded-full animate-pulse"></div>
      <div className="absolute bottom-[-10%] right-[-5%] w-[50%] h-[50%] bg-brand-pink/5 blur-[120px] rounded-full"></div>

      <div className="w-full max-w-md animate-in fade-in zoom-in duration-1000 relative z-10">
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-3xl bg-gradient-to-tr from-brand-pink to-brand-purple shadow-2xl shadow-brand-pink/40 mb-6 rotate-12 hover:rotate-0 transition-transform duration-500">
            <span className="text-4xl font-black italic tracking-tighter text-white">V</span>
          </div>
          <h1 className="text-4xl font-bold tracking-tight mb-3">Welcome to Wings</h1>
          <p className="text-white/40 font-medium px-4 italic uppercase tracking-widest text-[10px]">Aviation Academy Enterprise OS</p>
        </div>

        {children}

        <div className="mt-12 text-center text-[10px] font-black text-white/20 uppercase tracking-[0.4em]">
          &copy; 2025 VWings24x7 Enterprise • Core v4.0.0
        </div>
      </div>
    </div>
  );
};

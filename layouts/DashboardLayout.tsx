
import React from 'react';
import { Sidebar } from '../components/Sidebar';

export const DashboardLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <div className="flex min-h-screen bg-brand-obsidian">
      <Sidebar />
      <main className="flex-1 max-h-screen overflow-y-auto relative">
        {/* Glow Effects */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-brand-pink/5 blur-[120px] rounded-full -z-10 pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-brand-purple/5 blur-[100px] rounded-full -z-10 pointer-events-none"></div>
        
        <div className="max-w-[1600px] mx-auto">
          {children}
        </div>
      </main>
    </div>
  );
};

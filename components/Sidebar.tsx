
import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ICONS, BRAND_NAME } from '../constants';
import { useApp } from '../store/AppContext';

const SidebarItem: React.FC<{ to: string; label: string; icon: React.ReactNode }> = ({ to, label, icon }) => {
  const location = useLocation();
  const isActive = location.pathname === to;

  return (
    <Link
      to={to}
      className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group ${
        isActive 
          ? 'bg-brand-pink/20 text-brand-pink border-r-4 border-brand-pink' 
          : 'text-white/60 hover:bg-white/5 hover:text-white'
      }`}
    >
      <span className={`${isActive ? 'text-brand-pink' : 'group-hover:text-brand-coral transition-colors'}`}>
        {icon}
      </span>
      <span className="font-medium tracking-wide">{label}</span>
    </Link>
  );
};

export const Sidebar: React.FC = () => {
  const { dispatch } = useApp();

  return (
    <aside className="w-72 bg-brand-obsidian border-r border-white/5 h-screen sticky top-0 flex flex-col p-6 overflow-y-auto">
      <div className="flex items-center gap-3 mb-12 px-2">
        <div className="w-10 h-10 rounded-lg bg-gradient-to-tr from-brand-pink to-brand-purple flex items-center justify-center shadow-lg shadow-brand-pink/20">
          <span className="text-2xl font-bold italic tracking-tighter">V</span>
        </div>
        <h1 className="text-2xl font-bold tracking-tight">{BRAND_NAME}</h1>
      </div>

      <nav className="flex-1 space-y-2">
        <SidebarItem to="/" label="Dashboard" icon={<ICONS.Dashboard />} />
        
        <div className="pt-6 pb-2 px-4 text-xs font-bold text-white/30 uppercase tracking-widest">Team Management</div>
        <SidebarItem to="/counsellors" label="Counsellors" icon={<ICONS.Counsellors />} />
        <SidebarItem to="/teachers" label="Teachers" icon={<ICONS.Teachers />} />
        <SidebarItem to="/students" label="Students" icon={<ICONS.Students />} />

        <div className="pt-6 pb-2 px-4 text-xs font-bold text-white/30 uppercase tracking-widest">Academic Ops</div>
        <SidebarItem to="/enquiries" label="Admission Enquiries" icon={<ICONS.Counsellors />} />
        <SidebarItem to="/classrooms" label="Classrooms" icon={<ICONS.Classrooms />} />
        <SidebarItem to="/courses" label="Courses" icon={<ICONS.Courses />} />

        <div className="pt-6 pb-2 px-4 text-xs font-bold text-white/30 uppercase tracking-widest">Financials</div>
        <SidebarItem to="/finance/payouts" label="Salaries & Payouts" icon={<ICONS.Finance />} />
        <SidebarItem to="/finance/fees" label="Student Fees" icon={<ICONS.Finance />} />

        <div className="pt-6 pb-2 px-4 text-xs font-bold text-white/30 uppercase tracking-widest">System</div>
        <SidebarItem to="/notifications" label="Notifications" icon={<ICONS.Notifications />} />
        <SidebarItem to="/settings" label="Settings" icon={<ICONS.Settings />} />
      </nav>

      <div className="mt-12 pt-6 border-t border-white/5">
        <button 
          onClick={() => dispatch({ type: 'LOGOUT' })}
          className="flex items-center gap-3 w-full px-4 py-3 rounded-xl text-brand-red hover:bg-brand-red/10 transition-all group"
        >
          <ICONS.Logout />
          <span className="font-semibold">Sign Out</span>
        </button>
      </div>
    </aside>
  );
};


import React from 'react';

interface StatsCardProps {
  title: string;
  value: string | number;
  trend?: string;
  isPositive?: boolean;
  icon: React.ReactNode;
}

export const StatsCard: React.FC<StatsCardProps> = ({ title, value, trend, isPositive, icon }) => {
  return (
    <div className="glass p-6 rounded-3xl group hover:shadow-2xl hover:shadow-brand-pink/5 transition-all duration-300">
      <div className="flex justify-between items-start mb-4">
        <div className="p-3 rounded-2xl bg-white/5 text-brand-pink group-hover:scale-110 transition-transform duration-500">
          {icon}
        </div>
        {trend && (
          <span className={`text-xs font-bold px-2 py-1 rounded-full ${isPositive ? 'bg-green-500/10 text-green-500' : 'bg-brand-red/10 text-brand-red'}`}>
            {isPositive ? '↑' : '↓'} {trend}
          </span>
        )}
      </div>
      <div>
        <p className="text-white/50 text-sm font-medium mb-1 tracking-wide">{title}</p>
        <h3 className="text-3xl font-bold tracking-tight">{value}</h3>
      </div>
    </div>
  );
};

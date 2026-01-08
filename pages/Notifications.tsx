
import React, { useState } from 'react';
import { useApp } from '../store/AppContext';
import { UserRole } from '../types';

export const Notifications: React.FC = () => {
  const { state, dispatch } = useApp();
  const [title, setTitle] = useState('');
  const [msg, setMsg] = useState('');
  const [target, setTarget] = useState<UserRole | 'ALL'>('ALL');

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    dispatch({
      type: 'SEND_NOTIFICATION',
      payload: {
        id: Math.random().toString(),
        title,
        message: msg,
        targetRole: target,
        timestamp: new Date().toISOString(),
        sentBy: 'Admin Hub'
      }
    });
    setTitle('');
    setMsg('');
    alert('Broadcast Sent!');
  };

  return (
    <div className="p-8 space-y-8 animate-in slide-in-from-bottom-4 duration-500">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-4xl font-bold tracking-tight">Signal Broadcast</h2>
          <p className="text-white/50">Send critical alerts and announcements across the platform.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        <div className="lg:col-span-2 space-y-8">
          <div className="glass p-10 rounded-[2.5rem] border border-white/5">
             <h3 className="text-xl font-bold mb-8">Compose Message</h3>
             <form onSubmit={handleSend} className="space-y-6">
                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-white/40 ml-1">Audience</label>
                    <select 
                      className="w-full bg-brand-obsidian/50 border border-white/10 px-6 py-4 rounded-2xl outline-none focus:border-brand-pink appearance-none cursor-pointer"
                      value={target}
                      onChange={e => setTarget(e.target.value as any)}
                    >
                      <option value="ALL">All Network</option>
                      <option value={UserRole.STUDENT}>Students Only</option>
                      <option value={UserRole.TEACHER}>Teachers Only</option>
                      <option value={UserRole.COUNSELLOR}>Counsellors Only</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-white/40 ml-1">Priority</label>
                    <select className="w-full bg-brand-obsidian/50 border border-white/10 px-6 py-4 rounded-2xl outline-none focus:border-brand-pink appearance-none cursor-pointer">
                      <option>Normal Signal</option>
                      <option>Critical Override</option>
                      <option>Marketing Push</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-2">
                   <label className="text-[10px] font-black uppercase tracking-widest text-white/40 ml-1">Heading</label>
                   <input 
                     required type="text" value={title}
                     className="w-full bg-brand-obsidian/50 border border-white/10 px-6 py-4 rounded-2xl outline-none focus:border-brand-pink"
                     placeholder="e.g. Schedule Update for Aviation A1"
                     onChange={e => setTitle(e.target.value)}
                   />
                </div>

                <div className="space-y-2">
                   <label className="text-[10px] font-black uppercase tracking-widest text-white/40 ml-1">Content Body</label>
                   <textarea 
                     required rows={5} value={msg}
                     className="w-full bg-brand-obsidian/50 border border-white/10 px-6 py-4 rounded-2xl outline-none focus:border-brand-pink resize-none"
                     placeholder="Details of your announcement..."
                     onChange={e => setMsg(e.target.value)}
                   ></textarea>
                </div>

                <button type="submit" className="w-full py-5 rounded-2xl bg-gradient-to-r from-brand-pink via-brand-purple to-brand-coral text-white font-bold text-lg shadow-xl shadow-brand-pink/20 transition-all hover:scale-[1.01] active:scale-95">Dispatch Signals</button>
             </form>
          </div>
        </div>

        <div className="space-y-6">
           <h3 className="text-xl font-bold px-2">Broadcast History</h3>
           <div className="space-y-4 overflow-y-auto max-h-[600px] pr-2">
              {state.notifications.map(n => (
                <div key={n.id} className="glass p-6 rounded-2xl border border-white/5 flex gap-4">
                  <div className={`w-2 h-2 rounded-full shrink-0 mt-2 ${n.targetRole === 'ALL' ? 'bg-brand-pink' : 'bg-blue-400'}`}></div>
                  <div>
                    <p className="font-bold leading-tight">{n.title}</p>
                    <p className="text-xs text-white/40 mt-1">{n.targetRole === 'ALL' ? 'Global Broadcast' : `Segment: ${n.targetRole}`}</p>
                    <p className="text-[10px] text-white/20 mt-4 uppercase font-black">{new Date(n.timestamp).toLocaleTimeString()}</p>
                  </div>
                </div>
              ))}
              {state.notifications.length === 0 && (
                <div className="text-center py-20 border-2 border-dashed border-white/5 rounded-[2rem] text-white/20">Zero historical signals</div>
              )}
           </div>
        </div>
      </div>
    </div>
  );
};


import React, { useState, useMemo } from 'react';
import { useApp } from '../store/AppContext';
import { Enquiry, EnquiryStatus } from '../types';

export const Enquiries: React.FC = () => {
  const { state, dispatch } = useApp();
  const [searchTerm, setSearchTerm] = useState('');
  const [phoneTerm, setPhoneTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<EnquiryStatus | 'ALL'>('ALL');
  const [viewingEnquiry, setViewingEnquiry] = useState<Enquiry | null>(null);

  const handleStatusChange = (id: string, status: EnquiryStatus) => {
    dispatch({ type: 'UPDATE_ENQUIRY', payload: { id, status } });
  };

  const filteredEnquiries = useMemo(() => {
    return state.enquiries.filter(e => {
      const matchesSearch = e.studentName.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesPhone = e.phone.includes(phoneTerm);
      const matchesStatus = statusFilter === 'ALL' || e.status === statusFilter;
      return matchesSearch && matchesPhone && matchesStatus;
    });
  }, [state.enquiries, searchTerm, phoneTerm, statusFilter]);

  return (
    <div className="p-8 space-y-8 animate-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
          <h2 className="text-4xl font-bold tracking-tight">Leads & Enquiries</h2>
          <p className="text-white/50">Tracking incoming student interest and aviation admission eligibility.</p>
        </div>
        <div className="flex gap-4">
          <div className="glass px-6 py-3 rounded-2xl flex items-center gap-2 border border-brand-pink/20">
            <span className="w-2 h-2 bg-brand-pink rounded-full animate-pulse"></span>
            <span className="text-xs font-black uppercase tracking-widest text-brand-pink">{state.enquiries.filter(e => e.status === EnquiryStatus.NEW).length} Pending Leads</span>
          </div>
        </div>
      </div>

      {/* Control Hub: Search & Filters */}
      <div className="glass p-8 rounded-[2.5rem] flex flex-wrap gap-6 items-end border border-white/5 shadow-2xl">
        <div className="flex-1 min-w-[250px] space-y-2">
          <label className="text-[10px] font-black uppercase tracking-[0.3em] text-white/30 ml-1">Student Name</label>
          <div className="relative">
            <input 
              type="text" 
              placeholder="Search leads..." 
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
              className="w-full bg-brand-obsidian/50 border border-white/10 rounded-2xl px-12 py-4 focus:border-brand-pink outline-none transition-all font-bold"
            />
            <svg className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
          </div>
        </div>

        <div className="flex-1 min-w-[200px] space-y-2">
          <label className="text-[10px] font-black uppercase tracking-[0.3em] text-white/30 ml-1">Phone Search</label>
          <input 
            type="text" 
            placeholder="Search number..." 
            value={phoneTerm}
            onChange={e => setPhoneTerm(e.target.value)}
            className="w-full bg-brand-obsidian/50 border border-white/10 rounded-2xl px-8 py-4 focus:border-brand-pink outline-none transition-all font-bold"
          />
        </div>
        
        <div className="flex gap-2 p-1 bg-brand-obsidian/50 border border-white/10 rounded-[1.5rem]">
          {[
            { id: 'ALL', label: 'All Signals' },
            { id: EnquiryStatus.NEW, label: 'Pending' },
            { id: EnquiryStatus.FOLLOW_UP, label: 'Follow-up' },
            { id: EnquiryStatus.CONVERTED, label: 'Converted' },
          ].map(opt => (
            <button
              key={opt.id}
              onClick={() => setStatusFilter(opt.id as any)}
              className={`px-6 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all ${
                statusFilter === opt.id 
                  ? 'bg-brand-pink text-white shadow-lg shadow-brand-pink/20' 
                  : 'text-white/40 hover:text-white hover:bg-white/5'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      <div className="glass rounded-[2rem] overflow-hidden shadow-2xl">
        <table className="w-full text-left">
          <thead>
            <tr className="bg-white/5 border-b border-white/5 text-white/40 text-[10px] uppercase tracking-widest font-black">
              <th className="px-8 py-6">Lead Identity</th>
              <th className="px-8 py-6">Contact Details</th>
              <th className="px-8 py-6">Assigned Counsellor</th>
              <th className="px-8 py-6">Target Course</th>
              <th className="px-8 py-6">Admission Status</th>
              <th className="px-8 py-6 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {filteredEnquiries.map((e) => {
              const counsellor = state.counsellors.find(c => c.id === e.counsellorId);
              {/* Fix property access on Course interface */}
              const course = state.courses.find(crs => crs.course_id === e.courseId);
              return (
                <tr key={e.id} className="hover:bg-white/5 transition-all group">
                  <td className="px-8 py-6">
                    <div>
                      <p className="font-bold text-lg group-hover:text-brand-pink transition-colors">{e.studentName}</p>
                      <p className="text-xs text-white/30 uppercase tracking-widest font-black">{e.date}</p>
                    </div>
                  </td>
                  <td className="px-8 py-6">
                    <p className="font-medium text-sm">{e.phone}</p>
                    <p className="text-[10px] text-white/30">{e.email}</p>
                  </td>
                  <td className="px-8 py-6">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-brand-purple/20 flex items-center justify-center text-[10px] font-black border border-brand-pink/20">
                        {counsellor?.name.charAt(0)}
                      </div>
                      <span className="text-sm font-bold text-white/60">{counsellor?.name}</span>
                    </div>
                  </td>
                  <td className="px-8 py-6">
                    {/* Fix property access on Course interface */}
                    <span className="text-xs font-black uppercase text-brand-pink tracking-widest">
                      {course?.course_name || 'Aviation Core'}
                    </span>
                  </td>
                  <td className="px-8 py-6">
                    <select 
                      value={e.status}
                      onChange={(ev) => handleStatusChange(e.id, ev.target.value as EnquiryStatus)}
                      className={`text-[10px] font-black uppercase tracking-widest border px-3 py-1.5 rounded-lg outline-none cursor-pointer appearance-none text-center ${
                        e.status === EnquiryStatus.NEW ? 'bg-blue-500/10 text-blue-500 border-blue-500/20' :
                        e.status === EnquiryStatus.FOLLOW_UP ? 'bg-brand-coral/10 text-brand-coral border-brand-coral/20' :
                        e.status === EnquiryStatus.CONVERTED ? 'bg-green-500/10 text-green-500 border-green-500/20' :
                        'bg-brand-red/10 text-brand-red border-brand-red/20'
                      }`}
                    >
                      <option value={EnquiryStatus.NEW} className="bg-brand-obsidian">NEW</option>
                      <option value={EnquiryStatus.FOLLOW_UP} className="bg-brand-obsidian">FOLLOW UP</option>
                      <option value={EnquiryStatus.CONVERTED} className="bg-brand-obsidian">CONVERTED</option>
                      <option value={EnquiryStatus.REJECTED} className="bg-brand-obsidian">REJECTED</option>
                    </select>
                  </td>
                  <td className="px-8 py-6 text-right">
                    <button 
                      onClick={() => setViewingEnquiry(e)}
                      className="text-white/40 hover:text-white transition-colors p-2.5 rounded-xl hover:bg-white/10 border border-transparent hover:border-white/10"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>
                    </button>
                  </td>
                </tr>
              );
            })}
            {filteredEnquiries.length === 0 && (
              <tr>
                <td colSpan={6} className="py-20 text-center text-white/20 font-bold italic">Zero leads matching current telemetry data.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Detail View Modal: Aviation Admission Criteria */}
      {viewingEnquiry && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center bg-brand-obsidian/95 backdrop-blur-3xl p-4 md:p-16">
          <div className="glass w-full max-w-5xl rounded-[3.5rem] shadow-2xl relative animate-in zoom-in-95 duration-500 overflow-hidden max-h-full flex flex-col border border-white/10">
             
             <div className="h-48 bg-gradient-to-r from-brand-purple via-brand-pink to-brand-coral relative shrink-0 flex items-center px-12 md:px-20 overflow-hidden">
                <div className="absolute top-0 right-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10"></div>
                <button 
                  onClick={() => setViewingEnquiry(null)}
                  className="absolute top-8 right-8 w-12 h-12 rounded-full bg-brand-obsidian/40 flex items-center justify-center text-white hover:bg-brand-obsidian transition-all border border-white/10"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
                </button>

                <div className="relative z-10 w-full">
                  <h3 className="text-4xl md:text-5xl font-black italic tracking-tighter text-white uppercase">
                    Lead: {viewingEnquiry.studentName}
                  </h3>
                  <div className="flex items-center gap-4 mt-4">
                    <span className="bg-brand-obsidian/40 backdrop-blur-md px-4 py-1 rounded-full font-black text-[10px] uppercase tracking-[0.2em] text-white border border-white/20">
                      LEAD ID: {viewingEnquiry.id.toUpperCase()}
                    </span>
                    <span className="bg-white/20 backdrop-blur-md px-4 py-1 rounded-full font-black text-[10px] uppercase tracking-[0.2em] text-white border border-white/20">
                      STATUS: {viewingEnquiry.status}
                    </span>
                  </div>
                </div>
             </div>
             
             <div className="px-12 md:px-20 pb-20 overflow-y-auto relative flex-1">
               <div className="relative -mt-10 mb-16 z-[50]">
                 <div className="glass p-10 rounded-[2.5rem] bg-brand-dark/40 border border-white/10 shadow-2xl">
                    <div className="flex items-center gap-4 border-b border-brand-pink pb-4 mb-10">
                       <h4 className="text-xl font-black uppercase tracking-widest text-brand-pink">Aviation Admission Criteria</h4>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-x-12 gap-y-12">
                       <div className="space-y-2">
                         <p className="text-[10px] font-black uppercase tracking-[0.3em] text-white/20">Interested Course</p>
                         <p className="text-2xl font-bold text-white/90">
                           {/* Fix property access on Course interface */}
                           {state.courses.find(c => c.course_id === viewingEnquiry.courseId)?.course_name || 'Not Specified'}
                         </p>
                       </div>
                       <div className="space-y-2">
                         <p className="text-[10px] font-black uppercase tracking-[0.3em] text-white/20">Latest Qualification</p>
                         <p className="text-2xl font-bold text-white/90">{viewingEnquiry.qualification}</p>
                       </div>
                       <div className="space-y-2">
                         <p className="text-[10px] font-black uppercase tracking-[0.3em] text-white/20">Current Age</p>
                         <p className="text-2xl font-bold text-white/90">{viewingEnquiry.age} Standard Years</p>
                       </div>
                       <div className="space-y-2">
                         <p className="text-[10px] font-black uppercase tracking-[0.3em] text-white/20">Height Parameter</p>
                         <p className="text-2xl font-bold text-white/90">{viewingEnquiry.height || 'Pending Check'}</p>
                       </div>
                       <div className="space-y-2">
                         <p className="text-[10px] font-black uppercase tracking-[0.3em] text-white/20">Weight Parameter</p>
                         <p className="text-2xl font-bold text-white/90">{viewingEnquiry.weight || 'Pending Check'}</p>
                       </div>
                       <div className="space-y-2">
                         <p className="text-[10px] font-black uppercase tracking-[0.3em] text-white/20">Gender Identity</p>
                         <p className="text-2xl font-bold text-white/90">{viewingEnquiry.gender}</p>
                       </div>
                       <div className="space-y-2">
                         <p className="text-[10px] font-black uppercase tracking-[0.3em] text-white/20">Signal Origin (City)</p>
                         <p className="text-2xl font-bold text-white/90">{viewingEnquiry.city}</p>
                       </div>
                       <div className="space-y-2">
                         <p className="text-[10px] font-black uppercase tracking-[0.3em] text-white/20">Contact Frequency</p>
                         <p className="text-2xl font-bold text-white/90">{viewingEnquiry.phone}</p>
                       </div>
                    </div>
                 </div>

                 <div className="mt-12 space-y-8">
                   <div className="glass p-10 rounded-[2.5rem] border border-white/5">
                      <h4 className="text-xs font-black uppercase tracking-[0.3em] text-white/20 mb-6">Counsellor Interaction Log</h4>
                      <p className="text-xl text-white/70 italic leading-relaxed">
                        "{viewingEnquiry.notes}"
                      </p>
                      <div className="mt-8 pt-8 border-t border-white/5 flex items-center justify-between">
                        <div className="flex items-center gap-4">
                          <div className="w-12 h-12 rounded-2xl bg-brand-purple flex items-center justify-center font-black">
                            {state.counsellors.find(c => c.id === viewingEnquiry.counsellorId)?.name.charAt(0)}
                          </div>
                          <div>
                            <p className="text-sm font-bold">{state.counsellors.find(c => c.id === viewingEnquiry.counsellorId)?.name}</p>
                            <p className="text-[10px] uppercase text-white/30 font-black">Assigned Handler</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-sm font-bold text-white/40">{new Date(viewingEnquiry.date).toLocaleDateString()}</p>
                          <p className="text-[10px] uppercase text-white/20 font-black">Original Entry</p>
                        </div>
                      </div>
                   </div>

                   <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <button 
                        onClick={() => { handleStatusChange(viewingEnquiry.id, EnquiryStatus.CONVERTED); setViewingEnquiry(null); }}
                        className="w-full py-6 rounded-[2rem] bg-green-500/20 border-2 border-green-500/30 text-green-500 font-black text-xl hover:bg-green-500/30 transition-all uppercase italic tracking-tighter"
                      >
                        APPROVE ADMISSION
                      </button>
                      <button 
                        onClick={() => { handleStatusChange(viewingEnquiry.id, EnquiryStatus.FOLLOW_UP); setViewingEnquiry(null); }}
                        className="w-full py-6 rounded-[2rem] bg-brand-pink/20 border-2 border-brand-pink/30 text-brand-pink font-black text-xl hover:bg-brand-pink/30 transition-all uppercase italic tracking-tighter"
                      >
                        SCHEDULE RE-SIGNAL (FOLLOW-UP)
                      </button>
                   </div>
                 </div>
               </div>
             </div>
          </div>
        </div>
      )}
    </div>
  );
};

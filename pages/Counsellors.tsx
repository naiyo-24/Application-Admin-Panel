
import React, { useState } from 'react';
import { useApp } from '../store/AppContext';
import { UserRole, Counsellor, BankDetails } from '../types';

export const Counsellors: React.FC = () => {
  const { state, dispatch } = useApp();
  const [showModal, setShowModal] = useState(false);
  const [editingCounsellor, setEditingCounsellor] = useState<Counsellor | null>(null);
  const [viewingCounsellor, setViewingCounsellor] = useState<Counsellor | null>(null);

  const initialFormData = {
    name: '', email: '', phone: '', salary: 25000, commission: 5, 
    qualification: '', experience: '', address: '',
    accountNumber: '', ifsc: '', accountName: '', bankName: '', branchName: ''
  };

  const [formData, setFormData] = useState(initialFormData);

  const openOnboard = () => {
    setEditingCounsellor(null);
    setFormData(initialFormData);
    setShowModal(true);
  };

  const openEdit = (c: Counsellor) => {
    setEditingCounsellor(c);
    setFormData({
      name: c.name,
      email: c.email,
      phone: c.phone,
      salary: c.fixedSalary,
      commission: c.commissionRate,
      qualification: c.qualification,
      experience: c.experience,
      address: c.address || '',
      accountNumber: c.bankDetails.accountNumber,
      ifsc: c.bankDetails.ifsc,
      accountName: c.bankDetails.accountName,
      bankName: c.bankDetails.bankName,
      branchName: c.bankDetails.branchName
    });
    setShowModal(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    
    const bankDetails: BankDetails = {
      accountNumber: formData.accountNumber,
      ifsc: formData.ifsc,
      accountName: formData.accountName,
      bankName: formData.bankName,
      branchName: formData.branchName
    };

    if (editingCounsellor) {
      const updatedC: Counsellor = {
        ...editingCounsellor,
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        fixedSalary: formData.salary,
        commissionRate: formData.commission,
        qualification: formData.qualification,
        experience: formData.experience,
        address: formData.address,
        bankDetails
      };
      dispatch({ type: 'UPDATE_COUNSELLOR', payload: updatedC });
    } else {
      const newC: Counsellor = {
        id: Math.random().toString(36).substr(2, 9),
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        role: UserRole.COUNSELLOR,
        status: 'ACTIVE',
        admissionCode: `VW-C-${Math.floor(1000 + Math.random() * 9000)}`,
        totalEnquiries: 0,
        conversions: 0,
        fixedSalary: formData.salary,
        commissionRate: formData.commission,
        qualification: formData.qualification,
        experience: formData.experience,
        joinDate: new Date().toISOString().split('T')[0],
        address: formData.address,
        bankDetails
      };
      dispatch({ type: 'ADD_COUNSELLOR', payload: newC });
    }
    setShowModal(false);
  };

  const terminateCounsellor = (id: string) => {
    if (confirm('Are you sure you want to terminate this counsellor? This action will restrict their access to the Student & Admission apps.')) {
      dispatch({ type: 'TERMINATE_COUNSELLOR', payload: id });
    }
  };

  return (
    <div className="p-8 space-y-8 animate-in slide-in-from-bottom-4 duration-500">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-4xl font-bold tracking-tight">Admission Counsellors</h2>
          <p className="text-white/50">Manage onboarding, detailed profiles, and performance of your sales team.</p>
        </div>
        <button 
          onClick={openOnboard}
          className="px-6 py-3 rounded-2xl bg-brand-pink text-white font-bold shadow-lg shadow-brand-pink/20 hover:scale-105 transition-all"
        >
          Onboard New Counsellor
        </button>
      </div>

      <div className="grid grid-cols-1 gap-6">
        <div className="glass rounded-[2rem] overflow-hidden">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-white/5 border-b border-white/5 text-white/40 text-xs uppercase tracking-widest">
                <th className="px-8 py-5 font-black">Counsellor Profile</th>
                <th className="px-8 py-5 font-black">Admission Code</th>
                <th className="px-8 py-5 font-black">Contact</th>
                <th className="px-8 py-5 font-black">Performance</th>
                <th className="px-8 py-5 font-black">Package</th>
                <th className="px-8 py-5 text-right font-black">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {state.counsellors.map((c) => (
                <tr key={c.id} className={`transition-all group ${c.status === 'TERMINATED' ? 'opacity-50 grayscale' : 'hover:bg-white/5'}`}>
                  <td className="px-8 py-6">
                    <div className="flex items-center gap-4">
                      <div className="relative">
                         <img src={`https://picsum.photos/seed/${c.id}/100`} className="w-12 h-12 rounded-2xl object-cover border border-white/10" />
                         {c.status === 'TERMINATED' && (
                           <div className="absolute inset-0 bg-red-600/40 rounded-2xl flex items-center justify-center">
                             <span className="text-[8px] font-black text-white uppercase tracking-tighter">TERM</span>
                           </div>
                         )}
                      </div>
                      <div>
                        <p className="font-bold text-lg leading-tight">{c.name}</p>
                        <p className="text-xs text-white/40">{c.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-8 py-6">
                    <span className="mono bg-brand-purple/40 text-brand-pink px-3 py-1.5 rounded-lg border border-brand-pink/20 font-bold">
                      {c.admissionCode}
                    </span>
                  </td>
                  <td className="px-8 py-6">
                    <p className="text-sm font-medium">{c.phone}</p>
                    <p className="text-[10px] text-white/30 uppercase tracking-widest font-bold">Official Line</p>
                  </td>
                  <td className="px-8 py-6">
                    <div className="w-32">
                      <div className="flex justify-between text-[10px] mb-1 font-black text-white/40">
                         <span>{c.conversions} / {c.totalEnquiries}</span>
                         <span>{((c.conversions / (c.totalEnquiries || 1)) * 100).toFixed(0)}%</span>
                      </div>
                      <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-gradient-to-r from-brand-pink to-brand-purple" 
                          style={{ width: `${(c.conversions / (c.totalEnquiries || 1)) * 100}%` }}
                        />
                      </div>
                    </div>
                  </td>
                  <td className="px-8 py-6">
                    <p className="font-bold">₹{c.fixedSalary.toLocaleString()}</p>
                    <p className="text-xs text-brand-coral font-bold">+{c.commissionRate}% Commission</p>
                  </td>
                  <td className="px-8 py-6 text-right">
                    <div className="flex justify-end gap-2">
                      <button 
                        onClick={() => setViewingCounsellor(c)}
                        title="View Full Details"
                        className="text-white/40 hover:text-white transition-colors p-2 rounded-xl hover:bg-white/10"
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>
                      </button>
                      <button 
                        onClick={() => openEdit(c)}
                        disabled={c.status === 'TERMINATED'}
                        className="text-white/40 hover:text-brand-pink transition-colors p-2 rounded-xl hover:bg-white/10 disabled:hidden"
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>
                      </button>
                      <button 
                        onClick={() => terminateCounsellor(c.id)}
                        disabled={c.status === 'TERMINATED'}
                        className="text-white/40 hover:text-brand-red transition-colors p-2 rounded-xl hover:bg-white/10 disabled:hidden"
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Full-Screen Onboard / Edit Modal */}
      {showModal && (
        <div className="fixed inset-0 z-[100] flex flex-col bg-brand-obsidian animate-in fade-in duration-300 overflow-hidden">
          <header className="flex justify-between items-center px-16 py-10 border-b border-white/5 bg-brand-obsidian shrink-0">
            <div>
              <h3 className="text-5xl font-black tracking-tight text-white mb-2 italic">
                {editingCounsellor ? 'MOD PROFILE' : 'ELITE ONBOARDING'}
              </h3>
              <p className="text-white/30 font-bold uppercase tracking-[0.3em] text-xs">Access Level: Secure Administrator</p>
            </div>
            <button 
              onClick={() => setShowModal(false)}
              className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center text-white/50 hover:text-white hover:bg-white/10 transition-all border border-white/10"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
            </button>
          </header>

          <form onSubmit={handleSave} className="flex-1 overflow-y-auto px-16 py-16 scroll-smooth">
            <div className="max-w-[1600px] mx-auto grid grid-cols-1 lg:grid-cols-3 gap-20">
              
              {/* Column 1: Core ID */}
              <div className="space-y-10">
                <div className="flex items-center gap-4 border-b border-brand-pink/30 pb-4">
                  <span className="text-3xl font-black italic text-brand-pink opacity-30">01</span>
                  <h4 className="text-xl font-bold uppercase tracking-widest text-brand-pink">Identity Hub</h4>
                </div>
                <div className="space-y-6">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-white/40 uppercase tracking-[0.3em] ml-1">Legal Designation</label>
                    <input type="text" required value={formData.name} className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-5 focus:border-brand-pink outline-none transition-all text-xl font-bold" placeholder="Full Name" onChange={e => setFormData({...formData, name: e.target.value})} />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-white/40 uppercase tracking-[0.3em] ml-1">Comms Email</label>
                    <input type="email" required value={formData.email} className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-5 focus:border-brand-pink outline-none transition-all text-xl font-bold" placeholder="name@vwings.com" onChange={e => setFormData({...formData, email: e.target.value})} />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-white/40 uppercase tracking-[0.3em] ml-1">Secure Phone</label>
                    <input type="text" required value={formData.phone} className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-5 focus:border-brand-pink outline-none transition-all text-xl font-bold" placeholder="+91 XXXXX XXXXX" onChange={e => setFormData({...formData, phone: e.target.value})} />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-white/40 uppercase tracking-[0.3em] ml-1">Verified Address</label>
                    <textarea rows={4} value={formData.address} className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-5 focus:border-brand-pink outline-none transition-all text-xl font-bold resize-none" placeholder="Location details..." onChange={e => setFormData({...formData, address: e.target.value})}></textarea>
                  </div>
                </div>
              </div>

              {/* Column 2: Credentials */}
              <div className="space-y-10">
                <div className="flex items-center gap-4 border-b border-brand-purple/30 pb-4">
                  <span className="text-3xl font-black italic text-brand-purple opacity-30">02</span>
                  <h4 className="text-xl font-bold uppercase tracking-widest text-brand-purple">Qualifications</h4>
                </div>
                <div className="space-y-6">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-white/40 uppercase tracking-[0.3em] ml-1">Professional Degree</label>
                    <input type="text" required value={formData.qualification} className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-5 focus:border-brand-purple outline-none transition-all text-xl font-bold" placeholder="e.g. MBA Aviation" onChange={e => setFormData({...formData, qualification: e.target.value})} />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-white/40 uppercase tracking-[0.3em] ml-1">Industry Standing</label>
                    <input type="text" required value={formData.experience} className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-5 focus:border-brand-purple outline-none transition-all text-xl font-bold" placeholder="e.g. 5 Years Exp" onChange={e => setFormData({...formData, experience: e.target.value})} />
                  </div>
                  <div className="grid grid-cols-1 gap-8 pt-4">
                    <div className="space-y-2">
                      <label className="text-[10px] font-black text-white/40 uppercase tracking-[0.3em] ml-1">Base Retainer (₹)</label>
                      <input type="number" required value={formData.salary} className="w-full bg-brand-obsidian/50 border-2 border-brand-purple/20 rounded-2xl px-8 py-6 focus:border-brand-purple outline-none transition-all font-black text-3xl" onChange={e => setFormData({...formData, salary: parseInt(e.target.value)})} />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-black text-white/40 uppercase tracking-[0.3em] ml-1">Incentive Ratio (%)</label>
                      <input type="number" required value={formData.commission} className="w-full bg-brand-obsidian/50 border-2 border-brand-coral/20 rounded-2xl px-8 py-6 focus:border-brand-coral outline-none transition-all font-black text-3xl" onChange={e => setFormData({...formData, commission: parseInt(e.target.value)})} />
                    </div>
                  </div>
                </div>
              </div>

              {/* Column 3: Settlements */}
              <div className="space-y-10">
                <div className="flex items-center gap-4 border-b border-blue-500/30 pb-4">
                  <span className="text-3xl font-black italic text-blue-500 opacity-30">03</span>
                  <h4 className="text-xl font-bold uppercase tracking-widest text-blue-500">Finance Vault</h4>
                </div>
                <div className="space-y-6">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-white/40 uppercase tracking-[0.3em] ml-1">Vault Holder Name</label>
                    <input type="text" required value={formData.accountName} className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-5 focus:border-blue-500 outline-none transition-all text-xl font-bold" placeholder="Full Bank Name" onChange={e => setFormData({...formData, accountName: e.target.value})} />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-white/40 uppercase tracking-[0.3em] ml-1">Bank Institution</label>
                    <input type="text" required value={formData.bankName} className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-5 focus:border-blue-500 outline-none transition-all text-xl font-bold" placeholder="Bank Name" onChange={e => setFormData({...formData, bankName: e.target.value})} />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-white/40 uppercase tracking-[0.3em] ml-1">Branch Hub</label>
                    <input type="text" required value={formData.branchName} className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-5 focus:border-blue-500 outline-none transition-all text-xl font-bold" placeholder="Branch City" onChange={e => setFormData({...formData, branchName: e.target.value})} />
                  </div>
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <label className="text-[10px] font-black text-white/40 uppercase tracking-[0.3em] ml-1">Vault ID (Acc #)</label>
                      <input type="text" required value={formData.accountNumber} className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-5 focus:border-blue-500 outline-none transition-all font-mono text-xl" placeholder="000000000000" onChange={e => setFormData({...formData, accountNumber: e.target.value})} />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-black text-white/40 uppercase tracking-[0.3em] ml-1">Global Router (IFSC)</label>
                      <input type="text" required value={formData.ifsc} className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-5 focus:border-blue-500 outline-none transition-all font-mono text-xl uppercase" placeholder="IFSCCODE001" onChange={e => setFormData({...formData, ifsc: e.target.value.toUpperCase()})} />
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="max-w-[1600px] mx-auto mt-24 pb-32">
              <button type="submit" className="w-full py-8 rounded-[3rem] bg-gradient-to-r from-brand-pink via-brand-purple to-brand-coral text-white font-black text-3xl shadow-2xl transition-all hover:scale-[1.01] active:scale-95 italic uppercase tracking-tighter">
                {editingCounsellor ? 'Finalize Data Mods' : 'Deploy New Personnel Hub'}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Enhanced View Modal */}
      {viewingCounsellor && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center bg-brand-obsidian/90 backdrop-blur-3xl p-4 md:p-12">
          <div className="glass w-full max-w-6xl rounded-[3.5rem] shadow-[0_50px_100px_-20px_rgba(0,0,0,1)] relative animate-in zoom-in-95 duration-500 overflow-hidden max-h-full flex flex-col border border-white/10">
             
             {/* Smaller, Refined Header */}
             <div className="h-56 bg-gradient-to-r from-brand-purple via-brand-pink to-brand-coral relative shrink-0 flex items-center px-12 md:px-20 overflow-hidden">
                <div className="absolute top-0 right-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10"></div>
                
                <button 
                  onClick={() => setViewingCounsellor(null)}
                  className="absolute top-8 right-8 w-12 h-12 rounded-full bg-brand-obsidian/40 flex items-center justify-center text-white hover:bg-brand-obsidian transition-all z-[210] border border-white/10"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
                </button>

                <div className="relative z-10 w-full">
                  <h3 className="text-4xl md:text-6xl font-black italic tracking-tighter text-white drop-shadow-[0_8px_8px_rgba(0,0,0,0.5)] leading-tight select-none uppercase">
                    {viewingCounsellor.name}
                  </h3>
                  <div className="flex items-center gap-3 mt-4">
                    <span className="bg-brand-obsidian/40 backdrop-blur-md px-4 py-1.5 rounded-full font-black text-[10px] uppercase tracking-[0.2em] text-white border border-white/20">
                      {viewingCounsellor.role}
                    </span>
                    <span className="bg-white/20 backdrop-blur-md px-4 py-1.5 rounded-full font-black text-[10px] uppercase tracking-[0.2em] text-white border border-white/20">
                      CODE: {viewingCounsellor.admissionCode}
                    </span>
                  </div>
                </div>
             </div>
             
             <div className="px-12 md:px-20 pb-20 overflow-y-auto overflow-x-hidden relative flex-1">
               <div className="relative -mt-20 flex flex-col md:flex-row items-start md:items-end justify-between mb-12 z-[50]">
                 {/* Profile Photo - Forced Front Stacking */}
                 <div className="relative group z-[60]">
                    <img src={`https://picsum.photos/seed/${viewingCounsellor.id}/300`} className="w-40 h-40 md:w-48 md:h-48 rounded-[3rem] border-[8px] border-brand-obsidian object-cover shadow-2xl transition-transform group-hover:scale-105 duration-500 bg-brand-dark" />
                    <div className="absolute -bottom-2 -right-2 w-12 h-12 bg-green-500 rounded-2xl flex items-center justify-center border-4 border-brand-obsidian shadow-xl">
                      <svg className="text-white" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4"><polyline points="20 6 9 17 4 12"/></svg>
                    </div>
                 </div>

                 <div className="flex flex-wrap gap-4 mt-6 md:mt-0 md:pb-2">
                    <div className="glass px-10 py-5 rounded-[1.5rem] text-center border border-white/10">
                       <p className="text-[10px] font-black uppercase tracking-[0.3em] text-white/30 mb-1">Conversion</p>
                       <p className="text-4xl font-black italic text-brand-pink leading-none">
                         {((viewingCounsellor.conversions / (viewingCounsellor.totalEnquiries || 1)) * 100).toFixed(1)}%
                       </p>
                    </div>
                    <div className="glass px-10 py-5 rounded-[1.5rem] text-center border border-white/10">
                       <p className="text-[10px] font-black uppercase tracking-[0.3em] text-white/30 mb-1">Leads</p>
                       <p className="text-4xl font-black italic text-brand-coral leading-none">
                         {viewingCounsellor.totalEnquiries}
                       </p>
                    </div>
                 </div>
               </div>

               <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
                 <div className="col-span-1 md:col-span-7 space-y-10">
                   <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                      <div className="space-y-1">
                        <h4 className="text-[10px] font-black uppercase text-white/20 tracking-[0.2em]">Email Hub</h4>
                        <p className="text-xl font-bold">{viewingCounsellor.email}</p>
                      </div>
                      <div className="space-y-1">
                        <h4 className="text-[10px] font-black uppercase text-white/20 tracking-[0.2em]">Direct Line</h4>
                        <p className="text-xl font-bold">{viewingCounsellor.phone}</p>
                      </div>
                      <div className="space-y-1">
                        <h4 className="text-[10px] font-black uppercase text-white/20 tracking-[0.2em]">Standing</h4>
                        <p className="text-xl font-bold">{viewingCounsellor.qualification}</p>
                      </div>
                      <div className="space-y-1">
                        <h4 className="text-[10px] font-black uppercase text-white/20 tracking-[0.2em]">Service Time</h4>
                        <p className="text-xl font-bold">{viewingCounsellor.experience}</p>
                      </div>
                      <div className="col-span-1 sm:col-span-2 space-y-1 pt-6 border-t border-white/5">
                        <h4 className="text-[10px] font-black uppercase text-white/20 tracking-[0.2em]">Deployment Base</h4>
                        <p className="text-lg text-white/60 leading-relaxed font-medium italic italic">
                          {viewingCounsellor.address || 'Deployment coordinates confirmed.'}
                        </p>
                      </div>
                   </div>

                   <div className="bg-blue-500/5 rounded-[2.5rem] p-10 border border-blue-500/10 relative overflow-hidden group">
                      <h4 className="text-[10px] font-black text-blue-400 uppercase tracking-[0.4em] mb-8">SECURE SETTLEMENT VAULT</h4>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-6 relative z-10">
                         <div>
                            <p className="text-[10px] uppercase font-black text-white/20 mb-1">Holder</p>
                            <p className="font-bold text-lg">{viewingCounsellor.bankDetails.accountName}</p>
                         </div>
                         <div>
                            <p className="text-[10px] uppercase font-black text-white/20 mb-1">Bank</p>
                            <p className="font-bold text-lg">{viewingCounsellor.bankDetails.bankName}</p>
                         </div>
                         <div className="sm:col-span-1">
                            <p className="text-[10px] uppercase font-black text-white/20 mb-1">ID (Acc #)</p>
                            <p className="font-mono font-black text-2xl text-blue-400 tracking-tighter">{viewingCounsellor.bankDetails.accountNumber}</p>
                         </div>
                         <div className="sm:col-span-1">
                            <p className="text-[10px] uppercase font-black text-white/20 mb-1">IFSC</p>
                            <p className="font-mono font-black text-2xl">{viewingCounsellor.bankDetails.ifsc}</p>
                         </div>
                      </div>
                   </div>
                 </div>

                 <div className="col-span-1 md:col-span-5 space-y-10">
                   <div className="glass rounded-[2.5rem] p-8 border border-white/10 shadow-2xl">
                      <h4 className="text-[10px] font-black text-white/40 uppercase tracking-[0.3em] mb-6 border-b border-white/5 pb-4">Onboarding Record</h4>
                      <div className="space-y-6">
                         <div className="flex gap-4">
                            <div className="w-1.5 h-auto bg-brand-pink rounded-full shrink-0"></div>
                            <div>
                               <p className="text-[10px] font-black uppercase text-white/30 mb-0.5">Engaged Since</p>
                               <p className="text-lg font-bold">{new Date(viewingCounsellor.joinDate).toLocaleDateString()}</p>
                            </div>
                         </div>
                         <div className="flex gap-4">
                            <div className="w-1.5 h-auto bg-brand-coral rounded-full shrink-0"></div>
                            <div>
                               <p className="text-[10px] font-black uppercase text-white/30 mb-0.5">Fixed Retainer</p>
                               <p className="text-2xl font-black italic text-brand-coral">₹{viewingCounsellor.fixedSalary.toLocaleString()}</p>
                            </div>
                         </div>
                         <div className="flex gap-4">
                            <div className="w-1.5 h-auto bg-green-500 rounded-full shrink-0"></div>
                            <div>
                               <p className="text-[10px] font-black uppercase text-white/30 mb-0.5">Performance Logic</p>
                               <p className="text-2xl font-black italic text-green-500">{viewingCounsellor.commissionRate}% Factor</p>
                            </div>
                         </div>
                      </div>
                   </div>

                   <div className="flex flex-col gap-4">
                      <button onClick={() => { setViewingCounsellor(null); openEdit(viewingCounsellor); }} className="w-full py-5 rounded-2xl bg-white text-brand-obsidian font-black text-lg shadow-xl hover:scale-105 transition-all uppercase italic tracking-tighter">RECONFIGURE PROFILE</button>
                      <button onClick={() => { terminateCounsellor(viewingCounsellor.id); setViewingCounsellor(null); }} className="w-full py-5 rounded-2xl bg-brand-red/10 border-2 border-brand-red/30 text-brand-red font-black text-lg hover:bg-brand-red/20 transition-all uppercase italic tracking-tighter">DEACTIVATE CLEARANCE</button>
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

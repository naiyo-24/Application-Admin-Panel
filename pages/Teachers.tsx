
import React, { useState } from 'react';
import { useApp } from '../store/AppContext';
import { Teacher, UserRole, BankDetails } from '../types';

export const Teachers: React.FC = () => {
  const { state, dispatch } = useApp();
  const [showModal, setShowModal] = useState(false);
  const [editingTeacher, setEditingTeacher] = useState<Teacher | null>(null);
  const [viewingTeacher, setViewingTeacher] = useState<Teacher | null>(null);

  const initialFormData = {
    name: '', email: '', phone: '', salary: 40000, 
    qualification: '', experience: '', bio: '', password: '',
    isClassroomAdmin: false, assignedBatches: [] as string[],
    accountNumber: '', ifsc: '', accountName: '', bankName: '', branchName: ''
  };

  const [formData, setFormData] = useState(initialFormData);

  const openOnboard = () => {
    setEditingTeacher(null);
    setFormData(initialFormData);
    setShowModal(true);
  };

  const openEdit = (t: Teacher) => {
    setEditingTeacher(t);
    setFormData({
      name: t.name,
      email: t.email,
      phone: t.phone,
      salary: t.salary,
      qualification: t.qualification,
      experience: t.experience,
      bio: t.bio,
      password: t.password || '',
      isClassroomAdmin: t.isClassroomAdmin,
      assignedBatches: t.classrooms,
      accountNumber: t.bankDetails.accountNumber,
      ifsc: t.bankDetails.ifsc,
      accountName: t.bankDetails.accountName,
      bankName: t.bankDetails.bankName,
      branchName: t.bankDetails.branchName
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

    if (editingTeacher) {
      const updatedT: Teacher = {
        ...editingTeacher,
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        salary: formData.salary,
        qualification: formData.qualification,
        experience: formData.experience,
        bio: formData.bio,
        password: formData.password,
        isClassroomAdmin: formData.isClassroomAdmin,
        classrooms: formData.assignedBatches,
        bankDetails
      };
      dispatch({ type: 'UPDATE_TEACHER', payload: updatedT });
    } else {
      const newT: Teacher = {
        id: Math.random().toString(36).substr(2, 9),
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        role: UserRole.TEACHER,
        status: 'ACTIVE',
        qualification: formData.qualification,
        experience: formData.experience,
        bio: formData.bio,
        password: formData.password,
        joinDate: new Date().toISOString().split('T')[0],
        classrooms: formData.assignedBatches,
        isClassroomAdmin: formData.isClassroomAdmin,
        salary: formData.salary,
        bankDetails
      };
      dispatch({ type: 'ADD_TEACHER', payload: newT });
    }
    setShowModal(false);
  };

  const toggleBatch = (batchId: string) => {
    setFormData(prev => ({
      ...prev,
      assignedBatches: prev.assignedBatches.includes(batchId)
        ? prev.assignedBatches.filter(id => id !== batchId)
        : [...prev.assignedBatches, batchId]
    }));
  };

  return (
    <div className="p-8 space-y-8 animate-in slide-in-from-bottom-4 duration-500">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-4xl font-bold tracking-tight">Faculty Management</h2>
          <p className="text-white/50">Recruit, manage, and assign instructors across our global aviation hubs.</p>
        </div>
        <button 
          onClick={openOnboard}
          className="px-6 py-3 rounded-2xl bg-brand-purple text-white font-bold shadow-lg shadow-brand-purple/20 hover:scale-105 transition-all"
        >
          Recruit New Faculty
        </button>
      </div>

      <div className="glass rounded-[2rem] overflow-hidden shadow-2xl">
        <table className="w-full text-left">
          <thead>
            <tr className="bg-white/5 border-b border-white/5 text-white/40 text-xs uppercase tracking-widest">
              <th className="px-8 py-5 font-black">Faculty Profile</th>
              <th className="px-8 py-5 font-black">Status</th>
              <th className="px-8 py-5 font-black">Qualification</th>
              <th className="px-8 py-5 font-black">Assigned Batches</th>
              <th className="px-8 py-5 font-black">Base Salary</th>
              <th className="px-8 py-5 text-right font-black">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {state.teachers.map((t) => (
              <tr key={t.id} className="hover:bg-white/5 transition-all group">
                <td className="px-8 py-6">
                  <div className="flex items-center gap-4">
                    <img src={`https://picsum.photos/seed/${t.id}/100`} className="w-12 h-12 rounded-2xl object-cover border border-white/10" />
                    <div>
                      <p className="font-bold text-lg leading-tight">{t.name}</p>
                      <p className="text-xs text-white/40">{t.email}</p>
                    </div>
                  </div>
                </td>
                <td className="px-8 py-6">
                  <span className={`px-3 py-1 rounded-lg text-[10px] font-black uppercase tracking-widest ${t.isClassroomAdmin ? 'bg-brand-pink/20 text-brand-pink border border-brand-pink/30' : 'bg-white/10 text-white/50'}`}>
                    {t.isClassroomAdmin ? 'Hub Admin' : 'Standard'}
                  </span>
                </td>
                <td className="px-8 py-6">
                  <p className="text-sm font-medium">{t.qualification.length > 25 ? t.qualification.substring(0, 22) + '...' : t.qualification}</p>
                  <p className="text-[10px] text-white/30 uppercase tracking-widest font-bold">{t.experience} Experience</p>
                </td>
                <td className="px-8 py-6">
                  <div className="flex gap-1.5 flex-wrap">
                    {t.classrooms.length > 0 ? t.classrooms.map(cId => (
                      <span key={cId} className="px-2 py-0.5 bg-brand-purple/20 text-brand-pink rounded text-[10px] font-black border border-brand-pink/10">
                        {state.classrooms.find(c => c.id === cId)?.name || cId}
                      </span>
                    )) : <span className="text-white/20 text-[10px] italic">Not Stationed</span>}
                  </div>
                </td>
                <td className="px-8 py-6 font-mono font-bold text-brand-coral">₹{t.salary.toLocaleString()}</td>
                <td className="px-8 py-6 text-right">
                  <div className="flex justify-end gap-2">
                    <button onClick={() => setViewingTeacher(t)} className="text-white/40 hover:text-white transition-colors p-2 rounded-xl hover:bg-white/10">
                      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>
                    </button>
                    <button onClick={() => openEdit(t)} className="text-white/40 hover:text-brand-pink transition-colors p-2 rounded-xl hover:bg-white/10">
                      <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Full-Screen Create/Edit Modal */}
      {showModal && (
        <div className="fixed inset-0 z-[100] flex flex-col bg-brand-obsidian animate-in slide-in-from-right duration-300 overflow-hidden">
          <header className="flex justify-between items-center px-16 py-10 border-b border-white/5 bg-brand-obsidian shrink-0">
            <div>
              <h3 className="text-5xl font-black tracking-tight text-white mb-2 italic">
                {editingTeacher ? 'MOD FACULTY' : 'RECRUIT FACULTY'}
              </h3>
              <p className="text-white/30 font-bold uppercase tracking-[0.3em] text-xs">Security Clearance: Station Commander</p>
            </div>
            <button 
              onClick={() => setShowModal(false)}
              className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center text-white/50 hover:text-white hover:bg-white/10 transition-all border border-white/10"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
            </button>
          </header>

          <form onSubmit={handleSave} className="flex-1 overflow-y-auto px-16 py-16">
            <div className="max-w-[1600px] mx-auto grid grid-cols-1 lg:grid-cols-3 gap-20">
              
              {/* Column 1: Core Profile */}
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
                    <label className="text-[10px] font-black text-white/40 uppercase tracking-[0.3em] ml-1">Secure Line</label>
                    <input type="text" required value={formData.phone} className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-5 focus:border-brand-pink outline-none transition-all text-xl font-bold" placeholder="+91 XXXXX XXXXX" onChange={e => setFormData({...formData, phone: e.target.value})} />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-white/40 uppercase tracking-[0.3em] ml-1">Access Password</label>
                    <input type="password" required value={formData.password} className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-5 focus:border-brand-pink outline-none transition-all text-xl font-bold" placeholder="••••••••" onChange={e => setFormData({...formData, password: e.target.value})} />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-white/40 uppercase tracking-[0.3em] ml-1">Faculty Bio</label>
                    <textarea rows={4} value={formData.bio} className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-5 focus:border-brand-pink outline-none transition-all text-xl font-bold resize-none" placeholder="Short professional summary..." onChange={e => setFormData({...formData, bio: e.target.value})}></textarea>
                  </div>
                </div>
              </div>

              {/* Column 2: Experience & Assignments */}
              <div className="space-y-10">
                <div className="flex items-center gap-4 border-b border-brand-purple/30 pb-4">
                  <span className="text-3xl font-black italic text-brand-purple opacity-30">02</span>
                  <h4 className="text-xl font-bold uppercase tracking-widest text-brand-purple">Academic Matrix</h4>
                </div>
                <div className="space-y-6">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-white/40 uppercase tracking-[0.3em] ml-1">Highest Qualification</label>
                    <input type="text" required value={formData.qualification} className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-5 focus:border-brand-purple outline-none transition-all text-xl font-bold" placeholder="e.g. Ph.D Aviation" onChange={e => setFormData({...formData, qualification: e.target.value})} />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-white/40 uppercase tracking-[0.3em] ml-1">Total Experience</label>
                    <input type="text" required value={formData.experience} className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-5 focus:border-brand-purple outline-none transition-all text-xl font-bold" placeholder="e.g. 10+ Years" onChange={e => setFormData({...formData, experience: e.target.value})} />
                  </div>
                  <div className="space-y-2 pt-4">
                    <label className="text-[10px] font-black text-white/40 uppercase tracking-[0.3em] ml-1 mb-4 block">Assign Active Batches</label>
                    <div className="grid grid-cols-2 gap-3">
                      {state.classrooms.map(c => (
                        <button 
                          key={c.id} type="button" 
                          onClick={() => toggleBatch(c.id)}
                          className={`p-4 rounded-xl text-left border-2 transition-all ${formData.assignedBatches.includes(c.id) ? 'bg-brand-purple/20 border-brand-purple text-white font-bold' : 'bg-white/5 border-white/5 text-white/30 hover:bg-white/10'}`}
                        >
                          <p className="text-xs">{c.name}</p>
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-6 bg-white/5 rounded-2xl border border-white/10">
                     <input type="checkbox" id="adminCheck" checked={formData.isClassroomAdmin} onChange={e => setFormData({...formData, isClassroomAdmin: e.target.checked})} className="w-6 h-6 rounded bg-brand-obsidian border-white/20 text-brand-pink focus:ring-brand-pink" />
                     <label htmlFor="adminCheck" className="text-sm font-bold text-white/60 cursor-pointer">Elevate to Hub Administrator</label>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-white/40 uppercase tracking-[0.3em] ml-1">Fixed Base Salary (₹)</label>
                    <input type="number" required value={formData.salary} className="w-full bg-brand-obsidian/50 border-2 border-brand-coral/20 rounded-2xl px-8 py-6 focus:border-brand-coral outline-none transition-all font-black text-3xl" onChange={e => setFormData({...formData, salary: parseInt(e.target.value)})} />
                  </div>
                </div>
              </div>

              {/* Column 3: Finance Vault */}
              <div className="space-y-10">
                <div className="flex items-center gap-4 border-b border-blue-500/30 pb-4">
                  <span className="text-3xl font-black italic text-blue-500 opacity-30">03</span>
                  <h4 className="text-xl font-bold uppercase tracking-widest text-blue-500">Finance Vault</h4>
                </div>
                <div className="space-y-6">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-white/40 uppercase tracking-[0.3em] ml-1">Account Holder Designation</label>
                    <input type="text" required value={formData.accountName} className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-5 focus:border-blue-500 outline-none transition-all text-xl font-bold" placeholder="Full Bank Name" onChange={e => setFormData({...formData, accountName: e.target.value})} />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-white/40 uppercase tracking-[0.3em] ml-1">Bank Institution</label>
                    <input type="text" required value={formData.bankName} className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-5 focus:border-blue-500 outline-none transition-all text-xl font-bold" placeholder="Bank Name" onChange={e => setFormData({...formData, bankName: e.target.value})} />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-white/40 uppercase tracking-[0.3em] ml-1">Branch Station</label>
                    <input type="text" required value={formData.branchName} className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-5 focus:border-blue-500 outline-none transition-all text-xl font-bold" placeholder="Branch City" onChange={e => setFormData({...formData, branchName: e.target.value})} />
                  </div>
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <label className="text-[10px] font-black text-white/40 uppercase tracking-[0.3em] ml-1">Vault Account Digits</label>
                      <input type="text" required value={formData.accountNumber} className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-5 focus:border-blue-500 outline-none transition-all font-mono text-xl" placeholder="000000000000" onChange={e => setFormData({...formData, accountNumber: e.target.value})} />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-black text-white/40 uppercase tracking-[0.3em] ml-1">Secure IFSC Identifier</label>
                      <input type="text" required value={formData.ifsc} className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-5 focus:border-blue-500 outline-none transition-all font-mono text-xl uppercase" placeholder="IFSCCODE001" onChange={e => setFormData({...formData, ifsc: e.target.value.toUpperCase()})} />
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="max-w-[1600px] mx-auto mt-24 pb-32">
              <button type="submit" className="w-full py-8 rounded-[3rem] bg-gradient-to-r from-brand-pink via-brand-purple to-brand-coral text-white font-black text-3xl shadow-2xl transition-all hover:scale-[1.01] active:scale-95 italic uppercase tracking-tighter">
                {editingTeacher ? 'VALIDATE & COMMIT DATA' : 'AUTHORIZE FACULTY DEPLOYMENT'}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Refined Teacher View Modal */}
      {viewingTeacher && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center bg-brand-obsidian/90 backdrop-blur-3xl p-4 md:p-12">
          <div className="glass w-full max-w-6xl rounded-[3.5rem] shadow-[0_50px_100px_-20px_rgba(0,0,0,1)] relative animate-in zoom-in-95 duration-500 overflow-hidden max-h-full flex flex-col border border-white/10">
             
             {/* Header with Name inside pink space */}
             <div className="h-56 bg-gradient-to-r from-brand-purple via-brand-pink to-brand-coral relative shrink-0 flex items-center px-12 md:px-20 overflow-hidden">
                <div className="absolute top-0 right-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10"></div>
                
                <button 
                  onClick={() => setViewingTeacher(null)}
                  className="absolute top-8 right-8 w-12 h-12 rounded-full bg-brand-obsidian/40 flex items-center justify-center text-white hover:bg-brand-obsidian transition-all z-[210] border border-white/10 shadow-xl"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
                </button>

                <div className="relative z-10 w-full">
                  <h3 className="text-4xl md:text-6xl font-black italic tracking-tighter text-white drop-shadow-[0_8px_8px_rgba(0,0,0,0.5)] leading-tight uppercase">
                    {viewingTeacher.name}
                  </h3>
                  <div className="flex items-center gap-3 mt-4">
                    <span className="bg-brand-obsidian/40 backdrop-blur-md px-4 py-1.5 rounded-full font-black text-[10px] uppercase tracking-[0.2em] text-white border border-white/20">
                      OFFICIAL {viewingTeacher.role}
                    </span>
                    <span className="bg-white/20 backdrop-blur-md px-4 py-1.5 rounded-full font-black text-[10px] uppercase tracking-[0.2em] text-white border border-white/20">
                      ID: {viewingTeacher.id.toUpperCase()}
                    </span>
                  </div>
                </div>
             </div>
             
             <div className="px-12 md:px-20 pb-20 overflow-y-auto relative flex-1">
               <div className="relative -mt-20 flex flex-col md:flex-row items-start md:items-end justify-between mb-12 z-[50]">
                 {/* Profile Photo - Brought to Front */}
                 <div className="relative group z-[60]">
                    <img src={`https://picsum.photos/seed/${viewingTeacher.id}/300`} className="w-40 h-40 md:w-48 md:h-48 rounded-[3rem] border-[8px] border-brand-obsidian object-cover shadow-2xl transition-transform group-hover:scale-105 duration-500 bg-brand-dark" />
                    <div className="absolute -bottom-2 -right-2 w-12 h-12 bg-brand-pink rounded-2xl flex items-center justify-center border-4 border-brand-obsidian shadow-xl">
                      <svg className="text-white" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>
                    </div>
                 </div>

                 <div className="flex flex-wrap gap-4 mt-6 md:mt-0 md:pb-2">
                    <div className="glass px-10 py-5 rounded-[1.5rem] text-center border border-white/10">
                       <p className="text-[10px] font-black uppercase tracking-[0.3em] text-white/30 mb-1">Batches</p>
                       <p className="text-4xl font-black italic text-brand-pink leading-none">
                         {viewingTeacher.classrooms.length}
                       </p>
                    </div>
                    <div className="glass px-10 py-5 rounded-[1.5rem] text-center border border-white/10">
                       <p className="text-[10px] font-black uppercase tracking-[0.3em] text-white/30 mb-1">Exp.</p>
                       <p className="text-4xl font-black italic text-brand-coral leading-none">
                         {viewingTeacher.experience.split(' ')[0]}
                       </p>
                    </div>
                 </div>
               </div>

               <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
                 {/* Left Column */}
                 <div className="col-span-1 md:col-span-7 space-y-10">
                   <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                      <div className="space-y-1">
                        <h4 className="text-[10px] font-black uppercase text-white/20 tracking-[0.2em]">Contact Email</h4>
                        <p className="text-xl font-bold">{viewingTeacher.email}</p>
                      </div>
                      <div className="space-y-1">
                        <h4 className="text-[10px] font-black uppercase text-white/20 tracking-[0.2em]">Phone Identity</h4>
                        <p className="text-xl font-bold">{viewingTeacher.phone || 'Not Configured'}</p>
                      </div>
                      <div className="space-y-1">
                        <h4 className="text-[10px] font-black uppercase text-white/20 tracking-[0.2em]">Qualification</h4>
                        <p className="text-xl font-bold">{viewingTeacher.qualification}</p>
                      </div>
                      <div className="space-y-1">
                        <h4 className="text-[10px] font-black uppercase text-white/20 tracking-[0.2em]">Industry Exp</h4>
                        <p className="text-xl font-bold">{viewingTeacher.experience}</p>
                      </div>
                      <div className="col-span-1 sm:col-span-2 space-y-1 pt-6 border-t border-white/5">
                        <h4 className="text-[10px] font-black uppercase text-white/20 tracking-[0.2em]">Professional Biography</h4>
                        <p className="text-lg text-white/60 leading-relaxed font-medium italic">
                          {viewingTeacher.bio || 'Veteran faculty member specializing in core aviation disciplines and leadership development within the academy.'}
                        </p>
                      </div>
                   </div>

                   {/* Bank Credentials Section */}
                   <div className="bg-blue-500/5 rounded-[2.5rem] p-10 border border-blue-500/10 relative overflow-hidden group">
                      <h4 className="text-[10px] font-black text-blue-400 uppercase tracking-[0.4em] mb-8">SECURE SETTLEMENT VAULT</h4>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-6 relative z-10">
                         <div>
                            <p className="text-[10px] uppercase font-black text-white/20 mb-1">Holder</p>
                            <p className="font-bold text-lg">{viewingTeacher.bankDetails.accountName}</p>
                         </div>
                         <div>
                            <p className="text-[10px] uppercase font-black text-white/20 mb-1">Bank</p>
                            <p className="font-bold text-lg">{viewingTeacher.bankDetails.bankName}</p>
                         </div>
                         <div className="sm:col-span-1">
                            <p className="text-[10px] uppercase font-black text-white/20 mb-1">Vault ID (Acc #)</p>
                            <p className="font-mono font-black text-2xl text-blue-400 tracking-tighter">{viewingTeacher.bankDetails.accountNumber}</p>
                         </div>
                         <div className="sm:col-span-1">
                            <p className="text-[10px] uppercase font-black text-white/20 mb-1">Router Signal (IFSC)</p>
                            <p className="font-mono font-black text-2xl leading-none">{viewingTeacher.bankDetails.ifsc}</p>
                         </div>
                      </div>
                   </div>
                 </div>

                 {/* Right Column */}
                 <div className="col-span-1 md:col-span-5 space-y-10">
                   <div className="glass rounded-[2.5rem] p-8 border border-white/10 shadow-2xl bg-brand-dark/30">
                      <h4 className="text-[10px] font-black text-white/40 uppercase tracking-[0.3em] mb-6 border-b border-white/5 pb-4">Onboarding Record</h4>
                      <div className="space-y-6">
                         <div className="flex gap-4">
                            <div className="w-1.5 h-auto bg-brand-pink rounded-full shrink-0"></div>
                            <div>
                               <p className="text-[10px] font-black uppercase text-white/30 mb-0.5">Engaged Since</p>
                               <p className="text-lg font-bold">{new Date(viewingTeacher.joinDate).toLocaleDateString()}</p>
                            </div>
                         </div>
                         <div className="flex gap-4">
                            <div className="w-1.5 h-auto bg-brand-coral rounded-full shrink-0"></div>
                            <div>
                               <p className="text-[10px] font-black uppercase text-white/30 mb-0.5">Retainer Level</p>
                               <p className="text-2xl font-black italic text-brand-coral">₹{viewingTeacher.salary.toLocaleString()}</p>
                            </div>
                         </div>
                         <div className="flex gap-4">
                            <div className="w-1.5 h-auto bg-brand-purple rounded-full shrink-0"></div>
                            <div>
                               <p className="text-[10px] font-black uppercase text-white/30 mb-0.5">Deployment Level</p>
                               <p className={`text-xl font-black italic ${viewingTeacher.isClassroomAdmin ? 'text-brand-pink' : 'text-white/60'}`}>
                                 {viewingTeacher.isClassroomAdmin ? 'STATION COMMANDER' : 'STANDARD FACULTY'}
                               </p>
                            </div>
                         </div>
                      </div>
                   </div>

                   <div className="flex flex-col gap-4 pt-4">
                      <button onClick={() => { setViewingTeacher(null); openEdit(viewingTeacher); }} className="w-full py-5 rounded-2xl bg-white text-brand-obsidian font-black text-xl shadow-xl hover:scale-105 transition-all uppercase italic tracking-tighter">MODIFY PROTOCOLS</button>
                      <button onClick={() => { if(confirm('Suspend faculty access?')) { /* logic */ } }} className="w-full py-5 rounded-2xl bg-brand-red/10 border-2 border-brand-red/30 text-brand-red font-black text-xl hover:bg-brand-red/20 transition-all uppercase italic tracking-tighter">DEACTIVATE FACULTY</button>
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

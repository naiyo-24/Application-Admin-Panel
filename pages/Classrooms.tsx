
import React, { useState, useMemo } from 'react';
import { useApp } from '../store/AppContext';
import { Classroom } from '../types';

export const Classrooms: React.FC = () => {
  const { state, dispatch } = useApp();
  
  // States for Modals
  const [showModal, setShowModal] = useState(false);
  const [editingClass, setEditingClass] = useState<Classroom | null>(null);
  const [viewingClass, setViewingClass] = useState<Classroom | null>(null);

  // Search and Filter States
  const [searchTerm, setSearchTerm] = useState('');
  const [courseFilter, setCourseFilter] = useState('ALL');

  const initialFormData = {
    name: '',
    classCode: '',
    adminTeacherId: '',
    courseId: '',
    meetLink: '',
    youtubeLinks: [] as string[]
  };

  const [formData, setFormData] = useState(initialFormData);
  const [newYoutubeLink, setNewYoutubeLink] = useState('');

  const openAdd = () => {
    setEditingClass(null);
    setFormData(initialFormData);
    setShowModal(true);
  };

  const openEdit = (c: Classroom) => {
    setEditingClass(c);
    setFormData({
      name: c.name,
      classCode: c.classCode,
      adminTeacherId: c.adminTeacherId,
      courseId: c.courseId,
      meetLink: c.meetLink,
      youtubeLinks: c.youtubeLinks
    });
    setShowModal(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingClass) {
      const updated: Classroom = {
        ...editingClass,
        ...formData
      };
      dispatch({ type: 'UPDATE_CLASSROOM', payload: updated });
    } else {
      const newClass: Classroom = {
        id: Math.random().toString(36).substr(2, 9),
        ...formData,
        teacherIds: [formData.adminTeacherId],
        studentIds: []
      };
      dispatch({ type: 'ADD_CLASSROOM', payload: newClass });
    }
    setShowModal(false);
  };

  const addYoutubeLink = () => {
    if (newYoutubeLink.trim()) {
      setFormData(prev => ({
        ...prev,
        youtubeLinks: [...prev.youtubeLinks, newYoutubeLink.trim()]
      }));
      setNewYoutubeLink('');
    }
  };

  const removeYoutubeLink = (index: number) => {
    setFormData(prev => ({
      ...prev,
      youtubeLinks: prev.youtubeLinks.filter((_, i) => i !== index)
    }));
  };

  const filteredClassrooms = useMemo(() => {
    return state.classrooms.filter(c => {
      const matchesSearch = c.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                           c.classCode.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCourse = courseFilter === 'ALL' || c.courseId === courseFilter;
      return matchesSearch && matchesCourse;
    });
  }, [state.classrooms, searchTerm, courseFilter]);

  return (
    <div className="p-8 space-y-10 animate-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
          <h2 className="text-5xl font-black tracking-tight text-white mb-2 italic">Hub Command</h2>
          <p className="text-white/50 font-bold uppercase tracking-[0.2em] text-xs">Aviation Learning Centers & Operational Units</p>
        </div>
        <button 
          onClick={openAdd}
          className="px-10 py-4 rounded-2xl bg-gradient-to-r from-brand-coral to-brand-red text-white font-black shadow-[0_20px_40px_-10px_rgba(211,78,73,0.3)] transition-all hover:scale-105 uppercase italic tracking-tighter text-lg"
        >
          Initiate New Hub
        </button>
      </div>

      {/* Analytics & Controls */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-8 flex flex-col md:flex-row gap-6">
          <div className="flex-1 relative">
            <input 
              type="text" 
              placeholder="Search by Hub Name or Code..." 
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
              className="w-full bg-brand-obsidian/50 border-2 border-white/5 rounded-2xl px-14 py-5 focus:border-brand-pink outline-none transition-all font-bold text-lg text-white"
            />
            <svg className="absolute left-5 top-1/2 -translate-y-1/2 text-white/20" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
          </div>
          <div className="w-full md:w-72">
            <select 
              value={courseFilter}
              onChange={e => setCourseFilter(e.target.value)}
              className="w-full h-full bg-brand-obsidian/50 border-2 border-white/5 rounded-2xl px-8 py-5 focus:border-brand-pink outline-none cursor-pointer font-black text-sm uppercase tracking-widest text-white/60 appearance-none"
            >
              <option value="ALL">All Curriculums</option>
              {/* Fix property access on Course interface */}
              {state.courses.map(c => <option key={c.course_id} value={c.course_id}>{c.course_name}</option>)}
            </select>
          </div>
        </div>
        <div className="lg:col-span-4 flex items-center justify-end">
          <div className="glass px-8 py-5 rounded-2xl border border-white/10 flex items-center gap-4">
             <div className="text-right">
                <p className="text-[10px] font-black text-white/30 uppercase tracking-[0.2em]">Active Hubs</p>
                <p className="text-2xl font-black italic text-brand-coral">{state.classrooms.length}</p>
             </div>
             <div className="w-px h-10 bg-white/10"></div>
             <div className="text-right">
                <p className="text-[10px] font-black text-white/30 uppercase tracking-[0.2em]">Live Sessions</p>
                <p className="text-2xl font-black italic text-green-500">12</p>
             </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8 pb-20">
        {filteredClassrooms.map(c => {
          const teacher = state.teachers.find(t => t.id === c.adminTeacherId);
          {/* Fix property access on Course interface */}
          const course = state.courses.find(crs => crs.course_id === c.courseId);
          return (
            <div key={c.id} className="glass rounded-[3rem] p-1 border border-white/5 relative group transition-all hover:scale-[1.02] hover:shadow-[0_40px_80px_-20px_rgba(0,0,0,0.8)] overflow-hidden">
              <div className="bg-brand-dark/40 rounded-[2.8rem] p-8 h-full flex flex-col">
                <div className="flex justify-between items-start mb-10">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-brand-pink/20 to-brand-purple/20 border border-brand-pink/20 flex items-center justify-center font-black text-brand-pink text-2xl italic">
                    {c.classCode.split('-').pop()}
                  </div>
                  <div className="flex gap-2">
                    <button onClick={() => setViewingClass(c)} className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white/40 hover:text-white hover:bg-white/10 border border-white/10 transition-all">
                      <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>
                    </button>
                    <button onClick={() => openEdit(c)} className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white/40 hover:text-brand-pink hover:bg-white/10 border border-white/10 transition-all">
                      <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>
                    </button>
                  </div>
                </div>
                
                <h3 className="text-3xl font-black mb-1 italic tracking-tight">{c.name}</h3>
                {/* Fix property access on Course interface */}
                <p className="text-xs text-brand-pink font-black uppercase tracking-[0.2em] mb-8">{course?.course_name}</p>

                <div className="space-y-6 mt-auto">
                  <div className="flex items-center gap-4 p-5 bg-white/5 rounded-2xl border border-white/5">
                    <img src={`https://api.dicebear.com/7.x/initials/svg?seed=${teacher?.name}`} className="w-10 h-10 rounded-xl border border-white/10 shadow-lg" />
                    <div>
                      <p className="text-[10px] uppercase font-black text-white/20 tracking-widest">Station Commander</p>
                      <p className="font-bold text-white/80">{teacher?.name || 'Recruiting...'}</p>
                    </div>
                  </div>

                  <div className="flex justify-between items-center px-2">
                    <div className="flex -space-x-3">
                      {[1,2,3,4].map(i => (
                        <div key={i} className="w-9 h-9 rounded-full bg-brand-purple border-2 border-brand-obsidian flex items-center justify-center text-[10px] font-black shadow-xl">
                          {c.studentIds.length > 0 ? '+' : '0'}
                        </div>
                      ))}
                    </div>
                    <span className="text-[10px] font-black text-white/30 uppercase tracking-widest">{c.studentIds.length} Cadets Stationed</span>
                  </div>

                  <div className="grid grid-cols-2 gap-4 pt-4">
                    <a href={c.meetLink} target="_blank" className="flex items-center justify-center gap-2 py-4 rounded-xl bg-blue-500/10 text-blue-400 border border-blue-500/20 font-black text-xs hover:bg-blue-500/20 transition-all uppercase italic">Live Deck</a>
                    <button onClick={() => setViewingClass(c)} className="flex items-center justify-center gap-2 py-4 rounded-xl bg-brand-coral/10 text-brand-coral border border-brand-coral/20 font-black text-xs hover:bg-brand-coral/20 transition-all uppercase italic">Archives</button>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Initiation / Mod Modal */}
      {showModal && (
        <div className="fixed inset-0 z-[100] flex flex-col bg-brand-obsidian animate-in slide-in-from-right duration-500 overflow-hidden">
          <header className="flex justify-between items-center px-16 py-10 border-b border-white/5 bg-brand-obsidian shrink-0">
            <div>
              <h3 className="text-5xl font-black tracking-tight text-white mb-2 italic uppercase">
                {editingClass ? 'MOD HUB PROTOCOLS' : 'INITIATE HUB COMMAND'}
              </h3>
              <p className="text-white/30 font-bold uppercase tracking-[0.3em] text-xs">Clearance: Fleet Station Admin</p>
            </div>
            <button 
              onClick={() => setShowModal(false)}
              className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center text-white/50 hover:text-white hover:bg-white/10 transition-all border border-white/10"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
            </button>
          </header>

          <form onSubmit={handleSave} className="flex-1 overflow-y-auto px-16 py-16 scroll-smooth">
            <div className="max-w-[1600px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20">
              
              {/* Left Column: Hub Structure */}
              <div className="space-y-12">
                <div className="flex items-center gap-4 border-b border-brand-pink pb-4">
                  <span className="text-4xl font-black italic text-brand-pink opacity-30">01</span>
                  <h4 className="text-2xl font-black uppercase tracking-widest text-brand-pink">Station Core</h4>
                </div>
                <div className="space-y-8">
                  <div className="space-y-3">
                    <label className="text-xs font-black text-white/30 uppercase tracking-[0.3em] ml-1">Hub Name</label>
                    <input type="text" required value={formData.name} className="w-full bg-white/5 border-2 border-white/5 rounded-2xl px-8 py-6 focus:border-brand-pink outline-none transition-all text-xl font-bold" placeholder="e.g. Elite Aviators A1" onChange={e => setFormData({...formData, name: e.target.value})} />
                  </div>
                  <div className="space-y-3">
                    <label className="text-xs font-black text-white/30 uppercase tracking-[0.3em] ml-1">Unique Hub Code</label>
                    <input type="text" required value={formData.classCode} className="w-full bg-white/5 border-2 border-white/5 rounded-2xl px-8 py-6 focus:border-brand-pink outline-none transition-all text-xl font-bold font-mono" placeholder="VW-CL-000" onChange={e => setFormData({...formData, classCode: e.target.value})} />
                  </div>
                  <div className="space-y-3">
                    <label className="text-xs font-black text-white/30 uppercase tracking-[0.3em] ml-1">Curriculum Assignment</label>
                    <select required value={formData.courseId} className="w-full bg-white/5 border-2 border-white/5 rounded-2xl px-8 py-6 focus:border-brand-pink outline-none transition-all text-xl font-bold appearance-none cursor-pointer" onChange={e => setFormData({...formData, courseId: e.target.value})}>
                      <option value="">Select Curriculum</option>
                      {/* Fix property access on Course interface */}
                      {state.courses.map(c => <option key={c.course_id} value={c.course_id}>{c.course_name}</option>)}
                    </select>
                  </div>
                  <div className="space-y-3">
                    <label className="text-xs font-black text-white/30 uppercase tracking-[0.3em] ml-1">Station Commander (Admin Teacher)</label>
                    <select required value={formData.adminTeacherId} className="w-full bg-white/5 border-2 border-white/5 rounded-2xl px-8 py-6 focus:border-brand-pink outline-none transition-all text-xl font-bold appearance-none cursor-pointer" onChange={e => setFormData({...formData, adminTeacherId: e.target.value})}>
                      <option value="">Assign Command</option>
                      {state.teachers.map(t => <option key={t.id} value={t.id}>{t.name} ({t.qualification})</option>)}
                    </select>
                  </div>
                </div>
              </div>

              {/* Right Column: Signal Links */}
              <div className="space-y-12">
                <div className="flex items-center gap-4 border-b border-blue-500 pb-4">
                  <span className="text-4xl font-black italic text-blue-500 opacity-30">02</span>
                  <h4 className="text-2xl font-black uppercase tracking-widest text-blue-500">Transmission Signal</h4>
                </div>
                <div className="space-y-8">
                  <div className="space-y-3">
                    <label className="text-xs font-black text-white/30 uppercase tracking-[0.3em] ml-1">Live Deck Link (Google Meet)</label>
                    <input type="url" required value={formData.meetLink} className="w-full bg-blue-500/5 border-2 border-blue-500/20 rounded-2xl px-8 py-6 focus:border-blue-500 outline-none transition-all text-xl font-bold" placeholder="https://meet.google.com/..." onChange={e => setFormData({...formData, meetLink: e.target.value})} />
                  </div>
                  <div className="space-y-6">
                    <label className="text-xs font-black text-white/30 uppercase tracking-[0.3em] ml-1">Archive Archive (YouTube Recordings)</label>
                    <div className="flex gap-4">
                      <input 
                        type="url" 
                        value={newYoutubeLink}
                        onChange={e => setNewYoutubeLink(e.target.value)}
                        className="flex-1 bg-white/5 border-2 border-white/5 rounded-2xl px-8 py-5 outline-none focus:border-brand-coral font-bold" 
                        placeholder="Paste YT Link" 
                      />
                      <button type="button" onClick={addYoutubeLink} className="px-8 py-5 rounded-2xl bg-brand-coral text-white font-black italic uppercase tracking-tighter">Link Signal</button>
                    </div>
                    <div className="grid grid-cols-1 gap-3">
                      {formData.youtubeLinks.map((link, idx) => (
                        <div key={idx} className="flex items-center justify-between p-5 bg-white/5 rounded-2xl border border-white/10 group">
                          <span className="text-sm font-mono text-white/40 truncate flex-1 mr-4">{link}</span>
                          <button type="button" onClick={() => removeYoutubeLink(idx)} className="text-brand-red opacity-0 group-hover:opacity-100 transition-all p-2">
                             <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
                          </button>
                        </div>
                      ))}
                      {formData.youtubeLinks.length === 0 && (
                        <div className="py-10 text-center border-2 border-dashed border-white/5 rounded-3xl text-white/10 italic">No archive signals linked.</div>
                      )}
                    </div>
                  </div>
                </div>
              </div>

            </div>
            
            <div className="max-w-[1600px] mx-auto mt-24 pb-32">
              <button type="submit" className="w-full py-8 rounded-[3rem] bg-gradient-to-r from-brand-pink via-brand-purple to-brand-coral text-white font-black text-3xl shadow-2xl hover:scale-[1.01] active:scale-95 transition-all uppercase italic tracking-tighter">
                {editingClass ? 'DEPLOY MODIFIED PROTOCOLS' : 'INITIALIZE HUB COMMAND'}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Viewing Modal: Hub Intel */}
      {viewingClass && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center bg-brand-obsidian/95 backdrop-blur-3xl p-4 md:p-16">
          <div className="glass w-full max-w-6xl rounded-[4rem] shadow-2xl relative animate-in zoom-in-95 duration-500 overflow-hidden max-h-full flex flex-col border border-white/10">
             
             <div className="h-56 bg-gradient-to-r from-brand-purple via-brand-pink to-brand-coral relative shrink-0 flex items-center px-12 md:px-20">
                <div className="absolute top-0 right-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10"></div>
                <button 
                  onClick={() => setViewingClass(null)}
                  className="absolute top-8 right-8 w-14 h-14 rounded-full bg-brand-obsidian/40 flex items-center justify-center text-white hover:bg-brand-obsidian transition-all z-[210] border border-white/10 shadow-2xl"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
                </button>

                <div className="relative z-10 w-full">
                  <h3 className="text-4xl md:text-7xl font-black italic tracking-tighter text-white drop-shadow-[0_10px_10px_rgba(0,0,0,0.5)] leading-tight uppercase">
                    HUB: {viewingClass.name}
                  </h3>
                  <div className="flex items-center gap-4 mt-6">
                    <span className="bg-brand-obsidian/40 backdrop-blur-md px-6 py-2 rounded-full font-black text-[10px] uppercase tracking-[0.3em] text-white border border-white/20">
                      CODE: {viewingClass.classCode}
                    </span>
                    <span className="bg-white/20 backdrop-blur-md px-6 py-2 rounded-full font-black text-[10px] uppercase tracking-[0.3em] text-white border border-white/20">
                      {/* Fix property access on Course interface */}
                      {state.courses.find(crs => crs.course_id === viewingClass.courseId)?.course_name}
                    </span>
                  </div>
                </div>
             </div>
             
             <div className="px-12 md:px-20 pb-20 overflow-y-auto relative flex-1 pt-12">
               <div className="grid grid-cols-1 md:grid-cols-12 gap-16">
                 
                 {/* Hub Operational Intel */}
                 <div className="col-span-1 md:col-span-7 space-y-12">
                   <div className="grid grid-cols-1 sm:grid-cols-2 gap-10">
                      <div className="space-y-2">
                        <h4 className="text-xs font-black uppercase text-white/20 tracking-[0.3em]">Station Commander</h4>
                        <div className="flex items-center gap-4 mt-2">
                           <img src={`https://api.dicebear.com/7.x/initials/svg?seed=${state.teachers.find(t => t.id === viewingClass.adminTeacherId)?.name}`} className="w-16 h-16 rounded-[1.5rem] border-2 border-brand-pink/20" />
                           <div>
                              <p className="text-2xl font-black text-white/90 leading-tight">{state.teachers.find(t => t.id === viewingClass.adminTeacherId)?.name}</p>
                              <p className="text-xs font-bold text-brand-pink uppercase tracking-widest">{state.teachers.find(t => t.id === viewingClass.adminTeacherId)?.qualification}</p>
                           </div>
                        </div>
                      </div>
                      <div className="space-y-2">
                        <h4 className="text-xs font-black uppercase text-white/20 tracking-[0.3em]">Station Population</h4>
                        <p className="text-5xl font-black italic text-brand-coral">{viewingClass.studentIds.length} <span className="text-sm font-bold uppercase tracking-[0.2em] text-white/30 not-italic ml-2">Active Cadets</span></p>
                      </div>
                   </div>

                   <div className="space-y-8">
                      <h4 className="text-xs font-black uppercase text-white/20 tracking-[0.5em] border-b border-white/5 pb-4">LIVE TRANSMISSION DECK</h4>
                      <div className="p-10 rounded-[2.5rem] bg-blue-500/5 border border-blue-500/10 flex flex-col md:flex-row items-center justify-between gap-8">
                         <div>
                            <p className="text-2xl font-black italic text-blue-400 mb-2 uppercase">Google Meet Signal</p>
                            <p className="text-sm text-white/40 font-mono truncate max-w-sm">{viewingClass.meetLink}</p>
                         </div>
                         <a href={viewingClass.meetLink} target="_blank" className="px-12 py-5 rounded-2xl bg-blue-500 text-white font-black italic uppercase tracking-tighter text-xl shadow-[0_20px_40px_-10px_rgba(59,130,246,0.3)] transition-all hover:scale-105 active:scale-95">TAKE DECK CONTROL</a>
                      </div>
                   </div>

                   <div className="space-y-8">
                      <h4 className="text-xs font-black uppercase text-white/20 tracking-[0.5em] border-b border-white/5 pb-4">HUB SIGNAL ARCHIVE</h4>
                      <div className="grid grid-cols-1 gap-6">
                        {viewingClass.youtubeLinks.map((link, i) => (
                           <div key={i} className="p-8 rounded-[2rem] bg-white/5 border border-white/10 group hover:border-brand-coral/40 transition-all flex items-center justify-between">
                              <div className="flex items-center gap-6">
                                 <div className="w-14 h-14 rounded-2xl bg-brand-coral/20 flex items-center justify-center text-brand-coral">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"/><polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"/></svg>
                                 </div>
                                 <div>
                                    <p className="text-xl font-bold text-white/80">Archived Session #{i+1}</p>
                                    <p className="text-xs text-white/30 font-mono mt-1">{link}</p>
                                 </div>
                              </div>
                              <a href={link} target="_blank" className="px-8 py-3 rounded-xl bg-white/5 text-xs font-black uppercase tracking-widest hover:bg-brand-coral hover:text-white transition-all italic">Launch Archive</a>
                           </div>
                        ))}
                        {viewingClass.youtubeLinks.length === 0 && (
                          <div className="py-20 text-center border-2 border-dashed border-white/5 rounded-[3rem] text-white/10 font-bold italic">Archive database is currently empty.</div>
                        )}
                      </div>
                   </div>
                 </div>

                 {/* Hub System Ops */}
                 <div className="col-span-1 md:col-span-5 space-y-12">
                   <div className="glass rounded-[3rem] p-10 border border-white/10 shadow-2xl bg-brand-dark/40">
                      <h4 className="text-xs font-black text-white/40 uppercase tracking-[0.4em] mb-8 border-b border-white/5 pb-6">Operational Status</h4>
                      <div className="space-y-8">
                         <div className="flex gap-6">
                            <div className="w-2.5 h-auto bg-green-500 rounded-full shrink-0 shadow-[0_0_15px_rgba(34,197,94,0.5)]"></div>
                            <div>
                               <p className="text-xs font-black uppercase tracking-widest text-white/30 mb-1">Signal Status</p>
                               <p className="text-xl font-bold text-green-500">OPTIMAL / ACTIVE</p>
                            </div>
                         </div>
                         <div className="flex gap-6">
                            <div className="w-2.5 h-auto bg-brand-pink rounded-full shrink-0 shadow-[0_0_15px_rgba(193,75,158,0.5)]"></div>
                            <div>
                               <p className="text-xs font-black uppercase tracking-widest text-white/30 mb-1">Station Type</p>
                               <p className="text-xl font-bold text-white/90 uppercase">Enterprise Training Hub</p>
                            </div>
                         </div>
                      </div>
                   </div>

                   <div className="flex flex-col gap-5 pt-4">
                      <button onClick={() => { setViewingClass(null); openEdit(viewingClass); }} className="w-full py-7 rounded-[2.5rem] bg-white text-brand-obsidian font-black text-2xl shadow-xl hover:scale-105 transition-all uppercase italic tracking-tighter">RECONFIGURE PROTOCOLS</button>
                      <button className="w-full py-7 rounded-[2.5rem] bg-brand-red/10 border-2 border-brand-red/30 text-brand-red font-black text-2xl hover:bg-brand-red/20 transition-all uppercase italic tracking-tighter">TERMINATE HUB COMMAND</button>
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

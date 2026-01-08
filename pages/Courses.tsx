
import React, { useState } from 'react';
import { useApp } from '../store/AppContext';
import { Department, Course, CourseSegment } from '../types';

export const Courses: React.FC = () => {
  const { state, dispatch } = useApp();
  const [activeTab, setActiveTab] = useState<'DEPARTMENTS' | 'COURSES' | 'SEGMENTS'>('DEPARTMENTS');
  
  // Modals
  const [showDepModal, setShowDepModal] = useState(false);
  const [showCourseModal, setShowCourseModal] = useState(false);
  const [showSegModal, setShowSegModal] = useState(false);

  // Edit States
  const [editingDep, setEditingDep] = useState<Department | null>(null);
  const [editingCourse, setEditingCourse] = useState<Course | null>(null);
  const [editingSeg, setEditingSeg] = useState<CourseSegment | null>(null);

  // Form Data States
  const [depForm, setDepForm] = useState<Partial<Department>>({ department_code: '', department_name: '', department_description: '', is_active: true });
  const [courseForm, setCourseForm] = useState<Partial<Course>>({ course_code: '', course_name: '', course_description: '', department_id: '', is_active: true });
  const [segForm, setSegForm] = useState<Partial<CourseSegment>>({ 
    course_id: '', segment_type: 'GENERAL', fees_currency: 'INR', is_active: true, training_mode: 'Offline', placement_type: 'Assisted' 
  });

  const openAddDep = () => { setEditingDep(null); setDepForm({ department_code: '', department_name: '', department_description: '', is_active: true }); setShowDepModal(true); };
  const openEditDep = (d: Department) => { setEditingDep(d); setDepForm(d); setShowDepModal(true); };
  const deleteDep = (id: string) => { if (confirm('Delete department? All linked courses will be orphaned.')) dispatch({ type: 'DELETE_DEPARTMENT', payload: id }); };

  const openAddCourse = () => { setEditingCourse(null); setCourseForm({ course_code: '', course_name: '', course_description: '', department_id: '', is_active: true }); setShowCourseModal(true); };
  const openEditCourse = (c: Course) => { setEditingCourse(c); setCourseForm(c); setShowCourseModal(true); };
  const deleteCourse = (id: string) => { if (confirm('Delete course? All segments will be lost.')) dispatch({ type: 'DELETE_COURSE', payload: id }); };

  const openAddSeg = () => { setEditingSeg(null); setSegForm({ course_id: '', segment_type: 'GENERAL', fees_currency: 'INR', is_active: true, training_mode: 'Offline', placement_type: 'Assisted' }); setShowSegModal(true); };
  const openEditSeg = (s: CourseSegment) => { setEditingSeg(s); setSegForm(s); setShowSegModal(true); };
  const deleteSeg = (id: string) => { if (confirm('Delete this segment?')) dispatch({ type: 'DELETE_SEGMENT', payload: id }); };

  const saveDep = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingDep) {
      dispatch({ type: 'UPDATE_DEPARTMENT', payload: { ...editingDep, ...depForm, updated_at: new Date().toISOString() } as Department });
    } else {
      dispatch({ type: 'ADD_DEPARTMENT', payload: { ...depForm, department_id: Math.random().toString(36).substr(2, 6), created_at: new Date().toISOString(), updated_at: new Date().toISOString() } as Department });
    }
    setShowDepModal(false);
  };

  const saveCourse = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingCourse) {
      dispatch({ type: 'UPDATE_COURSE', payload: { ...editingCourse, ...courseForm, updated_at: new Date().toISOString() } as Course });
    } else {
      dispatch({ type: 'ADD_COURSE', payload: { ...courseForm, course_id: Math.random().toString(36).substr(2, 6), created_at: new Date().toISOString(), updated_at: new Date().toISOString() } as Course });
    }
    setShowCourseModal(false);
  };

  const saveSeg = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingSeg) {
      dispatch({ type: 'UPDATE_SEGMENT', payload: { ...editingSeg, ...segForm } as CourseSegment });
    } else {
      dispatch({ type: 'ADD_SEGMENT', payload: { ...segForm, segment_id: Math.random().toString(36).substr(2, 6), created_at: new Date().toISOString() } as CourseSegment });
    }
    setShowSegModal(false);
  };

  return (
    <div className="p-8 space-y-10 animate-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
          <h2 className="text-5xl font-black tracking-tight text-white mb-2 italic">Curriculum Hub</h2>
          <p className="text-white/50 font-bold uppercase tracking-[0.2em] text-xs">Managing Departments, Flight Courses, and Elite Segments</p>
        </div>
        <div className="flex gap-2 p-1 bg-brand-obsidian/50 border border-white/5 rounded-[1.5rem] shadow-2xl">
          {(['DEPARTMENTS', 'COURSES', 'SEGMENTS'] as const).map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-8 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all ${activeTab === tab ? 'bg-brand-pink text-white shadow-lg' : 'text-white/40 hover:text-white'}`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Main Content Area */}
      <div className="space-y-8 pb-32">
        {activeTab === 'DEPARTMENTS' && (
          <section className="animate-in fade-in duration-500">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-bold uppercase tracking-widest text-brand-pink">Department Control</h3>
              <button onClick={openAddDep} className="px-6 py-2 bg-brand-pink text-white rounded-xl text-xs font-black uppercase tracking-tighter hover:scale-105 transition-all">Add Department</button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {state.departments.map(d => (
                <div key={d.department_id} className="glass p-8 rounded-[2rem] border border-white/5 group hover:border-brand-pink/30 transition-all">
                  <div className="flex justify-between items-start mb-6">
                    <span className="mono bg-white/5 px-3 py-1 rounded text-brand-pink font-bold text-xs">{d.department_code}</span>
                    <div className="flex gap-2">
                      <button onClick={() => openEditDep(d)} className="text-white/30 hover:text-white p-2 bg-white/5 rounded-lg">
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>
                      </button>
                      <button onClick={() => deleteDep(d.department_id)} className="text-white/30 hover:text-brand-red p-2 bg-white/5 rounded-lg">
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
                      </button>
                    </div>
                  </div>
                  <h4 className="text-2xl font-black italic mb-2 tracking-tight">{d.department_name}</h4>
                  <p className="text-sm text-white/50 leading-relaxed h-12 overflow-hidden">{d.department_description}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {activeTab === 'COURSES' && (
          <section className="animate-in fade-in duration-500">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-bold uppercase tracking-widest text-brand-purple">Flight Courses</h3>
              <button onClick={openAddCourse} className="px-6 py-2 bg-brand-purple text-white rounded-xl text-xs font-black uppercase tracking-tighter hover:scale-105 transition-all">Create Course</button>
            </div>
            <div className="glass rounded-[2rem] overflow-hidden">
              <table className="w-full text-left">
                <thead className="bg-white/5 border-b border-white/5 text-[10px] uppercase font-black tracking-widest text-white/40">
                  <tr>
                    <th className="px-8 py-5">Course / Code</th>
                    <th className="px-8 py-5">Department</th>
                    <th className="px-8 py-5">Status</th>
                    <th className="px-8 py-5 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {state.courses.map(c => (
                    <tr key={c.course_id} className="hover:bg-white/5 transition-all group">
                      <td className="px-8 py-6">
                        <p className="font-bold text-lg group-hover:text-brand-purple transition-colors">{c.course_name}</p>
                        <p className="text-[10px] text-white/30 uppercase font-black">{c.course_code}</p>
                      </td>
                      <td className="px-8 py-6">
                        <span className="text-xs font-bold text-white/60">
                          {state.departments.find(d => d.department_id === c.department_id)?.department_name || 'N/A'}
                        </span>
                      </td>
                      <td className="px-8 py-6">
                        <span className={`px-2 py-1 rounded text-[8px] font-black uppercase ${c.is_active ? 'bg-green-500/10 text-green-500 border border-green-500/20' : 'bg-white/5 text-white/30'}`}>
                          {c.is_active ? 'ACTIVE' : 'INACTIVE'}
                        </span>
                      </td>
                      <td className="px-8 py-6 text-right">
                        <div className="flex justify-end gap-2">
                          <button onClick={() => openEditCourse(c)} className="p-2 bg-white/5 rounded-xl text-white/30 hover:text-white transition-all">
                            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>
                          </button>
                          <button onClick={() => deleteCourse(c.course_id)} className="p-2 bg-white/5 rounded-xl text-white/30 hover:text-brand-red transition-all">
                            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {activeTab === 'SEGMENTS' && (
          <section className="animate-in fade-in duration-500">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-bold uppercase tracking-widest text-brand-coral">Course Segments</h3>
              <button onClick={openAddSeg} className="px-6 py-2 bg-brand-coral text-white rounded-xl text-xs font-black uppercase tracking-tighter hover:scale-105 transition-all">New Segment</button>
            </div>
            <div className="grid grid-cols-1 gap-8">
              {state.segments.map(s => {
                const course = state.courses.find(c => c.course_id === s.course_id);
                return (
                  <div key={s.segment_id} className="glass rounded-[3rem] p-1 border border-white/5 group hover:border-brand-coral/30 transition-all">
                    <div className="bg-brand-dark/30 rounded-[2.9rem] p-10 flex flex-col lg:flex-row gap-10">
                      <div className="lg:w-1/3">
                        <div className="flex items-center gap-3 mb-4">
                          <span className={`px-4 py-1.5 rounded-full text-[10px] font-black tracking-[0.2em] ${s.segment_type === 'EXECUTIVE' ? 'bg-brand-pink/20 text-brand-pink border border-brand-pink/20' : 'bg-blue-500/20 text-blue-400 border border-blue-500/20'}`}>
                            {s.segment_type}
                          </span>
                        </div>
                        <h4 className="text-3xl font-black italic tracking-tighter mb-2">{course?.course_name || 'Unlinked Course'}</h4>
                        <p className="text-4xl font-black text-white/90 mb-8 italic">₹{s.total_fees_amount?.toLocaleString()}</p>
                        
                        <div className="grid grid-cols-2 gap-4">
                          <div className="p-4 bg-white/5 rounded-2xl">
                             <p className="text-[10px] font-black uppercase text-white/20 tracking-widest mb-1">Start Date</p>
                             <p className="font-bold text-sm">{s.classes_starting_from ? new Date(s.classes_starting_from).toLocaleDateString() : 'TBA'}</p>
                          </div>
                          <div className="p-4 bg-white/5 rounded-2xl">
                             <p className="text-[10px] font-black uppercase text-white/20 tracking-widest mb-1">Success Rate</p>
                             <p className="font-bold text-sm text-green-500">{s.placement_rate_percentage}% Placement</p>
                          </div>
                        </div>
                      </div>

                      <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-8 border-l border-white/5 pl-10">
                         <div className="space-y-6">
                            <h5 className="text-[10px] font-black uppercase tracking-widest text-brand-coral">Physical Standards</h5>
                            <div className="grid grid-cols-2 gap-4">
                               <div className="space-y-1">
                                  <p className="text-[9px] font-black uppercase text-white/20">Male Height</p>
                                  <p className="text-sm font-bold text-white/60">{s.male_min_height_cm}cm - {s.male_max_height_cm}cm</p>
                               </div>
                               <div className="space-y-1">
                                  <p className="text-[9px] font-black uppercase text-white/20">Female Height</p>
                                  <p className="text-sm font-bold text-white/60">{s.female_min_height_cm}cm - {s.female_max_height_cm}cm</p>
                               </div>
                            </div>
                            <div className="space-y-1">
                               <p className="text-[9px] font-black uppercase text-white/20">Vision Standard</p>
                               <p className="text-sm font-bold text-white/60">{s.male_vision_standard || 'Aviation Ready'}</p>
                            </div>
                         </div>
                         <div className="space-y-6">
                            <h5 className="text-[10px] font-black uppercase tracking-widest text-brand-coral">Eligibility & Mode</h5>
                            <div className="space-y-3">
                               <div className="flex gap-2 items-center">
                                  <div className="w-1.5 h-1.5 rounded-full bg-brand-pink"></div>
                                  <p className="text-xs font-medium text-white/70">{s.educational_qualification}</p>
                               </div>
                               <div className="flex gap-2 items-center">
                                  <div className="w-1.5 h-1.5 rounded-full bg-brand-coral"></div>
                                  <p className="text-xs font-medium text-white/70">{s.training_mode} Learning Hub</p>
                               </div>
                               <div className="flex gap-2 items-center">
                                  <div className="w-1.5 h-1.5 rounded-full bg-blue-500"></div>
                                  <p className="text-xs font-medium text-white/70">{s.placement_type} Outcomes</p>
                               </div>
                            </div>
                         </div>
                      </div>

                      <div className="flex flex-col gap-3 justify-center shrink-0">
                         <button onClick={() => openEditSeg(s)} className="p-4 bg-white/5 rounded-2xl hover:bg-white/10 transition-all text-white/30 hover:text-white">
                            <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>
                         </button>
                         <button onClick={() => deleteSeg(s.segment_id)} className="p-4 bg-white/5 rounded-2xl hover:bg-brand-red/20 transition-all text-white/30 hover:text-brand-red">
                            <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
                         </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        )}
      </div>

      {/* --- MODALS --- */}

      {/* Department Modal */}
      {showDepModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-brand-obsidian/90 backdrop-blur-xl p-8">
           <form onSubmit={saveDep} className="glass w-full max-w-2xl rounded-[3rem] p-12 border border-white/10 animate-in zoom-in-95 duration-300">
              <h3 className="text-4xl font-black italic mb-8 uppercase tracking-tighter">{editingDep ? 'Mod Department' : 'New Department'}</h3>
              <div className="space-y-6">
                 <div className="grid grid-cols-2 gap-6">
                    <div className="space-y-2">
                       <label className="text-[10px] font-black uppercase text-white/30 tracking-widest ml-1">Dept Code</label>
                       <input type="text" required value={depForm.department_code} className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:border-brand-pink outline-none font-bold" onChange={e => setDepForm({...depForm, department_code: e.target.value})} />
                    </div>
                    <div className="space-y-2">
                       <label className="text-[10px] font-black uppercase text-white/30 tracking-widest ml-1">Dept Name</label>
                       <input type="text" required value={depForm.department_name} className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:border-brand-pink outline-none font-bold" onChange={e => setDepForm({...depForm, department_name: e.target.value})} />
                    </div>
                 </div>
                 <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase text-white/30 tracking-widest ml-1">Operational Description</label>
                    <textarea rows={4} value={depForm.department_description} className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:border-brand-pink outline-none font-bold resize-none" onChange={e => setDepForm({...depForm, department_description: e.target.value})}></textarea>
                 </div>
                 <div className="flex gap-4 pt-4">
                    <button type="submit" className="flex-1 py-5 rounded-2xl bg-brand-pink text-white font-black italic uppercase tracking-tighter">Commit Record</button>
                    <button type="button" onClick={() => setShowDepModal(false)} className="px-10 py-5 rounded-2xl bg-white/5 text-white/40 font-bold uppercase text-xs">Cancel</button>
                 </div>
              </div>
           </form>
        </div>
      )}

      {/* Course Modal */}
      {showCourseModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-brand-obsidian/90 backdrop-blur-xl p-8">
           <form onSubmit={saveCourse} className="glass w-full max-w-2xl rounded-[3rem] p-12 border border-white/10 animate-in zoom-in-95 duration-300">
              <h3 className="text-4xl font-black italic mb-8 uppercase tracking-tighter text-brand-purple">{editingCourse ? 'Mod Course' : 'New Course'}</h3>
              <div className="space-y-6">
                 <div className="grid grid-cols-2 gap-6">
                    <div className="space-y-2">
                       <label className="text-[10px] font-black uppercase text-white/30 tracking-widest ml-1">Course Code</label>
                       <input type="text" required value={courseForm.course_code} className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:border-brand-purple outline-none font-bold" onChange={e => setCourseForm({...courseForm, course_code: e.target.value})} />
                    </div>
                    <div className="space-y-2">
                       <label className="text-[10px] font-black uppercase text-white/30 tracking-widest ml-1">Course Name</label>
                       <input type="text" required value={courseForm.course_name} className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:border-brand-purple outline-none font-bold" onChange={e => setCourseForm({...courseForm, course_name: e.target.value})} />
                    </div>
                 </div>
                 <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase text-white/30 tracking-widest ml-1">Assign Department</label>
                    <select required value={courseForm.department_id} className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:border-brand-purple outline-none font-bold appearance-none" onChange={e => setCourseForm({...courseForm, department_id: e.target.value})}>
                       <option value="">Select Department Hub</option>
                       {state.departments.map(d => <option key={d.department_id} value={d.department_id}>{d.department_name}</option>)}
                    </select>
                 </div>
                 <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase text-white/30 tracking-widest ml-1">Course Curriculum Summary</label>
                    <textarea rows={4} value={courseForm.course_description} className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:border-brand-purple outline-none font-bold resize-none" onChange={e => setCourseForm({...courseForm, course_description: e.target.value})}></textarea>
                 </div>
                 <div className="flex gap-4 pt-4">
                    <button type="submit" className="flex-1 py-5 rounded-2xl bg-brand-purple text-white font-black italic uppercase tracking-tighter">Deploy Blueprint</button>
                    <button type="button" onClick={() => setShowCourseModal(false)} className="px-10 py-5 rounded-2xl bg-white/5 text-white/40 font-bold uppercase text-xs">Cancel</button>
                 </div>
              </div>
           </form>
        </div>
      )}

      {/* Segment Modal - THE BIG ONE */}
      {showSegModal && (
        <div className="fixed inset-0 z-[100] flex flex-col bg-brand-obsidian animate-in slide-in-from-right duration-500 overflow-hidden">
           <header className="flex justify-between items-center px-16 py-10 border-b border-white/5 bg-brand-obsidian shrink-0">
             <div>
               <h3 className="text-5xl font-black tracking-tight text-white mb-2 italic uppercase">{editingSeg ? 'Mod Segment Matrix' : 'New Segment Matrix'}</h3>
               <p className="text-white/30 font-bold uppercase tracking-[0.3em] text-xs">Flight Ready Specification</p>
             </div>
             <button onClick={() => setShowSegModal(false)} className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center text-white/50 hover:text-white hover:bg-white/10 border border-white/10"><svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg></button>
           </header>
           
           <form onSubmit={saveSeg} className="flex-1 overflow-y-auto px-16 py-16 scroll-smooth">
              <div className="max-w-[1600px] mx-auto grid grid-cols-1 lg:grid-cols-3 gap-20">
                 
                 {/* 01: Global Metrics */}
                 <div className="space-y-12">
                    <div className="flex items-center gap-4 border-b border-brand-pink pb-4"><span className="text-4xl font-black italic text-brand-pink opacity-30 tracking-tighter">01</span><h4 className="text-2xl font-black uppercase tracking-widest text-brand-pink">Global Metrics</h4></div>
                    <div className="space-y-8">
                       <div className="space-y-2">
                          <label className="text-xs font-black uppercase text-white/30 tracking-widest">Parent Course</label>
                          <select required value={segForm.course_id} className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:border-brand-pink outline-none font-bold" onChange={e => setSegForm({...segForm, course_id: e.target.value})}>
                             <option value="">Select Course</option>
                             {state.courses.map(c => <option key={c.course_id} value={c.course_id}>{c.course_name}</option>)}
                          </select>
                       </div>
                       <div className="space-y-2">
                          <label className="text-xs font-black uppercase text-white/30 tracking-widest">Segment Class</label>
                          <select required value={segForm.segment_type} className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:border-brand-pink outline-none font-bold" onChange={e => setSegForm({...segForm, segment_type: e.target.value as any})}>
                             <option value="GENERAL">GENERAL CABIN</option>
                             <option value="EXECUTIVE">EXECUTIVE DECK</option>
                          </select>
                       </div>
                       <div className="space-y-2">
                          <label className="text-xs font-black uppercase text-white/30 tracking-widest">Total Retainer (Fees)</label>
                          <input type="number" required value={segForm.total_fees_amount} className="w-full bg-brand-pink/5 border-2 border-brand-pink/20 rounded-2xl px-8 py-6 focus:border-brand-pink outline-none font-black text-3xl text-brand-pink" onChange={e => setSegForm({...segForm, total_fees_amount: parseFloat(e.target.value)})} />
                       </div>
                       <div className="space-y-2">
                          <label className="text-xs font-black uppercase text-white/30 tracking-widest">Installment Protocol</label>
                          <textarea rows={3} value={segForm.installment_policy} className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 outline-none resize-none font-bold" onChange={e => setSegForm({...segForm, installment_policy: e.target.value})}></textarea>
                       </div>
                    </div>
                 </div>

                 {/* 02: Physical & Medical */}
                 <div className="space-y-12">
                    <div className="flex items-center gap-4 border-b border-brand-purple pb-4"><span className="text-4xl font-black italic text-brand-purple opacity-30 tracking-tighter">02</span><h4 className="text-2xl font-black uppercase tracking-widest text-brand-purple">Biometrics</h4></div>
                    <div className="space-y-10">
                       <div className="space-y-4">
                          <h5 className="text-[10px] font-black uppercase text-white/40 tracking-[0.3em]">Male Standards</h5>
                          <div className="grid grid-cols-2 gap-4">
                             <input type="number" placeholder="Min H (cm)" className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm outline-none font-bold" value={segForm.male_min_height_cm} onChange={e => setSegForm({...segForm, male_min_height_cm: parseFloat(e.target.value)})} />
                             <input type="number" placeholder="Max H (cm)" className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm outline-none font-bold" value={segForm.male_max_height_cm} onChange={e => setSegForm({...segForm, male_max_height_cm: parseFloat(e.target.value)})} />
                             <input type="number" placeholder="Min W (kg)" className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm outline-none font-bold" value={segForm.male_min_weight_kg} onChange={e => setSegForm({...segForm, male_min_weight_kg: parseFloat(e.target.value)})} />
                             <input type="number" placeholder="Max W (kg)" className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm outline-none font-bold" value={segForm.male_max_weight_kg} onChange={e => setSegForm({...segForm, male_max_weight_kg: parseFloat(e.target.value)})} />
                          </div>
                          <input type="text" placeholder="Male Vision Standard" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm outline-none font-bold" value={segForm.male_vision_standard} onChange={e => setSegForm({...segForm, male_vision_standard: e.target.value})} />
                       </div>
                       <div className="space-y-4">
                          <h5 className="text-[10px] font-black uppercase text-white/40 tracking-[0.3em]">Female Standards</h5>
                          <div className="grid grid-cols-2 gap-4">
                             <input type="number" placeholder="Min H (cm)" className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm outline-none font-bold" value={segForm.female_min_height_cm} onChange={e => setSegForm({...segForm, female_min_height_cm: parseFloat(e.target.value)})} />
                             <input type="number" placeholder="Max H (cm)" className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm outline-none font-bold" value={segForm.female_max_height_cm} onChange={e => setSegForm({...segForm, female_max_height_cm: parseFloat(e.target.value)})} />
                             <input type="number" placeholder="Min W (kg)" className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm outline-none font-bold" value={segForm.female_min_weight_kg} onChange={e => setSegForm({...segForm, female_min_weight_kg: parseFloat(e.target.value)})} />
                             <input type="number" placeholder="Max W (kg)" className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm outline-none font-bold" value={segForm.female_max_weight_kg} onChange={e => setSegForm({...segForm, female_max_weight_kg: parseFloat(e.target.value)})} />
                          </div>
                          <input type="text" placeholder="Female Vision Standard" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm outline-none font-bold" value={segForm.female_vision_standard} onChange={e => setSegForm({...segForm, female_vision_standard: e.target.value})} />
                       </div>
                       <div className="space-y-2 pt-4">
                          <label className="text-xs font-black uppercase text-white/30 tracking-widest">Educational Pre-requisite</label>
                          <input type="text" value={segForm.educational_qualification} className="w-full bg-white/5 border border-white/10 rounded-xl px-6 py-4 outline-none font-bold" onChange={e => setSegForm({...segForm, educational_qualification: e.target.value})} />
                       </div>
                    </div>
                 </div>

                 {/* 03: Outcomes & Logic */}
                 <div className="space-y-12">
                    <div className="flex items-center gap-4 border-b border-brand-coral pb-4"><span className="text-4xl font-black italic text-brand-coral opacity-30 tracking-tighter">03</span><h4 className="text-2xl font-black uppercase tracking-widest text-brand-coral">Operations</h4></div>
                    <div className="space-y-8">
                       <div className="space-y-2">
                          <label className="text-xs font-black uppercase text-white/30 tracking-widest">Training Mode</label>
                          <select value={segForm.training_mode} className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 outline-none font-bold appearance-none cursor-pointer" onChange={e => setSegForm({...segForm, training_mode: e.target.value as any})}>
                             <option value="Offline">Offline Station</option>
                             <option value="Online">Cloud Simulation</option>
                             <option value="Hybrid">Hybrid Deployment</option>
                          </select>
                       </div>
                       <div className="space-y-2">
                          <label className="text-xs font-black uppercase text-white/30 tracking-widest">Placement Protocol</label>
                          <select value={segForm.placement_type} className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 outline-none font-bold appearance-none cursor-pointer" onChange={e => setSegForm({...segForm, placement_type: e.target.value as any})}>
                             <option value="Assisted">Career Assisted</option>
                             <option value="Guaranteed">Career Guaranteed</option>
                          </select>
                       </div>
                       <div className="space-y-2">
                          <label className="text-xs font-black uppercase text-white/30 tracking-widest">Deployment Rate (%)</label>
                          <input type="number" value={segForm.placement_rate_percentage} className="w-full bg-green-500/5 border border-green-500/10 rounded-2xl px-6 py-4 outline-none font-black text-2xl text-green-500" onChange={e => setSegForm({...segForm, placement_rate_percentage: parseFloat(e.target.value)})} />
                       </div>
                       <div className="space-y-2">
                          <label className="text-xs font-black uppercase text-white/30 tracking-widest">Launch Date</label>
                          <input type="date" value={segForm.classes_starting_from} className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 outline-none font-bold" onChange={e => setSegForm({...segForm, classes_starting_from: e.target.value})} />
                       </div>
                    </div>
                 </div>
              </div>

              <div className="max-w-[1600px] mx-auto mt-24 pb-32">
                 <button type="submit" className="w-full py-8 rounded-[3rem] bg-gradient-to-r from-brand-pink via-brand-purple to-brand-coral text-white font-black text-3xl shadow-2xl hover:scale-[1.01] active:scale-95 transition-all uppercase italic tracking-tighter">Authorize Segment Protocol</button>
              </div>
           </form>
        </div>
      )}
    </div>
  );
};

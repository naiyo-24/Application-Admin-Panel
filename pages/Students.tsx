
import React, { useState, useMemo } from 'react';
import { useApp } from '../store/AppContext';
import { Student, UserRole, PaymentStatus } from '../types';

export const Students: React.FC = () => {
  const { state, dispatch } = useApp();
  const [showModal, setShowModal] = useState(false);
  const [editingStudent, setEditingStudent] = useState<Student | null>(null);
  const [viewingStudent, setViewingStudent] = useState<Student | null>(null);
  
  // Filters & Search
  const [searchTerm, setSearchTerm] = useState('');
  const [courseFilter, setCourseFilter] = useState('ALL');
  const [yearFilter, setYearFilter] = useState('ALL');

  // Fix: Added missing Student properties to initial form state
  const initialFormData = {
    name: '', email: '', phone: '', studentCode: '',
    classroomId: '', courseId: '', enrolledDate: new Date().toISOString().split('T')[0],
    totalPaid: 0, totalPending: 0, feeStatus: PaymentStatus.PENDING,
    address: '',
    totalSemesters: 4,
    currentSemester: 1
  };

  const [formData, setFormData] = useState(initialFormData);

  const openAdd = () => {
    setEditingStudent(null);
    setFormData(initialFormData);
    setShowModal(true);
  };

  // Fix: Sync all Student properties to form data when editing
  const openEdit = (s: Student) => {
    setEditingStudent(s);
    setFormData({
      name: s.name,
      email: s.email,
      phone: s.phone,
      studentCode: s.studentCode,
      classroomId: s.classroomId,
      courseId: s.courseId,
      enrolledDate: s.enrolledDate,
      totalPaid: s.totalPaid,
      totalPending: s.totalPending,
      feeStatus: s.feeStatus,
      address: s.address || '',
      totalSemesters: s.totalSemesters,
      currentSemester: s.currentSemester
    });
    setShowModal(true);
  };

  // Fix: Ensure all mandatory Student properties are populated during save
  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingStudent) {
      const updatedS: Student = {
        ...editingStudent,
        ...formData,
        totalCourseFees: formData.totalPaid + formData.totalPending
      };
      dispatch({ type: 'UPDATE_STUDENT', payload: updatedS });
    } else {
      const newS: Student = {
        id: Math.random().toString(36).substr(2, 9),
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        studentCode: formData.studentCode || `VW-S-${Math.floor(1000 + Math.random() * 9000)}`,
        role: UserRole.STUDENT,
        status: 'ACTIVE',
        classroomId: formData.classroomId,
        courseId: formData.courseId,
        enrolledDate: formData.enrolledDate,
        feeStatus: formData.feeStatus,
        totalPaid: formData.totalPaid,
        totalPending: formData.totalPending,
        address: formData.address,
        // Fix: Added missing required properties for Student type
        totalCourseFees: formData.totalPaid + formData.totalPending,
        totalSemesters: formData.totalSemesters,
        currentSemester: formData.currentSemester,
      };
      dispatch({ type: 'ADD_STUDENT', payload: newS });
    }
    setShowModal(false);
  };

  const terminateStudent = (id: string) => {
    if (confirm('Terminate student access? This will revoke all platform permissions.')) {
      dispatch({ type: 'TERMINATE_STUDENT', payload: id });
    }
  };

  const filteredStudents = useMemo(() => {
    return state.students.filter(s => {
      const matchesSearch = s.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                           s.studentCode.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCourse = courseFilter === 'ALL' || s.courseId === courseFilter;
      const matchesYear = yearFilter === 'ALL' || s.enrolledDate.startsWith(yearFilter);
      return matchesSearch && matchesCourse && matchesYear;
    });
  }, [state.students, searchTerm, courseFilter, yearFilter]);

  const uniqueYears = useMemo(() => {
    const years = state.students.map(s => s.enrolledDate.split('-')[0]);
    return Array.from(new Set(years)).sort((a, b) => b.localeCompare(a));
  }, [state.students]);

  return (
    <div className="p-8 space-y-8 animate-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
          <h2 className="text-4xl font-bold tracking-tight">Cadet Command</h2>
          <p className="text-white/50">Oversee student enrollment, mission status, and financial clearance.</p>
        </div>
        <button 
          onClick={openAdd}
          className="px-8 py-3 rounded-2xl bg-gradient-to-r from-brand-pink to-brand-purple text-white font-black shadow-xl shadow-brand-pink/20 hover:scale-105 transition-all uppercase italic tracking-tighter"
        >
          Enlist New Cadet
        </button>
      </div>

      {/* Filters & Search Hub */}
      <div className="glass p-8 rounded-[2.5rem] flex flex-wrap gap-6 items-end border border-white/5 shadow-2xl">
        <div className="flex-1 min-w-[300px] space-y-2">
          <label className="text-[10px] font-black uppercase tracking-[0.3em] text-white/30 ml-1">Universal Search</label>
          <div className="relative">
            <input 
              type="text" 
              placeholder="Search by Name or Cadet Code..." 
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
              className="w-full bg-brand-obsidian/50 border border-white/10 rounded-2xl px-12 py-4 focus:border-brand-pink outline-none transition-all font-bold text-lg"
            />
            <svg className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20" xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
          </div>
        </div>
        
        <div className="w-64 space-y-2">
          <label className="text-[10px] font-black uppercase tracking-[0.3em] text-white/30 ml-1">Module Stream</label>
          <select 
            value={courseFilter}
            onChange={e => setCourseFilter(e.target.value)}
            className="w-full bg-brand-obsidian/50 border border-white/10 rounded-2xl px-6 py-4 focus:border-brand-pink outline-none cursor-pointer font-bold"
          >
            <option value="ALL">All Courses</option>
            {/* Fix property access on Course interface */}
            {state.courses.map(c => (
              <option key={c.course_id} value={c.course_id}>{c.course_name}</option>
            ))}
          </select>
        </div>

        <div className="w-48 space-y-2">
          <label className="text-[10px] font-black uppercase tracking-[0.3em] text-white/30 ml-1">Enlistment Year</label>
          <select 
            value={yearFilter}
            onChange={e => setYearFilter(e.target.value)}
            className="w-full bg-brand-obsidian/50 border border-white/10 rounded-2xl px-6 py-4 focus:border-brand-pink outline-none cursor-pointer font-bold"
          >
            <option value="ALL">Any Year</option>
            {uniqueYears.map(y => (
              <option key={y} value={y}>{y}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="glass rounded-[2rem] overflow-hidden shadow-2xl">
        <table className="w-full text-left">
          <thead>
            <tr className="bg-white/5 border-b border-white/5 text-white/40 text-xs uppercase tracking-widest font-black">
              <th className="px-8 py-6">Cadet Identity</th>
              <th className="px-8 py-6">Cadet Code</th>
              <th className="px-8 py-6">Assigned Hub (Batch)</th>
              <th className="px-8 py-6">Fee Status</th>
              <th className="px-8 py-6">Enlisted</th>
              <th className="px-8 py-6 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {filteredStudents.map((s) => (
              <tr key={s.id} className={`hover:bg-white/5 transition-all group ${s.status === 'TERMINATED' ? 'opacity-40' : ''}`}>
                <td className="px-8 py-6">
                  <div className="flex items-center gap-4">
                    <img src={`https://api.dicebear.com/7.x/initials/svg?seed=${s.name}`} className="w-12 h-12 rounded-2xl border border-white/10 shadow-lg" />
                    <div>
                      <p className="font-bold text-lg leading-tight group-hover:text-brand-pink transition-colors">{s.name}</p>
                      <p className="text-xs text-white/40">{s.email}</p>
                    </div>
                  </div>
                </td>
                <td className="px-8 py-6 font-mono font-bold text-brand-pink/80 tracking-tighter">{s.studentCode}</td>
                <td className="px-8 py-6 font-medium">
                  {state.classrooms.find(c => c.id === s.classroomId)?.name || 'Deployment Pending'}
                  {/* Fix property access on Course interface */}
                  <p className="text-[10px] text-brand-coral font-bold uppercase tracking-widest mt-0.5">
                    {state.courses.find(crs => crs.course_id === s.courseId)?.course_name}
                  </p>
                </td>
                <td className="px-8 py-6">
                  <span className={`px-4 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-widest border ${
                    s.feeStatus === PaymentStatus.PAID ? 'bg-green-500/10 text-green-500 border-green-500/20' : 
                    s.feeStatus === PaymentStatus.PENDING ? 'bg-brand-coral/10 text-brand-coral border-brand-coral/20' : 
                    'bg-brand-red/10 text-brand-red border-brand-red/20'
                  }`}>
                    {s.feeStatus}
                  </span>
                </td>
                <td className="px-8 py-6 text-sm text-white/40 font-bold">{new Date(s.enrolledDate).toLocaleDateString()}</td>
                <td className="px-8 py-6 text-right">
                  <div className="flex justify-end gap-2">
                    <button onClick={() => setViewingStudent(s)} className="text-white/40 hover:text-white transition-colors p-2.5 rounded-xl hover:bg-white/10 border border-transparent hover:border-white/10 shadow-sm">
                      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>
                    </button>
                    <button onClick={() => openEdit(s)} className="text-white/40 hover:text-brand-pink transition-colors p-2.5 rounded-xl hover:bg-white/10 border border-transparent hover:border-white/10 shadow-sm">
                      <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>
                    </button>
                    <button onClick={() => terminateStudent(s.id)} className="text-white/40 hover:text-brand-red transition-colors p-2.5 rounded-xl hover:bg-white/10 border border-transparent hover:border-white/10 shadow-sm">
                      <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {filteredStudents.length === 0 && (
              <tr>
                <td colSpan={6} className="py-20 text-center text-white/20 font-bold italic">No cadets matching deployment parameters found.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Full-Screen Cadet Enlistment Form */}
      {showModal && (
        <div className="fixed inset-0 z-[100] flex flex-col bg-brand-obsidian animate-in slide-in-from-right duration-500 overflow-hidden">
          <header className="flex justify-between items-center px-16 py-10 border-b border-white/5 bg-brand-obsidian shrink-0">
            <div>
              <h3 className="text-5xl font-black tracking-tight text-white mb-2 italic uppercase">
                {editingStudent ? 'CADET RECONFIGURATION' : 'CADET ENLISTMENT'}
              </h3>
              <p className="text-white/30 font-bold uppercase tracking-[0.3em] text-xs">Clearance: Fleet Commander Hub</p>
            </div>
            <button 
              onClick={() => setShowModal(false)}
              className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center text-white/50 hover:text-white hover:bg-white/10 transition-all border border-white/10 shadow-2xl"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
            </button>
          </header>

          <form onSubmit={handleSave} className="flex-1 overflow-y-auto px-16 py-16 scroll-smooth">
            <div className="max-w-[1600px] mx-auto grid grid-cols-1 lg:grid-cols-3 gap-20">
              
              {/* Left Column: Personal Hub */}
              <div className="space-y-12">
                <div className="flex items-center gap-4 border-b border-brand-pink pb-4">
                  <span className="text-4xl font-black italic text-brand-pink opacity-30 tracking-tighter">01</span>
                  <h4 className="text-2xl font-black uppercase tracking-widest text-brand-pink">Identity Vault</h4>
                </div>
                <div className="space-y-8">
                  <div className="space-y-3">
                    <label className="text-xs font-black text-white/30 uppercase tracking-[0.3em] ml-1">Full Name</label>
                    <input type="text" required value={formData.name} className="w-full bg-white/5 border-2 border-white/5 rounded-[1.5rem] px-8 py-6 focus:border-brand-pink focus:bg-white/10 outline-none transition-all text-xl font-bold" placeholder="Cadet Name" onChange={e => setFormData({...formData, name: e.target.value})} />
                  </div>
                  <div className="space-y-3">
                    <label className="text-xs font-black text-white/30 uppercase tracking-[0.3em] ml-1">Communication Email</label>
                    <input type="email" required value={formData.email} className="w-full bg-white/5 border-2 border-white/5 rounded-[1.5rem] px-8 py-6 focus:border-brand-pink focus:bg-white/10 outline-none transition-all text-xl font-bold" placeholder="name@domain.com" onChange={e => setFormData({...formData, email: e.target.value})} />
                  </div>
                  <div className="space-y-3">
                    <label className="text-xs font-black text-white/30 uppercase tracking-[0.3em] ml-1">Emergency Signal (Phone)</label>
                    <input type="text" required value={formData.phone} className="w-full bg-white/5 border-2 border-white/5 rounded-[1.5rem] px-8 py-6 focus:border-brand-pink focus:bg-white/10 outline-none transition-all text-xl font-bold" placeholder="+91 XXXXX XXXXX" onChange={e => setFormData({...formData, phone: e.target.value})} />
                  </div>
                  <div className="space-y-3">
                    <label className="text-xs font-black text-white/30 uppercase tracking-[0.3em] ml-1">Base Residence (Address)</label>
                    <textarea rows={4} value={formData.address} className="w-full bg-white/5 border-2 border-white/5 rounded-[1.5rem] px-8 py-6 focus:border-brand-pink focus:bg-white/10 outline-none transition-all text-xl font-bold resize-none" placeholder="Residential Coordinates..." onChange={e => setFormData({...formData, address: e.target.value})}></textarea>
                  </div>
                </div>
              </div>

              {/* Center Column: Deployment Matrix */}
              <div className="space-y-12">
                <div className="flex items-center gap-4 border-b border-brand-purple pb-4">
                  <span className="text-4xl font-black italic text-brand-purple opacity-30 tracking-tighter">02</span>
                  <h4 className="text-2xl font-black uppercase tracking-widest text-brand-purple">Mission Matrix</h4>
                </div>
                <div className="space-y-8">
                  <div className="space-y-3">
                    <label className="text-xs font-black text-white/30 uppercase tracking-[0.3em] ml-1">Unique Cadet ID (VW-S-XXXX)</label>
                    <input type="text" value={formData.studentCode} className="w-full bg-white/5 border-2 border-white/5 rounded-[1.5rem] px-8 py-6 focus:border-brand-purple focus:bg-white/10 outline-none transition-all text-xl font-bold font-mono tracking-widest" placeholder="Auto-generates if empty" onChange={e => setFormData({...formData, studentCode: e.target.value})} />
                  </div>
                  <div className="space-y-3">
                    <label className="text-xs font-black text-white/30 uppercase tracking-[0.3em] ml-1">Module Assignment (Course)</label>
                    <select required value={formData.courseId} className="w-full bg-white/5 border-2 border-white/5 rounded-[1.5rem] px-8 py-6 focus:border-brand-purple focus:bg-white/10 outline-none transition-all text-xl font-bold appearance-none cursor-pointer" onChange={e => setFormData({...formData, courseId: e.target.value})}>
                      <option value="">Select Stream</option>
                      {/* Fix property access on Course interface */}
                      {state.courses.map(c => <option key={c.course_id} value={c.course_id}>{c.course_name}</option>)}
                    </select>
                  </div>
                  <div className="space-y-3">
                    <label className="text-xs font-black text-white/30 uppercase tracking-[0.3em] ml-1">Hub Assignment (Batch)</label>
                    <select required value={formData.classroomId} className="w-full bg-white/5 border-2 border-white/5 rounded-[1.5rem] px-8 py-6 focus:border-brand-purple focus:bg-white/10 outline-none transition-all text-xl font-bold appearance-none cursor-pointer" onChange={e => setFormData({...formData, classroomId: e.target.value})}>
                      <option value="">Select Hub</option>
                      {state.classrooms.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                    </select>
                  </div>
                  <div className="space-y-3">
                    <label className="text-xs font-black text-white/30 uppercase tracking-[0.3em] ml-1">Enlistment Date</label>
                    <input type="date" required value={formData.enrolledDate} className="w-full bg-white/5 border-2 border-white/5 rounded-[1.5rem] px-8 py-6 focus:border-brand-purple outline-none transition-all text-xl font-bold" onChange={e => setFormData({...formData, enrolledDate: e.target.value})} />
                  </div>
                </div>
              </div>

              {/* Right Column: Financial Core */}
              <div className="space-y-12">
                <div className="flex items-center gap-4 border-b border-brand-coral pb-4">
                  <span className="text-4xl font-black italic text-brand-coral opacity-30 tracking-tighter">03</span>
                  <h4 className="text-2xl font-black uppercase tracking-widest text-brand-coral">Fuel Reserve (Fees)</h4>
                </div>
                <div className="space-y-8">
                  <div className="space-y-3">
                    <label className="text-xs font-black text-white/30 uppercase tracking-[0.3em] ml-1">Ledger Status</label>
                    <select value={formData.feeStatus} className="w-full bg-white/5 border-2 border-white/5 rounded-[1.5rem] px-8 py-6 focus:border-brand-coral focus:bg-white/10 outline-none transition-all text-xl font-bold appearance-none cursor-pointer" onChange={e => setFormData({...formData, feeStatus: e.target.value as PaymentStatus})}>
                      <option value={PaymentStatus.PAID}>PAID (Cleared)</option>
                      <option value={PaymentStatus.PENDING}>PENDING (Active)</option>
                      <option value={PaymentStatus.OVERDUE}>OVERDUE (Alert)</option>
                    </select>
                  </div>
                  {/* Fix: Added UI for totalSemesters and currentSemester */}
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-3">
                      <label className="text-xs font-black text-white/30 uppercase tracking-[0.3em] ml-1">Total Semesters</label>
                      <input type="number" required value={formData.totalSemesters} className="w-full bg-white/5 border-2 border-white/5 rounded-[1.5rem] px-8 py-6 focus:border-brand-coral outline-none transition-all font-bold text-xl" onChange={e => setFormData({...formData, totalSemesters: parseInt(e.target.value)})} />
                    </div>
                    <div className="space-y-3">
                      <label className="text-xs font-black text-white/30 uppercase tracking-[0.3em] ml-1">Start Semester</label>
                      <input type="number" required value={formData.currentSemester} className="w-full bg-white/5 border-2 border-white/5 rounded-[1.5rem] px-8 py-6 focus:border-brand-coral outline-none transition-all font-bold text-xl" onChange={e => setFormData({...formData, currentSemester: parseInt(e.target.value)})} />
                    </div>
                  </div>
                  <div className="space-y-3">
                    <label className="text-xs font-black text-white/30 uppercase tracking-[0.3em] ml-1">Cleared Amount (₹)</label>
                    <input type="number" required value={formData.totalPaid} className="w-full bg-green-500/5 border-2 border-green-500/20 rounded-[1.5rem] px-8 py-6 focus:border-green-500 outline-none transition-all font-black text-3xl text-green-500" onChange={e => setFormData({...formData, totalPaid: parseInt(e.target.value)})} />
                  </div>
                  <div className="space-y-3">
                    <label className="text-xs font-black text-white/30 uppercase tracking-[0.3em] ml-1">Pending Balance (₹)</label>
                    <input type="number" required value={formData.totalPending} className="w-full bg-brand-coral/5 border-2 border-brand-coral/20 rounded-[1.5rem] px-8 py-6 focus:border-brand-coral outline-none transition-all font-black text-3xl text-brand-coral" onChange={e => setFormData({...formData, totalPending: parseInt(e.target.value)})} />
                  </div>
                  <div className="p-8 bg-white/5 rounded-[2rem] border border-white/10 border-dashed text-center">
                    <p className="text-[10px] font-black uppercase tracking-[0.2em] text-white/20 mb-2">Fleet Total Fee</p>
                    <p className="text-4xl font-black italic text-white/80">₹{(formData.totalPaid + formData.totalPending).toLocaleString()}</p>
                  </div>
                </div>
              </div>

            </div>
            
            <div className="max-w-[1600px] mx-auto mt-24 pb-32">
              <button type="submit" className="w-full py-8 rounded-[3rem] bg-gradient-to-r from-brand-pink via-brand-purple to-brand-coral text-white font-black text-3xl shadow-[0_30px_60px_-15px_rgba(193,75,158,0.4)] hover:scale-[1.02] transition-all uppercase italic tracking-tighter">
                {editingStudent ? 'AUTHORIZE CADET RE-DEPLOYMENT' : 'AUTHORIZE FLEET ENLISTMENT'}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Enhanced Cadet View Modal */}
      {viewingStudent && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center bg-brand-obsidian/95 backdrop-blur-3xl p-4 md:p-16">
          <div className="glass w-full max-w-6xl rounded-[4rem] p-0 shadow-2xl relative animate-in zoom-in-95 duration-500 overflow-hidden max-h-full flex flex-col border border-white/10">
             
             {/* Dynamic Header */}
             <div className="h-56 bg-gradient-to-r from-brand-purple via-brand-pink to-brand-coral relative shrink-0 flex items-center px-12 md:px-20 overflow-hidden">
                <div className="absolute top-0 right-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10"></div>
                <button 
                  onClick={() => setViewingStudent(null)}
                  className="absolute top-8 right-8 w-14 h-14 rounded-full bg-brand-obsidian/40 flex items-center justify-center text-white hover:bg-brand-obsidian transition-all z-[210] border border-white/10 shadow-2xl"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
                </button>

                <div className="relative z-10 w-full">
                  <h3 className="text-4xl md:text-7xl font-black italic tracking-tighter text-white drop-shadow-[0_10px_10px_rgba(0,0,0,0.5)] leading-tight uppercase select-none">
                    {viewingStudent.name}
                  </h3>
                  <div className="flex items-center gap-4 mt-6">
                    <span className="bg-brand-obsidian/40 backdrop-blur-md px-6 py-2 rounded-full font-black text-[10px] uppercase tracking-[0.3em] text-white border border-white/20">
                      FLEET CADET
                    </span>
                    <span className="bg-white/20 backdrop-blur-md px-6 py-2 rounded-full font-black text-[10px] uppercase tracking-[0.3em] text-white border border-white/20">
                      ID: {viewingStudent.studentCode}
                    </span>
                  </div>
                </div>
             </div>
             
             <div className="px-12 md:px-20 pb-20 overflow-y-auto relative flex-1">
               <div className="relative -mt-20 flex flex-col md:flex-row items-start md:items-end justify-between mb-16 z-[50]">
                 {/* Profile Photo Front Stacking */}
                 <div className="relative group z-[60]">
                    <img src={`https://api.dicebear.com/7.x/initials/svg?seed=${viewingStudent.name}`} className="w-44 h-44 md:w-56 md:h-56 rounded-[3.5rem] border-[10px] border-brand-obsidian object-cover shadow-[0_40px_80px_-15px_rgba(0,0,0,1)] transition-transform group-hover:scale-105 duration-500 bg-brand-dark" />
                    <div className="absolute -bottom-3 -right-3 w-14 h-14 bg-brand-pink rounded-2xl flex items-center justify-center border-4 border-brand-obsidian shadow-2xl">
                      <svg className="text-white" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>
                    </div>
                 </div>

                 <div className="flex flex-wrap gap-6 mt-8 md:mt-0 md:pb-4">
                    <div className="glass px-12 py-6 rounded-[2rem] text-center border border-white/10 shadow-2xl">
                       <p className="text-[10px] font-black uppercase tracking-[0.4em] text-white/30 mb-2">Fuel (Paid)</p>
                       <p className="text-4xl font-black italic text-green-500 tracking-tighter leading-none">
                         ₹{viewingStudent.totalPaid.toLocaleString()}
                       </p>
                    </div>
                    <div className="glass px-12 py-6 rounded-[2rem] text-center border border-white/10 shadow-2xl">
                       <p className="text-[10px] font-black uppercase tracking-[0.4em] text-white/30 mb-2">Reserve (Pending)</p>
                       <p className="text-4xl font-black italic text-brand-coral tracking-tighter leading-none">
                         ₹{viewingStudent.totalPending.toLocaleString()}
                       </p>
                    </div>
                 </div>
               </div>

               <div className="grid grid-cols-1 md:grid-cols-12 gap-16">
                 <div className="col-span-1 md:col-span-7 space-y-12">
                   <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-12 gap-y-10">
                      <div className="space-y-2">
                        <h4 className="text-xs font-black uppercase text-white/20 tracking-[0.3em]">Module Stream</h4>
                        {/* Fix property access on Course interface */}
                        <p className="text-2xl font-bold text-brand-pink">{state.courses.find(c => c.course_id === viewingStudent.courseId)?.course_name}</p>
                      </div>
                      <div className="space-y-2">
                        <h4 className="text-xs font-black uppercase text-white/20 tracking-[0.3em]">Assigned Hub</h4>
                        <p className="text-2xl font-bold text-white/90">{state.classrooms.find(c => c.id === viewingStudent.classroomId)?.name}</p>
                      </div>
                      <div className="space-y-2">
                        <h4 className="text-xs font-black uppercase text-white/20 tracking-[0.3em]">Signal Frequency</h4>
                        <p className="text-2xl font-bold text-white/90">{viewingStudent.phone}</p>
                      </div>
                      <div className="space-y-2">
                        <h4 className="text-xs font-black uppercase text-white/20 tracking-[0.3em]">Comms Channel</h4>
                        <p className="text-2xl font-bold text-white/90">{viewingStudent.email}</p>
                      </div>
                      <div className="col-span-1 sm:col-span-2 space-y-2 pt-8 border-t border-white/5">
                        <h4 className="text-xs font-black uppercase text-white/20 tracking-[0.3em]">Base Residence</h4>
                        <p className="text-xl text-white/60 leading-relaxed font-medium italic">
                          {viewingStudent.address || 'Deployment coordinates confirmed. No physical base modifications recorded.'}
                        </p>
                      </div>
                   </div>

                   <div className="bg-gradient-to-br from-brand-purple/10 to-transparent rounded-[3rem] p-12 border border-brand-purple/20 relative overflow-hidden group">
                      <h4 className="text-sm font-black text-brand-purple uppercase tracking-[0.5em] mb-8">FLEET ADMISSION LEDGER</h4>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 relative z-10">
                         <div className="p-6 bg-white/5 rounded-3xl border border-white/5">
                            <p className="text-[10px] uppercase font-black text-white/20 tracking-[0.3em] mb-2">Total Package</p>
                            <p className="text-3xl font-black italic text-white/80">₹{(viewingStudent.totalPaid + viewingStudent.totalPending).toLocaleString()}</p>
                         </div>
                         <div className="p-6 bg-brand-pink/5 rounded-3xl border border-brand-pink/10">
                            <p className="text-[10px] uppercase font-black text-brand-pink/40 tracking-[0.3em] mb-2">Fee Status</p>
                            <p className="text-3xl font-black italic text-brand-pink">{viewingStudent.feeStatus}</p>
                         </div>
                      </div>
                   </div>
                 </div>

                 <div className="col-span-1 md:col-span-5 space-y-12">
                   <div className="glass rounded-[3rem] p-10 border border-white/10 shadow-2xl bg-brand-dark/40">
                      <h4 className="text-xs font-black text-white/40 uppercase tracking-[0.4em] mb-8 border-b border-white/5 pb-6">Service Record</h4>
                      <div className="space-y-8">
                         <div className="flex gap-6">
                            <div className="w-2.5 h-auto bg-brand-pink rounded-full shrink-0 shadow-[0_0_15px_rgba(193,75,158,0.5)]"></div>
                            <div>
                               <p className="text-xs font-black uppercase tracking-widest text-white/30 mb-1">Enlisted Since</p>
                               <p className="text-xl font-bold text-white/90">{new Date(viewingStudent.enrolledDate).toLocaleDateString()}</p>
                            </div>
                         </div>
                         <div className="flex gap-6">
                            <div className="w-2.5 h-auto bg-green-500 rounded-full shrink-0 shadow-[0_0_15px_rgba(34,197,94,0.5)]"></div>
                            <div>
                               <p className="text-xs font-black uppercase tracking-widest text-white/30 mb-1">Status Level</p>
                               <p className="text-2xl font-black italic text-green-500">{viewingStudent.status}</p>
                            </div>
                         </div>
                      </div>
                   </div>

                   <div className="flex flex-col gap-5 pt-4">
                      <button onClick={() => { setViewingStudent(null); openEdit(viewingStudent); }} className="w-full py-7 rounded-[2.5rem] bg-white text-brand-obsidian font-black text-2xl shadow-xl hover:scale-105 transition-all uppercase italic tracking-tighter">RECONFIGURE CADET</button>
                      <button onClick={() => { terminateStudent(viewingStudent.id); setViewingStudent(null); }} className="w-full py-7 rounded-[2.5rem] bg-brand-red/10 border-2 border-brand-red/30 text-brand-red font-black text-2xl hover:bg-brand-red/20 transition-all uppercase italic tracking-tighter">TERMINATE ENLISTMENT</button>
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


import React, { useState, useMemo } from 'react';
import { useApp } from '../store/AppContext';
import { Student, PaymentStatus, MonthlyPayment } from '../types';

export const FinanceFees: React.FC = () => {
  const { state, dispatch } = useApp();
  
  // Search & Filter States
  const [searchTerm, setSearchTerm] = useState('');
  const [courseFilter, setCourseFilter] = useState('ALL');
  
  // Modal States
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);
  const [isEditMode, setIsEditMode] = useState(false);
  const [showModal, setShowModal] = useState(false);

  // Form State for Payments
  const [paymentForm, setPaymentForm] = useState({
    amount: 0,
    month: new Date().toLocaleString('default', { month: 'long' }),
    year: new Date().getFullYear().toString(),
    method: 'UPI',
    transactionId: ''
  });

  const filteredStudents = useMemo(() => {
    return state.students.filter(s => {
      const matchesSearch = 
        s.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
        s.studentCode.toLowerCase().includes(searchTerm.toLowerCase()) ||
        s.phone.includes(searchTerm);
      const matchesCourse = courseFilter === 'ALL' || s.courseId === courseFilter;
      return matchesSearch && matchesCourse;
    });
  }, [state.students, searchTerm, courseFilter]);

  const openFeeModal = (student: Student, edit: boolean) => {
    setSelectedStudent(student);
    setIsEditMode(edit);
    setShowModal(true);
  };

  const handleAddPayment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedStudent) return;

    const newPayment: MonthlyPayment = {
      id: Math.random().toString(36).substr(2, 9),
      ...paymentForm,
      date: new Date().toISOString().split('T')[0]
    };

    const updatedStudent: Student = {
      ...selectedStudent,
      totalPaid: selectedStudent.totalPaid + paymentForm.amount,
      totalPending: selectedStudent.totalCourseFees - (selectedStudent.totalPaid + paymentForm.amount),
      paymentHistory: [...(selectedStudent.paymentHistory || []), newPayment],
      feeStatus: (selectedStudent.totalPaid + paymentForm.amount) >= selectedStudent.totalCourseFees ? PaymentStatus.PAID : PaymentStatus.PENDING
    };

    dispatch({ type: 'UPDATE_STUDENT', payload: updatedStudent });
    setSelectedStudent(updatedStudent);
    setPaymentForm({
      amount: 0,
      month: new Date().toLocaleString('default', { month: 'long' }),
      year: new Date().getFullYear().toString(),
      method: 'UPI',
      transactionId: ''
    });
    alert('Payment successfully logged in fleet ledger.');
  };

  const updateSemester = (val: number) => {
    if (!selectedStudent) return;
    const updated = { ...selectedStudent, currentSemester: val };
    dispatch({ type: 'UPDATE_STUDENT', payload: updated });
    setSelectedStudent(updated);
  };

  return (
    <div className="p-8 space-y-10 animate-in slide-in-from-bottom-4 duration-500 pb-20">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
          <h2 className="text-5xl font-black tracking-tight text-white mb-2 italic">Fee Registry</h2>
          <p className="text-white/50 font-bold uppercase tracking-[0.2em] text-xs">Student Financial Clearance & Payment Telemetry</p>
        </div>
        <div className="flex gap-4">
           <div className="glass px-8 py-4 rounded-2xl border border-white/5 flex items-center gap-4">
              <div className="text-right">
                 <p className="text-[10px] font-black text-white/30 uppercase tracking-widest">Total Fleet Revenue</p>
                 <p className="text-2xl font-black italic text-green-500">₹{state.students.reduce((acc, s) => acc + s.totalPaid, 0).toLocaleString()}</p>
              </div>
           </div>
        </div>
      </div>

      {/* Control Hub */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-8 flex flex-col md:flex-row gap-6">
          <div className="flex-1 relative">
            <input 
              type="text" 
              placeholder="Search by Cadet Name, Code, or Phone..." 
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
              <option value="ALL">All Course Modules</option>
              {state.courses.map(c => <option key={c.course_id} value={c.course_id}>{c.course_name}</option>)}
            </select>
          </div>
        </div>
      </div>

      {/* Student List */}
      <div className="glass rounded-[3rem] overflow-hidden border border-white/5 shadow-2xl">
        <table className="w-full text-left">
          <thead>
            <tr className="bg-white/5 border-b border-white/5 text-[10px] uppercase font-black tracking-widest text-white/40">
              <th className="px-10 py-6">Cadet Identity</th>
              <th className="px-10 py-6">Course Module</th>
              <th className="px-10 py-6">Total Retainer</th>
              <th className="px-10 py-6">Fuel Paid</th>
              <th className="px-10 py-6">Outstanding</th>
              <th className="px-10 py-6 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {filteredStudents.map(s => {
              const course = state.courses.find(c => c.course_id === s.courseId);
              return (
                <tr key={s.id} className="hover:bg-white/5 transition-all group">
                  <td className="px-10 py-8">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-2xl bg-brand-purple/20 border border-brand-pink/20 flex items-center justify-center font-black text-brand-pink">
                        {s.name.charAt(0)}
                      </div>
                      <div>
                        <p className="font-black text-lg text-white group-hover:text-brand-pink transition-colors">{s.name}</p>
                        <p className="text-[10px] text-white/30 uppercase font-black tracking-tighter">CODE: {s.studentCode} • {s.phone}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-10 py-8">
                    <span className="text-xs font-bold text-white/70">{course?.course_name || 'N/A'}</span>
                  </td>
                  <td className="px-10 py-8">
                    <p className="font-bold text-white/50">₹{s.totalCourseFees.toLocaleString()}</p>
                  </td>
                  <td className="px-10 py-8">
                    <p className="font-black text-xl text-green-500 italic">₹{s.totalPaid.toLocaleString()}</p>
                  </td>
                  <td className="px-10 py-8">
                    <p className={`font-black text-xl italic ${s.totalPending > 0 ? 'text-brand-coral' : 'text-white/20'}`}>₹{s.totalPending.toLocaleString()}</p>
                  </td>
                  <td className="px-10 py-8 text-right">
                    <div className="flex justify-end gap-3">
                      <button onClick={() => openFeeModal(s, false)} className="p-3 bg-white/5 rounded-xl text-white/30 hover:text-white hover:bg-white/10 border border-white/5 transition-all">
                        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>
                      </button>
                      <button onClick={() => openFeeModal(s, true)} className="p-3 bg-white/5 rounded-xl text-white/30 hover:text-brand-pink hover:bg-brand-pink/10 border border-white/5 transition-all">
                        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
            {filteredStudents.length === 0 && (
              <tr><td colSpan={6} className="py-20 text-center text-white/10 font-black uppercase tracking-widest italic">Zero cadet matches found in database.</td></tr>
            )}
          </tbody>
        </table>
      </div>

      {/* View/Edit Modal */}
      {showModal && selectedStudent && (
        <div className="fixed inset-0 z-[100] flex flex-col bg-brand-obsidian animate-in slide-in-from-right duration-500 overflow-hidden">
           <header className="flex justify-between items-center px-16 py-10 border-b border-white/5 bg-brand-obsidian shrink-0">
             <div>
               <h3 className="text-5xl font-black tracking-tight text-white mb-2 italic uppercase">
                 {isEditMode ? 'MOD FINANCIAL CLEARANCE' : 'FEE TELEMETRY DATA'}
               </h3>
               <p className="text-white/30 font-bold uppercase tracking-[0.3em] text-xs">Cadet: {selectedStudent.name} ({selectedStudent.studentCode})</p>
             </div>
             <button onClick={() => setShowModal(false)} className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center text-white/50 hover:text-white hover:bg-white/10 transition-all border border-white/10 shadow-2xl">
               <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
             </button>
           </header>

           <div className="flex-1 overflow-y-auto px-16 py-16 scroll-smooth">
             <div className="max-w-[1600px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16">
               
               {/* Financial Summary Column */}
               <div className="lg:col-span-4 space-y-10">
                  <div className="glass p-10 rounded-[3rem] border border-white/10 shadow-2xl bg-brand-dark/40">
                     <h4 className="text-[10px] font-black uppercase text-brand-pink tracking-[0.4em] mb-8 border-b border-white/5 pb-4">Consolidated Ledger</h4>
                     <div className="space-y-8">
                        <div>
                           <p className="text-[10px] font-black text-white/30 uppercase tracking-widest mb-1">Total Course Retention</p>
                           <p className="text-4xl font-black italic text-white/80">₹{selectedStudent.totalCourseFees.toLocaleString()}</p>
                        </div>
                        <div>
                           <p className="text-[10px] font-black text-white/30 uppercase tracking-widest mb-1">Fleet Fuel Received (Paid)</p>
                           <p className="text-5xl font-black italic text-green-500">₹{selectedStudent.totalPaid.toLocaleString()}</p>
                        </div>
                        <div className="p-6 bg-brand-pink/5 rounded-2xl border border-brand-pink/10">
                           <p className="text-[10px] font-black text-brand-pink uppercase tracking-widest mb-1">Total Outstanding</p>
                           <p className="text-4xl font-black italic text-brand-pink">₹{selectedStudent.totalPending.toLocaleString()}</p>
                        </div>
                     </div>
                  </div>

                  <div className="glass p-10 rounded-[3rem] border border-white/10 bg-brand-dark/40">
                     <h4 className="text-[10px] font-black uppercase text-brand-purple tracking-[0.4em] mb-8 border-b border-white/5 pb-4">Academic Stance</h4>
                     <div className="space-y-8">
                        <div className="flex justify-between items-end">
                           <div>
                              <p className="text-[10px] font-black text-white/30 uppercase mb-1">Current Semester</p>
                              <p className="text-4xl font-black italic text-brand-purple">{selectedStudent.currentSemester} / {selectedStudent.totalSemesters}</p>
                           </div>
                           <p className="text-xl font-bold text-white/40 italic">{selectedStudent.totalSemesters - selectedStudent.currentSemester} Left</p>
                        </div>
                        {isEditMode && (
                          <div className="flex gap-2">
                             {[1,2,3,4,5,6].slice(0, selectedStudent.totalSemesters).map(sem => (
                               <button 
                                 key={sem} 
                                 onClick={() => updateSemester(sem)}
                                 className={`flex-1 py-3 rounded-xl font-black text-xs transition-all border ${selectedStudent.currentSemester === sem ? 'bg-brand-purple text-white border-brand-purple' : 'bg-white/5 text-white/30 border-white/5'}`}
                               >
                                 S{sem}
                               </button>
                             ))}
                          </div>
                        )}
                     </div>
                  </div>
               </div>

               {/* Right Side: Ledger Detail & Add Form */}
               <div className="lg:col-span-8 space-y-12">
                  
                  {/* Payment History Table */}
                  <div className="space-y-6">
                    <h4 className="text-xl font-black italic text-white uppercase tracking-tighter">Transmission Signal History (Payments)</h4>
                    <div className="glass rounded-[2.5rem] overflow-hidden border border-white/5">
                      <table className="w-full text-left">
                        <thead>
                          <tr className="bg-white/5 border-b border-white/5 text-[10px] uppercase font-black text-white/30">
                            <th className="px-8 py-5">Date</th>
                            <th className="px-8 py-5">Month Cycle</th>
                            <th className="px-8 py-5">Authorization ID</th>
                            <th className="px-8 py-5">Method</th>
                            <th className="px-8 py-5 text-right">Settled Amount</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-white/5">
                          {selectedStudent.paymentHistory?.map(p => (
                            <tr key={p.id} className="hover:bg-white/5 transition-all">
                              <td className="px-8 py-6 text-sm font-bold text-white/60">{p.date}</td>
                              <td className="px-8 py-6 text-xs font-black uppercase text-brand-pink tracking-widest">{p.month} {p.year}</td>
                              <td className="px-8 py-6 font-mono text-xs text-blue-400">{p.transactionId}</td>
                              <td className="px-8 py-6 text-xs font-bold">{p.method}</td>
                              <td className="px-8 py-6 text-right font-black text-lg italic text-white/90">₹{p.amount.toLocaleString()}</td>
                            </tr>
                          ))}
                          {(!selectedStudent.paymentHistory || selectedStudent.paymentHistory.length === 0) && (
                            <tr><td colSpan={5} className="py-12 text-center text-white/20 italic font-bold">No historical signals recorded.</td></tr>
                          )}
                        </tbody>
                      </table>
                    </div>
                  </div>

                  {/* Add Payment Form (Only in Edit Mode) */}
                  {isEditMode && (
                    <form onSubmit={handleAddPayment} className="glass p-12 rounded-[3.5rem] border border-brand-pink/20 bg-brand-pink/5 space-y-10 animate-in slide-in-from-bottom-8">
                       <div className="flex items-center gap-4 border-b border-brand-pink pb-4">
                         <h4 className="text-2xl font-black italic uppercase tracking-tighter text-brand-pink">Deploy New Settlement Record</h4>
                       </div>
                       
                       <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                          <div className="space-y-3">
                             <label className="text-[10px] font-black uppercase text-white/30 tracking-[0.3em] ml-1">Settlement Retainer (₹)</label>
                             <input 
                               type="number" required 
                               value={paymentForm.amount} 
                               onChange={e => setPaymentForm({...paymentForm, amount: parseFloat(e.target.value)})}
                               className="w-full bg-brand-obsidian/80 border-2 border-brand-pink/20 rounded-2xl px-8 py-6 focus:border-brand-pink outline-none font-black text-4xl text-brand-pink italic"
                             />
                          </div>
                          <div className="grid grid-cols-2 gap-4">
                             <div className="space-y-3">
                                <label className="text-[10px] font-black uppercase text-white/30 tracking-widest ml-1">Billing Month</label>
                                <select 
                                  value={paymentForm.month}
                                  onChange={e => setPaymentForm({...paymentForm, month: e.target.value})}
                                  className="w-full h-[84px] bg-brand-obsidian border border-white/10 rounded-2xl px-6 outline-none font-bold appearance-none cursor-pointer"
                                >
                                  {['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'].map(m => <option key={m} value={m}>{m}</option>)}
                                </select>
                             </div>
                             <div className="space-y-3">
                                <label className="text-[10px] font-black uppercase text-white/30 tracking-widest ml-1">Fiscal Year</label>
                                <input 
                                  type="text" value={paymentForm.year}
                                  onChange={e => setPaymentForm({...paymentForm, year: e.target.value})}
                                  className="w-full h-[84px] bg-brand-obsidian border border-white/10 rounded-2xl px-6 outline-none font-bold"
                                />
                             </div>
                          </div>
                          <div className="space-y-3">
                             <label className="text-[10px] font-black uppercase text-white/30 tracking-widest ml-1">Authorization Signal (TXN ID)</label>
                             <input 
                               type="text" required
                               placeholder="TXN-XXXX-XXXX"
                               value={paymentForm.transactionId}
                               onChange={e => setPaymentForm({...paymentForm, transactionId: e.target.value})}
                               className="w-full bg-brand-obsidian border border-white/10 rounded-2xl px-8 py-6 font-mono font-bold text-xl text-blue-400 focus:border-blue-500 outline-none"
                             />
                          </div>
                          <div className="space-y-3">
                             <label className="text-[10px] font-black uppercase text-white/30 tracking-widest ml-1">Fleet Gateway (Method)</label>
                             <select 
                               value={paymentForm.method}
                               onChange={e => setPaymentForm({...paymentForm, method: e.target.value})}
                               className="w-full h-[84px] bg-brand-obsidian border border-white/10 rounded-2xl px-6 outline-none font-bold appearance-none cursor-pointer"
                             >
                                <option>UPI Gateway</option>
                                <option>Bank Dispatch (IMPS/NEFT)</option>
                                <option>Credit/Debit Signal</option>
                                <option>Cash Settlement</option>
                             </select>
                          </div>
                       </div>

                       <button type="submit" className="w-full py-8 rounded-[2.5rem] bg-gradient-to-r from-brand-pink via-brand-purple to-brand-coral text-white font-black text-3xl shadow-[0_20px_40px_-10px_rgba(193,75,158,0.4)] hover:scale-[1.01] active:scale-95 transition-all uppercase italic tracking-tighter">AUTHORIZE SIGNAL SETTLEMENT</button>
                    </form>
                  )}
               </div>
             </div>
           </div>
        </div>
      )}
    </div>
  );
};

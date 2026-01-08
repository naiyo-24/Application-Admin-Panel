
import React, { useState } from 'react';
import { useApp } from '../store/AppContext';
import { Teacher, Counsellor, UserRole, PayoutRecord } from '../types';

export const FinancePayouts: React.FC = () => {
  const { state, dispatch } = useApp();
  const [activeTab, setActiveTab] = useState<'FACULTY' | 'COUNSELLORS' | 'LEDGER'>('FACULTY');

  // Modal states
  const [showSalaryModal, setShowSalaryModal] = useState(false);
  const [showCommissionModal, setShowCommissionModal] = useState(false);
  const [showViewModal, setShowViewModal] = useState(false);
  
  // Selection states
  const [selectedTeacher, setSelectedTeacher] = useState<Teacher | null>(null);
  const [selectedCounsellor, setSelectedCounsellor] = useState<Counsellor | null>(null);
  const [selectedPayout, setSelectedPayout] = useState<PayoutRecord | null>(null);
  const [isEditingHistory, setIsEditingHistory] = useState(false);

  // Form states
  const [salaryForm, setSalaryForm] = useState({
    month: new Date().toLocaleString('default', { month: 'long' }),
    year: new Date().getFullYear().toString(),
    transactionId: '',
    fromAccount: 'VW-CORP-4455-2233',
    netPaid: 0,
    details: 'Regular Monthly Remuneration'
  });

  const [commissionForm, setCommissionForm] = useState({
    courseName: '',
    studentCount: 1,
    transactionId: '',
    fromAccount: 'VW-CORP-4455-2233',
    amount: 0,
    details: 'Enrollment Incentive Payment'
  });

  const openSalarySlip = (t: Teacher) => {
    setSelectedTeacher(t);
    setIsEditingHistory(false);
    setSalaryForm({
      month: new Date().toLocaleString('default', { month: 'long' }),
      year: new Date().getFullYear().toString(),
      transactionId: `TXN-FAC-${Date.now()}`,
      fromAccount: 'VW-CORP-4455-2233',
      netPaid: t.salary,
      details: 'Regular Monthly Remuneration'
    });
    setShowSalaryModal(true);
  };

  const openCommissionSlip = (c: Counsellor) => {
    setSelectedCounsellor(c);
    setIsEditingHistory(false);
    setCommissionForm({
      courseName: '',
      studentCount: 1,
      transactionId: `TXN-CONV-${Date.now()}`,
      fromAccount: 'VW-CORP-4455-2233',
      amount: 0,
      details: 'Enrollment Incentive Payment'
    });
    setShowCommissionModal(true);
  };

  const openEditPayout = (p: PayoutRecord) => {
    setSelectedPayout(p);
    setIsEditingHistory(true);
    if (p.type === 'SALARY') {
      const teacher = state.teachers.find(t => t.id === p.recipientId);
      if (teacher) setSelectedTeacher(teacher);
      setSalaryForm({
        month: p.month || 'January',
        year: p.year || '2024',
        transactionId: p.transactionId,
        fromAccount: p.fromAccount,
        netPaid: p.amount,
        details: 'Record Modification'
      });
      setShowSalaryModal(true);
    } else {
      const counsellor = state.counsellors.find(c => c.id === p.recipientId);
      if (counsellor) setSelectedCounsellor(counsellor);
      setCommissionForm({
        courseName: p.courseName || '',
        studentCount: p.studentCount || 1,
        transactionId: p.transactionId,
        fromAccount: p.fromAccount,
        amount: p.amount,
        details: 'Record Modification'
      });
      setShowCommissionModal(true);
    }
  };

  const viewPayout = (p: PayoutRecord) => {
    setSelectedPayout(p);
    setShowViewModal(true);
  };

  const submitSalary = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedTeacher) return;

    const payout: PayoutRecord = {
      id: isEditingHistory && selectedPayout ? selectedPayout.id : Math.random().toString(36).substr(2, 9),
      recipientId: selectedTeacher.id,
      recipientRole: UserRole.TEACHER,
      amount: salaryForm.netPaid,
      transactionId: salaryForm.transactionId,
      fromAccount: salaryForm.fromAccount,
      toAccount: selectedTeacher.bankDetails.accountNumber,
      date: isEditingHistory && selectedPayout ? selectedPayout.date : new Date().toISOString(),
      month: salaryForm.month,
      year: salaryForm.year,
      type: 'SALARY'
    };

    if (isEditingHistory) {
      dispatch({ type: 'UPDATE_PAYOUT', payload: payout });
      alert(`Salary Record Updated for ${selectedTeacher.name}`);
    } else {
      dispatch({ type: 'ADD_PAYOUT', payload: payout });
      alert(`Salary Slip Generated for ${selectedTeacher.name}`);
    }
    setShowSalaryModal(false);
  };

  const submitCommission = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedCounsellor) return;

    const payout: PayoutRecord = {
      id: isEditingHistory && selectedPayout ? selectedPayout.id : Math.random().toString(36).substr(2, 9),
      recipientId: selectedCounsellor.id,
      recipientRole: UserRole.COUNSELLOR,
      amount: commissionForm.amount,
      transactionId: commissionForm.transactionId,
      fromAccount: commissionForm.fromAccount,
      toAccount: selectedCounsellor.bankDetails.accountNumber,
      date: isEditingHistory && selectedPayout ? selectedPayout.date : new Date().toISOString(),
      courseName: commissionForm.courseName,
      studentCount: commissionForm.studentCount,
      type: 'COMMISSION'
    };

    if (isEditingHistory) {
      dispatch({ type: 'UPDATE_PAYOUT', payload: payout });
      alert(`Commission Record Updated for ${selectedCounsellor.name}`);
    } else {
      dispatch({ type: 'ADD_PAYOUT', payload: payout });
      alert(`Commission Slip Dispatched to ${selectedCounsellor.name}`);
    }
    setShowCommissionModal(false);
  };

  const getRecipientName = (p: PayoutRecord) => {
    if (p.recipientRole === UserRole.TEACHER) {
      return state.teachers.find(t => t.id === p.recipientId)?.name || 'Unknown Faculty';
    }
    return state.counsellors.find(c => c.id === p.recipientId)?.name || 'Unknown Handler';
  };

  return (
    <div className="p-8 space-y-8 animate-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
          <h2 className="text-5xl font-black tracking-tight text-white mb-2 italic">Settlement Matrix</h2>
          <p className="text-white/50 font-bold uppercase tracking-[0.2em] text-xs">Payroll Management & Transaction Ledger</p>
        </div>
        <div className="flex gap-2 p-1 bg-brand-obsidian/50 border border-white/5 rounded-[1.5rem] shadow-2xl shrink-0">
          <button
            onClick={() => setActiveTab('FACULTY')}
            className={`px-8 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all ${activeTab === 'FACULTY' ? 'bg-brand-pink text-white shadow-lg' : 'text-white/40 hover:text-white hover:bg-white/5'}`}
          >
            Faculty
          </button>
          <button
            onClick={() => setActiveTab('COUNSELLORS')}
            className={`px-8 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all ${activeTab === 'COUNSELLORS' ? 'bg-brand-coral text-white shadow-lg' : 'text-white/40 hover:text-white hover:bg-white/5'}`}
          >
            Incentives
          </button>
          <button
            onClick={() => setActiveTab('LEDGER')}
            className={`px-8 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all ${activeTab === 'LEDGER' ? 'bg-blue-500 text-white shadow-lg' : 'text-white/40 hover:text-white hover:bg-white/5'}`}
          >
            Ledger History
          </button>
        </div>
      </div>

      {activeTab === 'FACULTY' && (
        <div className="grid grid-cols-1 gap-8 animate-in fade-in duration-500">
          <div className="glass rounded-[3rem] overflow-hidden border border-white/5 shadow-2xl">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-white/5 border-b border-white/5 text-[10px] uppercase font-black tracking-widest text-white/40">
                  <th className="px-10 py-6">Faculty Identity</th>
                  <th className="px-10 py-6">Base Remuneration</th>
                  <th className="px-10 py-6">Target Vault (Acc #)</th>
                  <th className="px-10 py-6">Status</th>
                  <th className="px-10 py-6 text-right">Settlement</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {state.teachers.map(t => (
                  <tr key={t.id} className="hover:bg-white/5 transition-all group">
                    <td className="px-10 py-8">
                      <div className="flex items-center gap-5">
                        <img src={`https://api.dicebear.com/7.x/initials/svg?seed=${t.name}`} className="w-14 h-14 rounded-2xl border border-white/10" />
                        <div>
                          <p className="font-black text-xl text-white group-hover:text-brand-pink transition-colors leading-tight italic uppercase tracking-tight">{t.name}</p>
                          <p className="text-[10px] font-bold text-white/30 tracking-widest uppercase">{t.qualification}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-10 py-8">
                      <p className="font-black text-2xl text-white/90 italic">₹{t.salary.toLocaleString()}</p>
                    </td>
                    <td className="px-10 py-8">
                      <p className="font-mono font-bold text-white/50">{t.bankDetails.accountNumber}</p>
                      <p className="text-[10px] text-white/20 uppercase font-black">{t.bankDetails.bankName}</p>
                    </td>
                    <td className="px-10 py-8">
                      <span className="px-4 py-1.5 rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/20 text-[10px] font-black uppercase tracking-widest">Awaiting Run</span>
                    </td>
                    <td className="px-10 py-8 text-right">
                      <button 
                        onClick={() => openSalarySlip(t)}
                        className="px-6 py-2.5 rounded-xl bg-brand-pink text-white text-[10px] font-black uppercase tracking-widest hover:scale-105 transition-all shadow-lg shadow-brand-pink/20 italic"
                      >
                        Issue Salary Slip
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeTab === 'COUNSELLORS' && (
        <div className="grid grid-cols-1 gap-8 animate-in fade-in duration-500">
          <div className="glass rounded-[3rem] overflow-hidden border border-white/5 shadow-2xl">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-white/5 border-b border-white/5 text-[10px] uppercase font-black tracking-widest text-white/40">
                  <th className="px-10 py-6">Handler Identity</th>
                  <th className="px-10 py-6">Conversion Matrix</th>
                  <th className="px-10 py-6">Logic Factor</th>
                  <th className="px-10 py-6">Target Vault</th>
                  <th className="px-10 py-6 text-right">Incentive</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {state.counsellors.map(c => (
                  <tr key={c.id} className="hover:bg-white/5 transition-all group">
                    <td className="px-10 py-8">
                      <div className="flex items-center gap-5">
                        <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-brand-purple/20 to-brand-coral/20 border border-brand-coral/20 flex items-center justify-center font-black text-brand-coral text-2xl italic">
                          {c.name.charAt(0)}
                        </div>
                        <div>
                          <p className="font-black text-xl text-white group-hover:text-brand-coral transition-colors leading-tight italic uppercase tracking-tight">{c.name}</p>
                          <p className="text-[10px] font-bold text-white/30 tracking-widest uppercase">ID: {c.admissionCode}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-10 py-8">
                      <div className="flex items-center gap-4">
                        <span className="text-4xl font-black italic text-brand-pink">{c.conversions}</span>
                        <div className="space-y-1">
                           <p className="text-[10px] font-black text-white/20 uppercase tracking-widest">Total Conversions</p>
                           <div className="w-24 h-1 bg-white/5 rounded-full overflow-hidden">
                             <div className="h-full bg-brand-pink" style={{ width: `${Math.min((c.conversions/20)*100, 100)}%` }}></div>
                           </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-10 py-8">
                      <p className="font-black text-xl text-green-500 italic">{c.commissionRate}% <span className="text-[10px] uppercase not-italic text-white/20 ml-1">Commission Ratio</span></p>
                    </td>
                    <td className="px-10 py-8">
                      <p className="font-mono font-bold text-white/50">{c.bankDetails.accountNumber}</p>
                      <p className="text-[10px] text-white/20 uppercase font-black">{c.bankDetails.bankName}</p>
                    </td>
                    <td className="px-10 py-8 text-right">
                      <button 
                        onClick={() => openCommissionSlip(c)}
                        className="px-6 py-2.5 rounded-xl bg-brand-coral text-white text-[10px] font-black uppercase tracking-widest hover:scale-105 transition-all shadow-lg shadow-brand-coral/20 italic"
                      >
                        Process Commission
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeTab === 'LEDGER' && (
        <div className="grid grid-cols-1 gap-8 animate-in slide-in-from-right duration-500">
           <div className="glass rounded-[3rem] overflow-hidden border border-white/5 shadow-2xl">
              <div className="px-10 py-8 border-b border-white/5 bg-white/5 flex justify-between items-center">
                 <h3 className="text-xl font-black italic uppercase tracking-widest">Settlement History Ledger</h3>
                 <div className="text-right">
                    <p className="text-[10px] font-black text-white/30 uppercase">Fleet Burn Rate</p>
                    <p className="text-2xl font-black text-brand-pink italic">₹{state.payouts.reduce((acc, curr) => acc + curr.amount, 0).toLocaleString()}</p>
                 </div>
              </div>
              <table className="w-full text-left">
                 <thead>
                    <tr className="bg-brand-obsidian border-b border-white/5 text-[10px] uppercase font-black tracking-widest text-white/40">
                       <th className="px-10 py-6">Transaction ID</th>
                       <th className="px-10 py-6">Recipient Hub</th>
                       <th className="px-10 py-6">Dispersion Type</th>
                       <th className="px-10 py-6">Amount Settlement</th>
                       <th className="px-10 py-6">Timestamp</th>
                       <th className="px-10 py-6 text-right">Actions</th>
                    </tr>
                 </thead>
                 <tbody className="divide-y divide-white/5">
                    {state.payouts.map(p => (
                       <tr key={p.id} className="hover:bg-white/5 transition-all group">
                          <td className="px-10 py-6">
                             <p className="font-mono font-bold text-blue-400 group-hover:text-blue-300 transition-colors">{p.transactionId}</p>
                          </td>
                          <td className="px-10 py-6">
                             <p className="font-bold text-white/80">{getRecipientName(p)}</p>
                             <p className="text-[10px] text-white/30 uppercase font-black tracking-widest">{p.recipientRole}</p>
                          </td>
                          <td className="px-10 py-6">
                             <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest border ${p.type === 'SALARY' ? 'bg-brand-pink/10 text-brand-pink border-brand-pink/20' : 'bg-brand-coral/10 text-brand-coral border-brand-coral/20'}`}>
                                {p.type}
                             </span>
                          </td>
                          <td className="px-10 py-6">
                             <p className="font-black text-xl italic text-white/90">₹{p.amount.toLocaleString()}</p>
                          </td>
                          <td className="px-10 py-6">
                             <p className="text-xs font-bold text-white/40">{new Date(p.date).toLocaleDateString()}</p>
                             <p className="text-[10px] text-white/20 uppercase font-black tracking-tighter">{new Date(p.date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</p>
                          </td>
                          <td className="px-10 py-6 text-right">
                             <div className="flex justify-end gap-3">
                                <button onClick={() => viewPayout(p)} className="p-3 bg-white/5 rounded-xl text-white/30 hover:text-white hover:bg-white/10 transition-all border border-white/5 shadow-sm">
                                   <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>
                                </button>
                                <button onClick={() => openEditPayout(p)} className="p-3 bg-white/5 rounded-xl text-white/30 hover:text-brand-pink hover:bg-brand-pink/10 transition-all border border-white/5 shadow-sm">
                                   <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>
                                </button>
                             </div>
                          </td>
                       </tr>
                    ))}
                    {state.payouts.length === 0 && (
                       <tr>
                          <td colSpan={6} className="py-20 text-center text-white/10 font-black uppercase tracking-[0.3em] italic">No transaction signals recorded.</td>
                       </tr>
                    )}
                 </tbody>
              </table>
           </div>
        </div>
      )}

      {/* --- FORMS / MODALS --- */}

      {/* Teacher Salary Slip Modal (Used for Create & Edit) */}
      {showSalaryModal && selectedTeacher && (
        <div className="fixed inset-0 z-[100] flex flex-col bg-brand-obsidian animate-in slide-in-from-right duration-500 overflow-hidden">
          <header className="flex justify-between items-center px-16 py-10 border-b border-white/5 bg-brand-obsidian shrink-0">
            <div>
              <h3 className="text-5xl font-black tracking-tight text-white mb-2 italic uppercase">
                {isEditingHistory ? 'RECONFIGURE SALARY RECORD' : 'GENERATE SALARY SLIP'}
              </h3>
              <p className="text-white/30 font-bold uppercase tracking-[0.3em] text-xs">Faculty Hub: {selectedTeacher.name}</p>
            </div>
            <button 
              onClick={() => setShowSalaryModal(false)}
              className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center text-white/50 hover:text-white hover:bg-white/10 transition-all border border-white/10"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
            </button>
          </header>

          <form onSubmit={submitSalary} className="flex-1 overflow-y-auto px-16 py-16 scroll-smooth">
            <div className="max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20">
              
              <div className="space-y-12">
                <div className="flex items-center gap-4 border-b border-brand-pink pb-4">
                  <span className="text-4xl font-black italic text-brand-pink opacity-30 tracking-tighter">01</span>
                  <h4 className="text-2xl font-black uppercase tracking-widest text-brand-pink">Payment Timing</h4>
                </div>
                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-3">
                    <label className="text-xs font-black text-white/30 uppercase tracking-[0.3em] ml-1">Cycle Month</label>
                    <select value={salaryForm.month} className="w-full bg-white/5 border border-white/10 rounded-2xl px-8 py-6 outline-none font-bold text-xl appearance-none cursor-pointer" onChange={e => setSalaryForm({...salaryForm, month: e.target.value})}>
                      {['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'].map(m => (
                        <option key={m} value={m} className="bg-brand-obsidian">{m}</option>
                      ))}
                    </select>
                  </div>
                  <div className="space-y-3">
                    <label className="text-xs font-black text-white/30 uppercase tracking-[0.3em] ml-1">Financial Cycle</label>
                    <input type="text" value={salaryForm.year} className="w-full bg-white/5 border border-white/10 rounded-2xl px-8 py-6 outline-none font-bold text-xl" onChange={e => setSalaryForm({...salaryForm, year: e.target.value})} />
                  </div>
                </div>
                <div className="space-y-3">
                  <label className="text-xs font-black text-white/30 uppercase tracking-[0.3em] ml-1">Authorized Amount (₹)</label>
                  <input type="number" required value={salaryForm.netPaid} className="w-full bg-brand-pink/5 border-2 border-brand-pink/20 rounded-3xl px-10 py-10 focus:border-brand-pink outline-none font-black text-6xl text-brand-pink italic" onChange={e => setSalaryForm({...salaryForm, netPaid: parseFloat(e.target.value)})} />
                </div>
              </div>

              <div className="space-y-12">
                <div className="flex items-center gap-4 border-b border-blue-500 pb-4">
                  <span className="text-4xl font-black italic text-blue-500 opacity-30 tracking-tighter">02</span>
                  <h4 className="text-2xl font-black uppercase tracking-widest text-blue-500">Bank Details Hub</h4>
                </div>
                <div className="space-y-8">
                  <div className="space-y-3">
                    <label className="text-xs font-black text-white/30 uppercase tracking-[0.3em] ml-1">Signal ID (Transaction ID)</label>
                    <input type="text" required value={salaryForm.transactionId} className="w-full bg-white/5 border border-white/10 rounded-2xl px-8 py-6 font-mono font-bold text-xl text-blue-400" onChange={e => setSalaryForm({...salaryForm, transactionId: e.target.value})} />
                  </div>
                  <div className="space-y-3">
                    <label className="text-xs font-black text-white/30 uppercase tracking-[0.3em] ml-1">Origin Account (From)</label>
                    <input type="text" required value={salaryForm.fromAccount} className="w-full bg-white/5 border border-white/10 rounded-2xl px-8 py-6 font-mono font-bold text-xl text-white/50" onChange={e => setSalaryForm({...salaryForm, fromAccount: e.target.value})} />
                  </div>
                  <div className="space-y-3">
                    <label className="text-xs font-black text-white/30 uppercase tracking-[0.3em] ml-1">Destination Vault (To Acc #)</label>
                    <input type="text" disabled value={selectedTeacher.bankDetails.accountNumber} className="w-full bg-white/5 border border-white/10 rounded-2xl px-8 py-6 font-mono font-bold text-xl text-white/30 cursor-not-allowed" />
                    <p className="text-[10px] text-white/20 italic ml-1 uppercase font-black">Locked: {selectedTeacher.bankDetails.bankName} - {selectedTeacher.bankDetails.branchName}</p>
                  </div>
                </div>
              </div>

            </div>
            
            <div className="max-w-[1400px] mx-auto mt-24 pb-32">
              <button type="submit" className="w-full py-10 rounded-[3rem] bg-gradient-to-r from-brand-pink via-brand-purple to-brand-coral text-white font-black text-4xl shadow-2xl hover:scale-[1.01] active:scale-95 transition-all uppercase italic tracking-tighter">
                 {isEditingHistory ? 'COMMIT PROTOCOL UPDATES' : 'INITIALIZE PAYROLL SETTLEMENT'}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Counsellor Commission Slip Modal (Used for Create & Edit) */}
      {showCommissionModal && selectedCounsellor && (
        <div className="fixed inset-0 z-[100] flex flex-col bg-brand-obsidian animate-in slide-in-from-right duration-500 overflow-hidden">
          <header className="flex justify-between items-center px-16 py-10 border-b border-white/5 bg-brand-obsidian shrink-0">
            <div>
              <h3 className="text-5xl font-black tracking-tight text-white mb-2 italic uppercase">
                 {isEditingHistory ? 'RECONFIGURE INCENTIVE RECORD' : 'DISPATCH COMMISSION SLIP'}
              </h3>
              <p className="text-white/30 font-bold uppercase tracking-[0.3em] text-xs">Handler Hub: {selectedCounsellor.name}</p>
            </div>
            <button 
              onClick={() => setShowCommissionModal(false)}
              className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center text-white/50 hover:text-white hover:bg-white/10 transition-all border border-white/10"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
            </button>
          </header>

          <form onSubmit={submitCommission} className="flex-1 overflow-y-auto px-16 py-16 scroll-smooth">
            <div className="max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20">
              
              <div className="space-y-12">
                <div className="flex items-center gap-4 border-b border-brand-coral pb-4">
                  <span className="text-4xl font-black italic text-brand-coral opacity-30 tracking-tighter">01</span>
                  <h4 className="text-2xl font-black uppercase tracking-widest text-brand-coral">Conversion Logic Hub</h4>
                </div>
                <div className="space-y-6">
                  <div className="space-y-3">
                    <label className="text-xs font-black text-white/30 uppercase tracking-[0.3em] ml-1">Target Curriculum (Course)</label>
                    <select required value={commissionForm.courseName} className="w-full bg-white/5 border border-white/10 rounded-2xl px-8 py-6 outline-none font-bold text-xl appearance-none cursor-pointer" onChange={e => setCommissionForm({...commissionForm, courseName: e.target.value})}>
                      <option value="">Select Enrolled Course</option>
                      {state.courses.map(c => <option key={c.course_id} value={c.course_name} className="bg-brand-obsidian">{c.course_name}</option>)}
                    </select>
                  </div>
                  <div className="grid grid-cols-2 gap-6">
                    <div className="space-y-3">
                      <label className="text-xs font-black text-white/30 uppercase tracking-[0.3em] ml-1">Cadet Intake Count</label>
                      <input type="number" required value={commissionForm.studentCount} className="w-full bg-white/5 border border-white/10 rounded-2xl px-8 py-6 outline-none font-bold text-xl" onChange={e => setCommissionForm({...commissionForm, studentCount: parseInt(e.target.value)})} />
                    </div>
                    <div className="space-y-3">
                       <label className="text-xs font-black text-white/30 uppercase tracking-[0.3em] ml-1">Settlement Retainer (₹)</label>
                       <input type="number" required value={commissionForm.amount} className="w-full bg-brand-coral/5 border-2 border-brand-coral/20 rounded-2xl px-8 py-6 focus:border-brand-coral outline-none font-black text-3xl text-brand-coral italic" onChange={e => setCommissionForm({...commissionForm, amount: parseFloat(e.target.value)})} />
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-12">
                <div className="flex items-center gap-4 border-b border-blue-500 pb-4">
                  <span className="text-4xl font-black italic text-blue-500 opacity-30 tracking-tighter">02</span>
                  <h4 className="text-2xl font-black uppercase tracking-widest text-blue-500">Vault Dispatch Hub</h4>
                </div>
                <div className="space-y-8">
                  <div className="space-y-3">
                    <label className="text-xs font-black text-white/30 uppercase tracking-[0.3em] ml-1">Signal ID (TXN ID)</label>
                    <input type="text" required value={commissionForm.transactionId} className="w-full bg-white/5 border border-white/10 rounded-2xl px-8 py-6 font-mono font-bold text-xl text-blue-400" onChange={e => setCommissionForm({...commissionForm, transactionId: e.target.value})} />
                  </div>
                  <div className="space-y-3">
                    <label className="text-xs font-black text-white/30 uppercase tracking-[0.3em] ml-1">Origin Hub Station (From Acc)</label>
                    <input type="text" required value={commissionForm.fromAccount} className="w-full bg-white/5 border border-white/10 rounded-2xl px-8 py-6 font-mono font-bold text-xl text-white/50" onChange={e => setCommissionForm({...commissionForm, fromAccount: e.target.value})} />
                  </div>
                  <div className="space-y-3">
                    <label className="text-xs font-black text-white/30 uppercase tracking-[0.3em] ml-1">Target Vault (To Acc #)</label>
                    <input type="text" disabled value={selectedCounsellor.bankDetails.accountNumber} className="w-full bg-white/5 border border-white/10 rounded-2xl px-8 py-6 font-mono font-bold text-xl text-white/30 cursor-not-allowed" />
                  </div>
                </div>
              </div>

            </div>
            
            <div className="max-w-[1400px] mx-auto mt-24 pb-32">
              <button type="submit" className="w-full py-10 rounded-[3rem] bg-gradient-to-r from-brand-coral via-brand-purple to-brand-pink text-white font-black text-4xl shadow-2xl hover:scale-[1.01] active:scale-95 transition-all uppercase italic tracking-tighter">
                 {isEditingHistory ? 'COMMIT RECORD MODIFICATIONS' : 'AUTHORIZE INCENTIVE DISPATCH'}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* VIEW Payout Detail Modal - THE RECEIPT */}
      {showViewModal && selectedPayout && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center bg-brand-obsidian/95 backdrop-blur-3xl p-6">
           <div className="glass w-full max-w-4xl rounded-[4rem] border border-white/10 shadow-[0_50px_100px_-20px_rgba(0,0,0,1)] overflow-hidden animate-in zoom-in-95 duration-500 flex flex-col">
              
              <div className="h-48 bg-gradient-to-r from-brand-obsidian via-brand-dark to-brand-obsidian border-b border-white/5 flex items-center justify-between px-16">
                 <div>
                    <h4 className="text-xs font-black uppercase text-brand-pink tracking-[0.4em] mb-2">Fleet Settlement Receipt</h4>
                    <p className="text-4xl font-black italic text-white uppercase tracking-tighter">{selectedPayout.type} Slip</p>
                 </div>
                 <div className="text-right">
                    <p className="text-[10px] font-black text-white/20 uppercase tracking-widest">Transaction Date</p>
                    <p className="text-lg font-bold text-white/80">{new Date(selectedPayout.date).toLocaleDateString('en-GB', { day: '2-digit', month: 'long', year: 'numeric' })}</p>
                 </div>
              </div>

              <div className="p-16 space-y-12 flex-1 overflow-y-auto">
                 <div className="grid grid-cols-2 gap-16">
                    <div className="space-y-8">
                       <div>
                          <p className="text-[10px] font-black uppercase text-white/20 tracking-widest mb-1">Authorization Signal</p>
                          <p className="text-2xl font-mono font-bold text-blue-400">{selectedPayout.transactionId}</p>
                       </div>
                       <div>
                          <p className="text-[10px] font-black uppercase text-white/20 tracking-widest mb-1">Settlement Recipient</p>
                          <p className="text-2xl font-black text-white italic">{getRecipientName(selectedPayout)}</p>
                          <p className="text-xs font-bold text-brand-pink uppercase mt-1 tracking-widest">{selectedPayout.recipientRole}</p>
                       </div>
                    </div>
                    <div className="bg-brand-pink/5 rounded-[2.5rem] p-10 border border-brand-pink/10 flex flex-col justify-center items-center text-center">
                       <p className="text-[10px] font-black uppercase text-brand-pink tracking-[0.2em] mb-2">Net Value Dispatched</p>
                       <p className="text-6xl font-black italic text-white leading-none">₹{selectedPayout.amount.toLocaleString()}</p>
                       <p className="text-[10px] font-bold text-white/30 uppercase mt-4 tracking-widest">Digital Settlement Confirmed</p>
                    </div>
                 </div>

                 <div className="grid grid-cols-2 gap-16 pt-12 border-t border-white/5">
                    <div className="space-y-6">
                       <h5 className="text-[10px] font-black uppercase text-white/40 tracking-[0.3em]">Telemetry Data</h5>
                       {selectedPayout.type === 'SALARY' ? (
                          <div className="grid grid-cols-2 gap-6">
                             <div>
                                <p className="text-[10px] font-black text-white/20 uppercase">Billing Month</p>
                                <p className="text-lg font-bold">{selectedPayout.month}</p>
                             </div>
                             <div>
                                <p className="text-[10px] font-black text-white/20 uppercase">Year</p>
                                <p className="text-lg font-bold">{selectedPayout.year}</p>
                             </div>
                          </div>
                       ) : (
                          <div className="space-y-4">
                             <div>
                                <p className="text-[10px] font-black text-white/20 uppercase">Associated Hub</p>
                                <p className="text-lg font-bold">{selectedPayout.courseName}</p>
                             </div>
                             <div>
                                <p className="text-[10px] font-black text-white/20 uppercase">Cadet Conversions</p>
                                <p className="text-lg font-bold">{selectedPayout.studentCount} Intake(s)</p>
                             </div>
                          </div>
                       )}
                    </div>
                    <div className="space-y-6">
                       <h5 className="text-[10px] font-black uppercase text-white/40 tracking-[0.3em]">Logistics Route</h5>
                       <div className="space-y-4">
                          <div>
                             <p className="text-[10px] font-black text-white/20 uppercase">Origin Vault</p>
                             <p className="text-lg font-mono text-white/60">{selectedPayout.fromAccount}</p>
                          </div>
                          <div>
                             <p className="text-[10px] font-black text-white/20 uppercase">Destination Hub</p>
                             <p className="text-lg font-mono text-white/60">{selectedPayout.toAccount}</p>
                          </div>
                       </div>
                    </div>
                 </div>
              </div>

              <div className="p-10 bg-white/5 border-t border-white/5 flex gap-5">
                 <button onClick={() => { setShowViewModal(false); openEditPayout(selectedPayout); }} className="flex-1 py-5 rounded-2xl bg-white text-brand-obsidian font-black text-lg uppercase italic tracking-tighter hover:scale-[1.02] transition-all">RECONFIGURE RECORD</button>
                 <button onClick={() => setShowViewModal(false)} className="px-10 py-5 rounded-2xl bg-white/10 text-white font-black uppercase tracking-widest text-xs">Dismiss Slip</button>
              </div>
           </div>
        </div>
      )}

    </div>
  );
};

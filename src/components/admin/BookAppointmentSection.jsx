import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
// import Icon from './Icon';
import Icon, { ICONS } from './Icon';
import { TIME_SLOTS } from './constants';
import { subscribeToAllPatients, createAdminAppointment } from '../../services/adminService';

export default function BookAppointmentSection({ t, showToast }) {
  const [patients, setPatients] = useState([]);
  const [form, setForm] = useState({ patientId: '', patientName: '', date: '', time: '', reason: '' });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const unsub = subscribeToAllPatients(setPatients);
    return unsub;
  }, []);

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const handlePatientChange = (e) => {
    const id = e.target.value;
    const p = patients.find(p => p.id === id);
    setForm(f => ({ ...f, patientId: id, patientName: p ? p.name : '' }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.patientId || !form.date || !form.time || !form.reason) return;
    setLoading(true);
    try {
      await createAdminAppointment({
        patientId: form.patientId,
        patientName: form.patientName,
        date: form.date,
        time: form.time,
        reason: form.reason,
        userId: form.patientId,
      });
      setForm({ patientId: '', patientName: '', date: '', time: '', reason: '' });
      showToast(t('appointmentBookedAdmin'), 'success');
    } catch {
      showToast(t('appointmentBookFailed'), 'error');
    } finally {
      setLoading(false);
    }
  };

  const inputCls = 'w-full px-4 py-3 bg-slate-900/70 border border-slate-700/60 rounded-xl text-slate-100 text-sm focus:border-teal-500/70 focus:outline-none focus:ring-1 focus:ring-teal-500/30 transition';
  const labelCls = 'block text-xs font-semibold text-slate-400 mb-1.5 uppercase tracking-wider';

  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
      <div className="glass-panel rounded-2xl overflow-hidden">
        <div className="px-6 py-5 border-b border-slate-800/60 flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-blue-500/10 flex items-center justify-center">
            <Icon d={ICONS.calendar} className="w-5 h-5 text-blue-400" />
          </div>
          <h2 className="text-base font-bold text-slate-200">{t('bookAppointmentAdmin')}</h2>
        </div>
        <form onSubmit={handleSubmit} className="p-6 grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="md:col-span-2">
            <label className={labelCls}>{t('selectPatient')}</label>
            <select value={form.patientId} onChange={handlePatientChange} className={inputCls} required>
              <option value="">{t('selectPatient')}</option>
              {patients.map(p => (
                <option key={p.id} value={p.id}>{p.name} — {p.phone}</option>
              ))}
            </select>
          </div>
          <div>
            <label className={labelCls}>{t('appointmentDate')}</label>
            <input type="date" value={form.date} onChange={e => set('date', e.target.value)} className={inputCls} required min={new Date().toISOString().split('T')[0]} />
          </div>
          <div>
            <label className={labelCls}>{t('appointmentTime')}</label>
            <select value={form.time} onChange={e => set('time', e.target.value)} className={inputCls} required>
              <option value="">{t('appointmentTime')}</option>
              {TIME_SLOTS.map(s => <option key={s} value={s}>{s}</option>)}
            </select>
          </div>
          <div className="md:col-span-2">
            <label className={labelCls}>{t('visitReason')}</label>
            <textarea value={form.reason} onChange={e => set('reason', e.target.value)} rows={3} className={`${inputCls} resize-none`} placeholder={t('visitReason')} required />
          </div>
          <div className="md:col-span-2">
            <button type="submit" disabled={loading} className="w-full py-3.5 bg-blue-500 hover:bg-blue-400 disabled:opacity-50 text-white font-bold rounded-xl transition text-sm cursor-pointer">
              {loading ? t('saving') : t('bookBtn')}
            </button>
          </div>
        </form>
      </div>
    </motion.div>
  );
}

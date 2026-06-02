import { useState } from 'react';
import { motion } from 'framer-motion';
import Icon, { ICONS } from './Icon';
import { addPatient } from '../../services/adminService';

export default function AddPatientSection({ t, showToast }) {
  const [form, setForm] = useState({ name: '', age: '', gender: 'male', phone: '', email: '', address: '', notes: '' });
  const [loading, setLoading] = useState(false);

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.phone.trim()) return;
    setLoading(true);
    try {
      await addPatient(form);
      setForm({ name: '', age: '', gender: 'male', phone: '', email: '', address: '', notes: '' });
      showToast(t('patientAdded'), 'success');
    } catch {
      showToast(t('patientAddFailed'), 'error');
    } finally {
      setLoading(false);
    }
  };

  const inputCls = 'w-full px-4 py-3 bg-slate-900/70 border border-slate-700/60 rounded-xl text-slate-100 text-sm focus:border-teal-500/70 focus:outline-none focus:ring-1 focus:ring-teal-500/30 placeholder-slate-500 transition';
  const labelCls = 'block text-xs font-semibold text-slate-400 mb-1.5 uppercase tracking-wider';

  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
      <div className="glass-panel rounded-2xl overflow-hidden">
        <div className="px-6 py-5 border-b border-slate-800/60 flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-teal-500/10 flex items-center justify-center">
            <Icon d={ICONS.addPatient} className="w-5 h-5 text-teal-400" />
          </div>
          <h2 className="text-base font-bold text-slate-200">{t('addPatient')}</h2>
        </div>
        <form onSubmit={handleSubmit} className="p-6 grid grid-cols-1 md:grid-cols-2 gap-5">
          <div>
            <label className={labelCls}>{t('patientFullName')}</label>
            <input value={form.name} onChange={e => set('name', e.target.value)} className={inputCls} placeholder={t('patientFullName')} required />
          </div>
          <div>
            <label className={labelCls}>{t('patientPhone')}</label>
            <input value={form.phone} onChange={e => set('phone', e.target.value)} className={inputCls} placeholder="01xxxxxxxxx" required />
          </div>
          <div>
            <label className={labelCls}>{t('patientAge')}</label>
            <input type="number" min="0" max="120" value={form.age} onChange={e => set('age', e.target.value)} className={inputCls} placeholder="25" />
          </div>
          <div>
            <label className={labelCls}>{t('patientGender')}</label>
            <select value={form.gender} onChange={e => set('gender', e.target.value)} className={inputCls}>
              <option value="male">{t('male')}</option>
              <option value="female">{t('female')}</option>
            </select>
          </div>
          <div>
            <label className={labelCls}>{t('patientEmail')}</label>
            <input type="email" value={form.email} onChange={e => set('email', e.target.value)} className={inputCls} placeholder="example@email.com" />
          </div>
          <div>
            <label className={labelCls}>{t('patientAddress')}</label>
            <input value={form.address} onChange={e => set('address', e.target.value)} className={inputCls} placeholder={t('patientAddress')} />
          </div>
          <div className="md:col-span-2">
            <label className={labelCls}>{t('patientNotes')}</label>
            <textarea value={form.notes} onChange={e => set('notes', e.target.value)} rows={3} className={`${inputCls} resize-none`} placeholder={t('patientNotes')} />
          </div>
          <div className="md:col-span-2">
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 bg-teal-500 hover:bg-teal-400 disabled:opacity-50 text-slate-950 font-bold rounded-xl transition text-sm cursor-pointer"
            >
              {loading ? t('saving') : t('addPatientBtn')}
            </button>
          </div>
        </form>
      </div>
    </motion.div>
  );
}

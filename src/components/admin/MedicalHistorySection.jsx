import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Icon, {ICONS} from './Icon';
import { subscribeToAllPatients, subscribeToMedicalHistory, addMedicalRecord } from '../../services/adminService';

export default function MedicalHistorySection({ t, selectedPatient, showToast }) {
  const [patients, setPatients] = useState([]);
  const [pickedPatient, setPickedPatient] = useState(selectedPatient || null);
  const [history, setHistory] = useState([]);
  const [loadingHistory, setLoadingHistory] = useState(false);
  const [showAddRecord, setShowAddRecord] = useState(false);
  const [record, setRecord] = useState({ visitDate: '', diagnosis: '', treatment: '', prescription: '', notes: '' });
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const unsub = subscribeToAllPatients(setPatients);
    return unsub;
  }, []);

  useEffect(() => {
    if (selectedPatient) setPickedPatient(selectedPatient);
  }, [selectedPatient]);

  useEffect(() => {
    if (!pickedPatient) { setHistory([]); return; }
    setLoadingHistory(true);
    const unsub = subscribeToMedicalHistory(pickedPatient.id, (h) => {
      setHistory(h);
      setLoadingHistory(false);
    });
    return unsub;
  }, [pickedPatient]);

  const handleAddRecord = async (e) => {
    e.preventDefault();
    if (!record.visitDate || !record.diagnosis) return;
    setSaving(true);
    try {
      await addMedicalRecord(pickedPatient.id, record);
      setRecord({ visitDate: '', diagnosis: '', treatment: '', prescription: '', notes: '' });
      setShowAddRecord(false);
      const h = await getMedicalHistory(pickedPatient.id);
      setHistory(h);
      showToast(t('recordAdded'), 'success');
    } catch {
      showToast(t('recordAddFailed'), 'error');
    } finally {
      setSaving(false);
    }
  };

  const inputCls = 'w-full px-4 py-3 bg-slate-900/70 border border-slate-700/60 rounded-xl text-slate-100 text-sm focus:border-teal-500/70 focus:outline-none transition';
  const labelCls = 'block text-xs font-semibold text-slate-400 mb-1.5 uppercase tracking-wider';

  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="space-y-5">
      {/* Patient Picker */}
      <div className="glass-panel rounded-2xl p-5">
        <label className={labelCls}>{t('selectPatient')}</label>
        <select
          value={pickedPatient?.id || ''}
          onChange={e => setPickedPatient(patients.find(p => p.id === e.target.value) || null)}
          className={inputCls}
        >
          <option value="">{t('selectPatient')}</option>
          {patients.map(p => <option key={p.id} value={p.id}>{p.name} — {p.phone}</option>)}
        </select>
      </div>

      {pickedPatient && (
        <>
          {/* Patient Info Card */}
          <div className="glass-panel rounded-2xl p-5 flex items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-violet-500/20 flex items-center justify-center">
                <Icon d={ICONS.user} className="w-6 h-6 text-violet-400" />
              </div>
              <div>
                <p className="font-bold text-slate-200">{pickedPatient.name}</p>
                <p className="text-slate-400 text-sm">{pickedPatient.phone} {pickedPatient.age ? `· ${pickedPatient.age} ${t('patientAge')}` : ''}</p>
              </div>
            </div>
            <button
              onClick={() => setShowAddRecord(v => !v)}
              className="flex items-center gap-2 px-4 py-2 bg-teal-500/10 hover:bg-teal-500/20 text-teal-400 rounded-xl text-sm font-semibold transition cursor-pointer"
            >
              <Icon d={ICONS.plus} className="w-4 h-4" />
              {t('addRecord')}
            </button>
          </div>

          {/* Add Record Form */}
          <AnimatePresence>
            {showAddRecord && (
              <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}>
                <div className="glass-panel rounded-2xl overflow-hidden">
                  <div className="px-6 py-4 border-b border-slate-800/60">
                    <h3 className="font-bold text-slate-200 text-sm">{t('addRecord')}</h3>
                  </div>
                  <form onSubmit={handleAddRecord} className="p-6 grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className={labelCls}>{t('visitDate')}</label>
                      <input type="date" value={record.visitDate} onChange={e => setRecord(r => ({...r, visitDate: e.target.value}))} className={inputCls} required />
                    </div>
                    <div>
                      <label className={labelCls}>{t('diagnosis')}</label>
                      <input value={record.diagnosis} onChange={e => setRecord(r => ({...r, diagnosis: e.target.value}))} className={inputCls} placeholder={t('diagnosis')} required />
                    </div>
                    <div>
                      <label className={labelCls}>{t('treatment')}</label>
                      <input value={record.treatment} onChange={e => setRecord(r => ({...r, treatment: e.target.value}))} className={inputCls} placeholder={t('treatment')} />
                    </div>
                    <div>
                      <label className={labelCls}>{t('prescription')}</label>
                      <input value={record.prescription} onChange={e => setRecord(r => ({...r, prescription: e.target.value}))} className={inputCls} placeholder={t('prescription')} />
                    </div>
                    <div className="md:col-span-2">
                      <label className={labelCls}>{t('notes')}</label>
                      <textarea value={record.notes} onChange={e => setRecord(r => ({...r, notes: e.target.value}))} rows={2} className={`${inputCls} resize-none`} placeholder={t('notes')} />
                    </div>
                    <div className="md:col-span-2 flex gap-3">
                      <button type="submit" disabled={saving} className="flex-1 py-3 bg-teal-500 hover:bg-teal-400 disabled:opacity-50 text-slate-950 font-bold rounded-xl transition text-sm cursor-pointer">
                        {saving ? t('saving') : t('addRecord')}
                      </button>
                      <button type="button" onClick={() => setShowAddRecord(false)} className="flex-1 py-3 bg-slate-700 hover:bg-slate-600 text-slate-200 font-bold rounded-xl transition text-sm cursor-pointer">
                        {t('cancel')}
                      </button>
                    </div>
                  </form>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* History Records */}
          <div className="glass-panel rounded-2xl overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-800/60">
              <h3 className="font-bold text-slate-200 text-sm">{t('medicalHistory')}</h3>
            </div>
            {loadingHistory ? (
              <div className="py-10 text-center text-slate-400 text-sm">{t('loading')}</div>
            ) : history.length === 0 ? (
              <div className="py-10 text-center text-slate-400 text-sm">{t('noHistoryFound')}</div>
            ) : (
              <div className="divide-y divide-slate-800/40">
                {history.map((rec, idx) => (
                  <div key={rec.id || idx} className="p-5 hover:bg-slate-800/20 transition">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-2 h-2 rounded-full bg-teal-400" />
                      <span className="text-teal-400 text-sm font-semibold">{rec.visitDate}</span>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pl-5">
                      {rec.diagnosis && (
                        <div>
                          <p className="text-xs text-slate-500 font-semibold uppercase tracking-wider mb-0.5">{t('diagnosis')}</p>
                          <p className="text-slate-300 text-sm">{rec.diagnosis}</p>
                        </div>
                      )}
                      {rec.treatment && (
                        <div>
                          <p className="text-xs text-slate-500 font-semibold uppercase tracking-wider mb-0.5">{t('treatment')}</p>
                          <p className="text-slate-300 text-sm">{rec.treatment}</p>
                        </div>
                      )}
                      {rec.prescription && (
                        <div>
                          <p className="text-xs text-slate-500 font-semibold uppercase tracking-wider mb-0.5">{t('prescription')}</p>
                          <p className="text-slate-300 text-sm">{rec.prescription}</p>
                        </div>
                      )}
                      {rec.notes && (
                        <div className="md:col-span-2">
                          <p className="text-xs text-slate-500 font-semibold uppercase tracking-wider mb-0.5">{t('notes')}</p>
                          <p className="text-slate-400 text-sm">{rec.notes}</p>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </>
      )}
    </motion.div>
  );
}

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
//import Icon from './Icon';
import Icon, { ICONS } from './Icon';
import StatusBadge from './StatusBadge';
import ConfirmDialog from './ConfirmDialog';
import { TIME_SLOTS } from './constants';
import { subscribeToAllAppointments, updateAppointment, cancelAppointment, deleteAppointmentAdmin, approveAppointment, rejectAppointment } from '../../services/adminService';

export default function ManageBookingsSection({ t, showToast }) {
  const [appointments, setAppointments] = useState([]);
  const [filter, setFilter] = useState('all');
  const [editModal, setEditModal] = useState(null);
  const [confirm, setConfirm] = useState(null);
  const [editForm, setEditForm] = useState({});
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const unsub = subscribeToAllAppointments(setAppointments);
    return unsub;
  }, []);

  const filtered = filter === 'all' ? appointments : appointments.filter(a => a.status === filter);

  const handleEdit = (appt) => {
    setEditForm({ date: appt.date, time: appt.time, reason: appt.reason, status: appt.status });
    setEditModal(appt);
  };  

  const handleSaveEdit = async () => {
    setSaving(true);
    try {
      await updateAppointment(editModal.id, editForm);
      showToast(t('updateSuccess'), 'success');
      setEditModal(null);
    } catch {
      showToast(t('operationFailed'), 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleCancel = (id) => {
    setConfirm({ message: t('confirmCancel'), action: async () => {
      try { await cancelAppointment(id); showToast(t('updateSuccess'), 'success'); }
      catch { showToast(t('operationFailed'), 'error'); }
      setConfirm(null);
    }});
  };

  const handleDelete = (id) => {
    setConfirm({ message: t('confirmDelete'), action: async () => {
      try { await deleteAppointmentAdmin(id); showToast(t('deleteSuccess'), 'success'); }
      catch { showToast(t('operationFailed'), 'error'); }
      setConfirm(null);
    }});
  };

  const handleApprove = async (id) => {
    try {
      await approveAppointment(id);
      showToast(t('appointmentApproved'), 'success');
    } catch {
      showToast(t('operationFailed'), 'error');
    }
  };

  const handleReject = async (id) => {
    try {
      await rejectAppointment(id);
      showToast(t('appointmentRejected'), 'success');
    } catch {
      showToast(t('operationFailed'), 'error');
    }
  };

  const inputCls = 'w-full px-3 py-2.5 bg-slate-900/70 border border-slate-700/60 rounded-xl text-slate-100 text-sm focus:border-teal-500/70 focus:outline-none transition';

  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="space-y-5">
      {confirm && <ConfirmDialog message={confirm.message} onYes={confirm.action} onNo={() => setConfirm(null)} t={t} />}

      {/* Edit Modal */}
      <AnimatePresence>
        {editModal && (
          <div className="fixed inset-0 z-[140] flex items-center justify-center bg-slate-950/70 backdrop-blur-sm p-4">
            <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }}
              className="glass-panel rounded-2xl p-6 w-full max-w-md border border-slate-700/50">
              <div className="flex items-center justify-between mb-5">
                <h3 className="font-bold text-slate-200">{t('editAppointment')}</h3>
                <button onClick={() => setEditModal(null)} className="text-slate-400 hover:text-slate-200 cursor-pointer"><Icon d={ICONS.close} className="w-5 h-5" /></button>
              </div>
              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-1.5 uppercase tracking-wider">{t('appointmentDate')}</label>
                  <input type="date" value={editForm.date} onChange={e => setEditForm(f => ({...f, date: e.target.value}))} className={inputCls} />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-1.5 uppercase tracking-wider">{t('appointmentTime')}</label>
                  <select value={editForm.time} onChange={e => setEditForm(f => ({...f, time: e.target.value}))} className={inputCls}>
                    {TIME_SLOTS.map(s => <option key={s} value={s}>{s}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-1.5 uppercase tracking-wider">{t('visitReason')}</label>
                  <textarea value={editForm.reason} onChange={e => setEditForm(f => ({...f, reason: e.target.value}))} rows={3} className={`${inputCls} resize-none`} />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-1.5 uppercase tracking-wider">{t('status')}</label>
                  <select value={editForm.status} onChange={e => setEditForm(f => ({...f, status: e.target.value}))} className={inputCls}>
                    <option value="confirmed">{t('statusConfirmed')}</option>
                    <option value="cancelled">{t('statusCancelled')}</option>
                    <option value="pending">{t('statusPending')}</option>
                  </select>
                </div>
              </div>
              <div className="flex gap-3 mt-5">
                <button onClick={handleSaveEdit} disabled={saving} className="flex-1 py-2.5 bg-teal-500 hover:bg-teal-400 disabled:opacity-50 text-slate-950 font-bold rounded-xl transition text-sm cursor-pointer">
                  {saving ? t('saving') : t('save')}
                </button>
                <button onClick={() => setEditModal(null)} className="flex-1 py-2.5 bg-slate-700 hover:bg-slate-600 text-slate-200 font-bold rounded-xl transition text-sm cursor-pointer">
                  {t('cancel')}
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Filter Tabs */}
      <div className="flex gap-2">
        {['all','confirmed','cancelled','pending'].map(f => (
          <button key={f} onClick={() => setFilter(f)}
            className={`px-4 py-2 rounded-xl text-xs font-semibold transition cursor-pointer ${filter === f ? 'bg-teal-500 text-slate-950' : 'bg-slate-800 text-slate-400 hover:text-slate-200'}`}>
            {f === 'all' ? t('allAppointments') : t(`status${f.charAt(0).toUpperCase() + f.slice(1)}`)}
          </button>
        ))}
      </div>

      <div className="glass-panel rounded-2xl overflow-hidden">
        {filtered.length === 0 ? (
          <div className="py-12 text-center text-slate-400 text-sm">{t('noAppointmentsAdmin')}</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-slate-800/60">
                  {['userName','appointmentDate','time','visitReason','status','actions'].map(k => (
                    <th key={k} className="px-5 py-3 text-left text-xs font-semibold text-slate-400 uppercase tracking-wider whitespace-nowrap">{k === 'userName' ? t('name') : t(k)}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/40">
                {filtered.map(a => (
                  <tr key={a.id} className="hover:bg-slate-800/20 transition">
                    <td className="px-5 py-4 text-slate-200 font-medium whitespace-nowrap">{a.userName || a.patientName || '—'}</td>
                    <td className="px-5 py-4 text-slate-300 whitespace-nowrap">{a.date}</td>
                    <td className="px-5 py-4 text-slate-300 whitespace-nowrap">{a.time}</td>
                    <td className="px-5 py-4 text-slate-400 max-w-[160px] truncate">{a.reason}</td>
                    <td className="px-5 py-4"><StatusBadge status={a.status} t={t} /></td>
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-2">
                        <button onClick={() => handleEdit(a)} title={t('editAppointment')}
                          className="p-1.5 rounded-lg bg-blue-500/10 hover:bg-blue-500/20 text-blue-400 transition cursor-pointer">
                          <Icon d={ICONS.edit} className="w-3.5 h-3.5" />
                        </button>
                        {a.status === 'pending' && (
                          <>
                            <button onClick={() => handleApprove(a.id)} title={t('approveAppointment')}
                              className="p-1.5 rounded-lg bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 transition cursor-pointer">
                              <Icon d={ICONS.check} className="w-3.5 h-3.5" />
                            </button>
                            <button onClick={() => handleReject(a.id)} title={t('rejectAppointment')}
                              className="p-1.5 rounded-lg bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 transition cursor-pointer">
                              <Icon d={ICONS.x} className="w-3.5 h-3.5" />
                            </button>
                          </>
                        )}
                        {a.status !== 'cancelled' && a.status !== 'rejected' && (
                          <button onClick={() => handleCancel(a.id)} title={t('cancelAppointment')}
                            className="p-1.5 rounded-lg bg-amber-500/10 hover:bg-amber-500/20 text-amber-400 transition cursor-pointer">
                            <Icon d={ICONS.x} className="w-3.5 h-3.5" />
                          </button>
                        )}
                        <button onClick={() => handleDelete(a.id)} title={t('deleteAppointment')}
                          className="p-1.5 rounded-lg bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 transition cursor-pointer">
                          <Icon d={ICONS.trash} className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </motion.div>
  );
}

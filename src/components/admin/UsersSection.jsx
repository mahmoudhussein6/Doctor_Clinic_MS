import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Icon, { ICONS } from './Icon';
import StatusBadge from './StatusBadge';
import { subscribeToAllUsers, subscribeToAllAppointments } from '../../services/adminService';

export default function UsersSection({ t }) {
  const [users, setUsers] = useState([]);
  const [appointments, setAppointments] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);

  useEffect(() => {
    const usersUnsub = subscribeToAllUsers(setUsers);
    const appointmentsUnsub = subscribeToAllAppointments(setAppointments);
    return () => {
      usersUnsub();
      appointmentsUnsub();
    };
  }, []);

  const getUserAppointments = (userId) => {
    return appointments.filter(a => a.userId === userId);
  };

  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="space-y-5">
      <div className="glass-panel rounded-2xl overflow-hidden">
        <div className="px-6 py-5 border-b border-slate-800/60 flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-violet-500/10 flex items-center justify-center">
            <Icon d={ICONS.user} className="w-5 h-5 text-violet-400" />
          </div>
          <h2 className="text-base font-bold text-slate-200">{t('users')}</h2>
          <span className="ml-auto text-xs text-slate-400 font-semibold">{users.length}</span>
        </div>

        {users.length === 0 ? (
          <div className="py-12 text-center text-slate-400 text-sm">{t('noUsersFound')}</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-slate-800/60">
                  {['name', 'email', 'phone', 'appointments', 'actions'].map(k => (
                    <th key={k} className="px-5 py-3 text-left text-xs font-semibold text-slate-400 uppercase tracking-wider whitespace-nowrap">
                      {t(k)}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/40">
                {users.map(u => {
                  const userAppointments = getUserAppointments(u.id);
                  return (
                    <tr key={u.id} className="hover:bg-slate-800/20 transition">
                      <td className="px-5 py-4 text-slate-200 font-medium whitespace-nowrap">
                        {u.displayName || u.firstName + ' ' + u.lastName || '—'}
                      </td>
                      <td className="px-5 py-4 text-slate-300 whitespace-nowrap">{u.email || '—'}</td>
                      <td className="px-5 py-4 text-slate-300 whitespace-nowrap">{u.phone || '—'}</td>
                      <td className="px-5 py-4 text-slate-400">{userAppointments.length}</td>
                      <td className="px-5 py-4">
                        <button
                          onClick={() => setSelectedUser(u)}
                          className="flex items-center gap-1.5 px-3 py-1.5 bg-violet-500/10 hover:bg-violet-500/20 text-violet-400 rounded-lg text-xs font-semibold transition cursor-pointer"
                        >
                          <Icon d={ICONS.eye} className="w-3.5 h-3.5" />
                          {t('viewAppointments')}
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* User Appointments Modal */}
      <AnimatePresence>
        {selectedUser && (
          <div className="fixed inset-0 z-[140] flex items-center justify-center bg-slate-950/70 backdrop-blur-sm p-4">
            <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }}
              className="glass-panel rounded-2xl p-6 w-full max-w-2xl border border-slate-700/50 max-h-[80vh] overflow-y-auto">
              <div className="flex items-center justify-between mb-5">
                <h3 className="font-bold text-slate-200">{t('viewAppointments')} - {selectedUser.displayName || selectedUser.firstName + ' ' + selectedUser.lastName}</h3>
                <button onClick={() => setSelectedUser(null)} className="text-slate-400 hover:text-slate-200 cursor-pointer"><Icon d={ICONS.close} className="w-5 h-5" /></button>
              </div>
              {getUserAppointments(selectedUser.id).length === 0 ? (
                <div className="py-8 text-center text-slate-400 text-sm">{t('noAppointmentsAdmin')}</div>
              ) : (
                <div className="space-y-3">
                  {getUserAppointments(selectedUser.id).map(a => (
                    <div key={a.id} className="p-4 bg-slate-900/50 border border-slate-800 rounded-xl">
                      <div className="flex justify-between items-start mb-2">
                        <span className="text-teal-400 font-semibold">{a.date}</span>
                        <StatusBadge status={a.status} t={t} />
                      </div>
                      <p className="text-slate-300 text-sm mb-1">{a.time}</p>
                      <p className="text-slate-400 text-sm">{a.reason}</p>
                    </div>
                  ))}
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import StatCard from './StatCard';
import StatusBadge from './StatusBadge';
import { subscribeToDashboardStats, subscribeToAllAppointments } from '../../services/adminService';

export default function OverviewSection({ t }) {
  const [stats, setStats] = useState(null);
  const [appointments, setAppointments] = useState([]);

  useEffect(() => {
    const statsUnsub = subscribeToDashboardStats(setStats);
    const appointmentsUnsub = subscribeToAllAppointments((data) => setAppointments(data));
    return () => {
      statsUnsub();
      appointmentsUnsub();
    };
  }, []);

  const today = new Date().toISOString().split('T')[0];
  const todayAppts = appointments.filter(a => a.date === today);

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8">
      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
        <StatCard label={t('totalPatients')} value={stats?.totalPatients} icon="patients" color="blue" delay={0} />
        <StatCard label={t('totalUsers')} value={stats?.totalUsers} icon="user" color="violet" delay={0.05} />
        <StatCard label={t('todayAppts')} value={stats?.todayAppointments} icon="calendar" color="teal" delay={0.1} />
        <StatCard label={t('confirmedAppts')} value={stats?.confirmedAppointments} icon="check" color="emerald" delay={0.15} />
        <StatCard label={t('cancelledAppts')} value={stats?.cancelledAppointments} icon="x" color="rose" delay={0.2} />
      </div>

      {/* Today's Appointments Table */}
      <div className="glass-panel rounded-2xl overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-800/60">
          <h2 className="text-base font-bold text-slate-200">{t('todayAppts')}</h2>
        </div>
        {todayAppts.length === 0 ? (
          <div className="py-12 text-center text-slate-400 text-sm">{t('noAppointmentsAdmin')}</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-slate-800/60">
                  {['patientName', 'time', 'visitReason', 'status'].map(k => (
                    <th key={k} className="px-6 py-3 text-left text-xs font-semibold text-slate-400 uppercase tracking-wider">
                      {t(k === 'patientName' ? 'patientFullName' : k === 'visitReason' ? 'visitReason' : k)}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/40">
                {todayAppts.map(a => (
                  <tr key={a.id} className="hover:bg-slate-800/30 transition">
                    <td className="px-6 py-4 text-slate-200 font-medium">{a.userName || a.patientName || '—'}</td>
                    <td className="px-6 py-4 text-slate-300">{a.time}</td>
                    <td className="px-6 py-4 text-slate-400 max-w-[180px] truncate">{a.reason}</td>
                    <td className="px-6 py-4">
                      <StatusBadge status={a.status} t={t} />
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

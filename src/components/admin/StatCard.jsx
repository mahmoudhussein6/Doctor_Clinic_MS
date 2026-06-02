import { motion } from 'framer-motion';
import Icon, { ICONS } from './Icon';

export default function StatCard({ label, value, icon, color, delay = 0 }) {
  const colorMap = {
    blue:    { ring: 'ring-blue-500/20',   icon: 'text-blue-400',    bg: 'bg-blue-500/10' },
    teal:    { ring: 'ring-teal-500/20',   icon: 'text-teal-400',    bg: 'bg-teal-500/10' },
    emerald: { ring: 'ring-emerald-500/20',icon: 'text-emerald-400', bg: 'bg-emerald-500/10' },
    rose:    { ring: 'ring-rose-500/20',   icon: 'text-rose-400',    bg: 'bg-rose-500/10' },
    violet:  { ring: 'ring-violet-500/20', icon: 'text-violet-400',  bg: 'bg-violet-500/10' },
  };
  const c = colorMap[color] || colorMap.teal;
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay }}
      className={`glass-panel rounded-2xl p-5 ring-1 ${c.ring}`}
    >
      <div className="flex items-center justify-between mb-3">
        <div className={`w-10 h-10 rounded-xl ${c.bg} flex items-center justify-center`}>
          <Icon d={ICONS[icon]} className={`w-5 h-5 ${c.icon}`} />
        </div>
      </div>
      <p className="text-3xl font-extrabold text-slate-100 mb-1">{value ?? '—'}</p>
      <p className="text-xs text-slate-400 font-medium">{label}</p>
    </motion.div>
  );
}

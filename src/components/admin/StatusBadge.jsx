export default function StatusBadge({ status, t }) {
  const map = {
    confirmed: 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400',
    cancelled: 'bg-rose-500/10 border-rose-500/30 text-rose-400',
    pending:   'bg-amber-500/10 border-amber-500/30 text-amber-400',
    rejected:  'bg-red-500/10 border-red-500/30 text-red-400',
  };
  const labelMap = {
    confirmed: t('statusConfirmed'),
    cancelled: t('statusCancelled'),
    pending:   t('statusPending'),
    rejected:  t('statusRejected'),
  };
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold border ${map[status] || map.pending}`}>
      {labelMap[status] || status}
    </span>
  );
}

import { motion } from 'framer-motion';

export default function ConfirmDialog({ message, onYes, onNo, t }) {
  return (
    <div className="fixed inset-0 z-[150] flex items-center justify-center bg-slate-950/70 backdrop-blur-sm">
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="glass-panel rounded-2xl p-6 max-w-sm w-full mx-4 border border-slate-700/50"
      >
        <p className="text-slate-200 font-semibold mb-6 text-center">{message}</p>
        <div className="flex gap-3">
          <button onClick={onYes} className="flex-1 py-2.5 bg-rose-500 hover:bg-rose-600 text-white font-bold rounded-xl transition cursor-pointer text-sm">
            {t('confirmYes')}
          </button>
          <button onClick={onNo} className="flex-1 py-2.5 bg-slate-700 hover:bg-slate-600 text-slate-200 font-bold rounded-xl transition cursor-pointer text-sm">
            {t('confirmNo')}
          </button>
        </div>
      </motion.div>
    </div>
  );
}

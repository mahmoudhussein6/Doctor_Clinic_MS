import { useEffect } from 'react';
import { motion } from 'framer-motion';

export default function Toast({ msg, type, onClose }) {
  useEffect(() => {
    const t = setTimeout(onClose, 3500);
    return () => clearTimeout(t);
  }, [onClose]);
  
  const colors = type === 'success'
    ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-300'
    : 'bg-red-500/15 border-red-500/40 text-red-300';
  
  return (
    <motion.div
      initial={{ opacity: 0, y: -20, x: '-50%' }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className={`fixed top-6 left-1/2 z-[200] px-6 py-3 rounded-2xl border text-sm font-semibold shadow-2xl ${colors}`}
    >
      {msg}
    </motion.div>
  );
}

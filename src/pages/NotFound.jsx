import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

export default function NotFound({ t }) {
  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center"
      >
        <h1 className="text-8xl font-bold text-teal-500 mb-4">404</h1>
        <h2 className="text-2xl font-bold text-slate-200 mb-4">{t('pageNotFound') || 'Page Not Found'}</h2>
        <p className="text-slate-400 mb-8 max-w-md">
          {t('pageNotFoundDesc') || 'The page you are looking for does not exist or has been moved.'}
        </p>
        <Link
          to="/"
          className="inline-block px-6 py-3 bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold rounded-xl transition cursor-pointer"
        >
          {t('goHome') || 'Go Home'}
        </Link>
      </motion.div>
    </div>
  );
}

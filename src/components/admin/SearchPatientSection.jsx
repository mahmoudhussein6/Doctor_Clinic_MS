import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import Icon, { ICONS } from './Icon';
import { searchPatients } from '../../services/adminService';

export default function SearchPatientSection({ t, onViewHistory }) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);
  const debounceRef = useRef(null);

  const doSearch = async (q) => {
    if (!q.trim()) { setResults([]); setSearched(false); return; }
    setLoading(true);
    try {
      const res = await searchPatients(q);
      setResults(res);
      setSearched(true);
    } finally { setLoading(false); }
  };

  const handleChange = (e) => {
    const v = e.target.value;
    setQuery(v);
    clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => doSearch(v), 400);
  };

  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="space-y-5">
      <div className="glass-panel rounded-2xl p-5">
        <div className="relative">
          <Icon d={ICONS.search} className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
          <input
            id="patient-search-input"
            value={query}
            onChange={handleChange}
            className="w-full pl-11 pr-4 py-3.5 bg-slate-900/70 border border-slate-700/60 rounded-xl text-slate-100 text-sm focus:border-teal-500/70 focus:outline-none focus:ring-1 focus:ring-teal-500/30 placeholder-slate-500 transition"
            placeholder={t('searchByName')}
          />
          {loading && (
            <div className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 border-2 border-teal-500/40 border-t-teal-400 rounded-full animate-spin" />
          )}
        </div>
      </div>

      <div className="glass-panel rounded-2xl overflow-hidden">
        {!searched ? (
          <div className="py-14 text-center text-slate-500 text-sm">
            <Icon d={ICONS.search} className="w-10 h-10 mx-auto mb-3 opacity-30" />
            <p>{t('searchByName')}</p>
          </div>
        ) : results.length === 0 ? (
          <div className="py-12 text-center text-slate-400 text-sm">{t('noResults')}</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-slate-800/60">
                  {['name','phone','patientEmail','patientAge','patientGender','actions'].map(k => (
                    <th key={k} className="px-5 py-3 text-left text-xs font-semibold text-slate-400 uppercase tracking-wider whitespace-nowrap">
                      {t(k === 'name' ? 'patientFullName' : k === 'phone' ? 'patientPhone' : k)}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/40">
                {results.map(p => (
                  <tr key={p.id} className="hover:bg-slate-800/20 transition">
                    <td className="px-5 py-4 text-slate-200 font-medium">{p.name}</td>
                    <td className="px-5 py-4 text-slate-300">{p.phone}</td>
                    <td className="px-5 py-4 text-slate-400">{p.email || '—'}</td>
                    <td className="px-5 py-4 text-slate-400">{p.age || '—'}</td>
                    <td className="px-5 py-4 text-slate-400">{p.gender ? t(p.gender) : '—'}</td>
                    <td className="px-5 py-4">
                      <button
                        onClick={() => onViewHistory(p)}
                        className="flex items-center gap-1.5 px-3 py-1.5 bg-violet-500/10 hover:bg-violet-500/20 text-violet-400 rounded-lg text-xs font-semibold transition cursor-pointer"
                      >
                        <Icon d={ICONS.history} className="w-3.5 h-3.5" />
                        {t('viewHistory')}
                      </button>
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

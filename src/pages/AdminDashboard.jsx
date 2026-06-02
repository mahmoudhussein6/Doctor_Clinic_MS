import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import Icon, { ICONS } from '../components/admin/Icon';
import { navItems } from '../components/admin/constants';
import Toast from '../components/admin/Toast';
import OverviewSection from '../components/admin/OverviewSection';
import AddPatientSection from '../components/admin/AddPatientSection';
import BookAppointmentSection from '../components/admin/BookAppointmentSection';
import ManageBookingsSection from '../components/admin/ManageBookingsSection';
import SearchPatientSection from '../components/admin/SearchPatientSection';
import MedicalHistorySection from '../components/admin/MedicalHistorySection';
import UsersSection from '../components/admin/UsersSection';

// ─── Main Admin Dashboard ─────────────────────────────────────────────────────
export default function AdminDashboard({ t, lang, setLang }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [activeSection, setActiveSection] = useState('overview');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [toast, setToast] = useState(null);
  const [historyPatient, setHistoryPatient] = useState(null);

  const displayName = user?.displayName || user?.email?.split('@')[0] || 'Admin';

  const handleLogout = async () => { await logout(); navigate('/'); };

  const showToast = (msg, type = 'success') => setToast({ msg, type });

  const handleViewHistory = (patient) => {
    setHistoryPatient(patient);
    setActiveSection('medicalHistory');
  };

  const sectionLabel = (key) => {
    const labelMap = {
      overview: t('overview'),
      addPatient: t('addPatient'),
      bookAppointmentAdmin: t('bookAppointmentAdmin'),
      manageBookings: t('manageBookings'),
      searchPatient: t('searchPatient'),
      medicalHistory: t('medicalHistory'),
      users: t('users'),
    };
    return labelMap[key] || key;
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex">
      <AnimatePresence>
        {toast && <Toast key={toast.msg} msg={toast.msg} type={toast.type} onClose={() => setToast(null)} />}
      </AnimatePresence>

      {/* Sidebar Overlay (mobile) */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-30 bg-slate-950/60 lg:hidden" onClick={() => setSidebarOpen(false)} />
      )}

      {/* ── Sidebar ── */}
      <aside className={`
        fixed top-0 left-0 h-screen z-40 w-64 bg-slate-900/90 backdrop-blur-xl border-r border-slate-800/60
        flex flex-col transition-transform duration-300
        ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}
        lg:translate-x-0 lg:static lg:z-auto
      `}>
        {/* Logo */}
        <div className="px-5 py-5 border-b border-slate-800/60">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-teal-500/20 flex items-center justify-center shrink-0">
              <svg className="w-5 h-5 text-teal-400" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </div>
            <div className="min-w-0">
              <p className="text-sm font-extrabold text-slate-100 truncate">{t('adminDashboard')}</p>
              <p className="text-xs text-slate-500 truncate">{displayName}</p>
            </div>
          </div>
        </div>

        {/* Nav */}
        <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
          {navItems.map(({ key, icon }) => (
            <button
              key={key}
              id={`nav-${key}`}
              onClick={() => { setActiveSection(key); setSidebarOpen(false); }}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold transition cursor-pointer text-left
                ${activeSection === key
                  ? 'bg-teal-500/15 text-teal-400 ring-1 ring-teal-500/20'
                  : 'text-slate-400 hover:bg-slate-800/60 hover:text-slate-200'
                }`}
            >
              <Icon d={ICONS[icon]} className="w-4.5 h-4.5 w-5 h-5 shrink-0" />
              {sectionLabel(key)}
            </button>
          ))}
        </nav>

        {/* Sidebar Footer */}
        <div className="px-3 py-4 border-t border-slate-800/60 space-y-1">
          <button onClick={() => setLang(lang === 'ar' ? 'en' : 'ar')}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold text-slate-400 hover:bg-slate-800/60 hover:text-slate-200 transition cursor-pointer">
            {t('langToggleLabel')}
          </button>
          <Link to="/" className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold text-slate-400 hover:bg-slate-800/60 hover:text-slate-200 transition">
            {t('backToWebsite')}
          </Link>
          <button onClick={handleLogout}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold text-rose-400 hover:bg-rose-500/10 transition cursor-pointer">
            <Icon d={ICONS.logout} className="w-5 h-5 shrink-0" />
            {t('logout')}
          </button>
        </div>
      </aside>

      {/* ── Main Content ── */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Top Bar */}
        <header className="sticky top-0 z-20 bg-slate-950/80 backdrop-blur-md border-b border-slate-800/60 px-5 py-4 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(v => !v)}
              className="lg:hidden p-2 rounded-xl bg-slate-800 text-slate-400 hover:text-slate-200 transition cursor-pointer"
            >
              <Icon d={ICONS.menu} className="w-5 h-5" />
            </button>
            <h1 className="text-base font-bold text-slate-200">{sectionLabel(activeSection)}</h1>
          </div>
          <div className="flex items-center gap-2">
            <span className="hidden sm:block text-sm text-slate-400 font-medium">{displayName}</span>
            <div className="w-8 h-8 rounded-full bg-teal-500/20 flex items-center justify-center">
              <Icon d={ICONS.user} className="w-4 h-4 text-teal-400" />
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 p-5 md:p-7 overflow-y-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeSection}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
            >
              {activeSection === 'overview' && <OverviewSection t={t} />}
              {activeSection === 'addPatient' && <AddPatientSection t={t} showToast={showToast} />}
              {activeSection === 'bookAppointmentAdmin' && <BookAppointmentSection t={t} showToast={showToast} />}
              {activeSection === 'manageBookings' && <ManageBookingsSection t={t} showToast={showToast} />}
              {activeSection === 'searchPatient' && <SearchPatientSection t={t} onViewHistory={handleViewHistory} />}
              {activeSection === 'medicalHistory' && <MedicalHistorySection t={t} selectedPatient={historyPatient} showToast={showToast} />}
              {activeSection === 'users' && <UsersSection t={t} />}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
}

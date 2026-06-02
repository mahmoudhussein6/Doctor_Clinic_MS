import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

export default function Navbar({ lang, setLang, t }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <>
      {/* 1. STICKY NAVBAR */}
      <motion.header 
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className="fixed top-0 inset-x-0 z-45 bg-slate-950/80 backdrop-blur-md border-b border-slate-900/80 px-6 py-4 flex items-center justify-between"
      >
        {/* Brand Logo */}
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-teal-500 flex items-center justify-center text-slate-950 shadow-md shadow-teal-500/25">
            <svg className="w-5.5 h-5.5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z" />
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
          </div>
          <span className="font-extrabold text-sm md:text-base text-slate-100 tracking-wide">{t('clinicTitle')}</span>
        </div>

        {/* Desktop Menu links */}
        <nav className="hidden md:flex items-center gap-7 text-xs md:text-sm font-semibold text-slate-400">
          <a href="#hero" className="hover:text-teal-400 transition-colors">{t('home')}</a>
          <a href="#about" className="hover:text-teal-400 transition-colors">{t('about')}</a>
          <a href="#services" className="hover:text-teal-400 transition-colors">{t('services')}</a>
          <a href="#features" className="hover:text-teal-400 transition-colors">{t('features')}</a>
        </nav>

        {/* Buttons (Language, Login, Register) */}
        <div className="hidden md:flex items-center gap-3">
          <button
            onClick={() => setLang(lang === 'ar' ? 'en' : 'ar')}
            className="px-3 py-1.5 bg-slate-900 hover:bg-slate-850 hover:border-slate-700 text-teal-400 border border-slate-800 rounded-xl text-xs font-bold transition flex items-center gap-1.5 cursor-pointer active:scale-95 shadow-sm"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 21a3 3 0 11-6 0 3 3 0 016 0zm0 0h5.25M8 3.5a2.5 2.5 0 015 0M8 3.5H3.5m4.5 0L17.25 18M12.75 3.5h4.5M12.75 3.5L3.5 17.25M17.25 18a3 3 0 106 0 3 3 0 00-6 0z" />
            </svg>
            <span>{t('langToggleLabel')}</span>
          </button>

          <Link
            to="/login"
            className="px-4 py-2 bg-slate-900 hover:bg-slate-800 border border-slate-800 hover:border-slate-700 text-slate-100 font-bold text-xs md:text-sm rounded-xl transition duration-150 cursor-pointer"
          >
            {t('loginLink')}
          </Link>

          <Link
            to="/register"
            className="px-4 py-2 bg-teal-500 hover:bg-teal-400 active:scale-95 text-slate-950 font-bold text-xs md:text-sm rounded-xl transition duration-150 cursor-pointer"
          >
            {t('registerLink')}
          </Link>
        </div>

        {/* Mobile menu hamburger */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="p-1.5 bg-slate-900 border border-slate-800 text-slate-400 rounded-xl md:hidden cursor-pointer"
        >
          <svg className="w-5.5 h-5.5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
          </svg>
        </button>
      </motion.header>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-49 bg-slate-950 p-6 pt-24 space-y-6 flex flex-col md:hidden animate-in slide-in-from-top duration-200">
          <nav className="flex flex-col gap-5 text-sm font-bold text-slate-300">
            <a href="#hero" onClick={() => setMobileMenuOpen(false)} className="hover:text-teal-400">{t('home')}</a>
            <a href="#about" onClick={() => setMobileMenuOpen(false)} className="hover:text-teal-400">{t('about')}</a>
            <a href="#services" onClick={() => setMobileMenuOpen(false)} className="hover:text-teal-400">{t('services')}</a>
            <a href="#features" onClick={() => setMobileMenuOpen(false)} className="hover:text-teal-400">{t('features')}</a>
          </nav>
          <div className="flex flex-col gap-3 pt-6 border-t border-slate-900">
            <button
              onClick={() => { setLang(lang === 'ar' ? 'en' : 'ar'); setMobileMenuOpen(false); }}
              className="px-4 py-2.5 bg-slate-900 border border-slate-800 text-teal-400 font-bold rounded-xl text-xs flex justify-center items-center gap-2"
            >
              {t('langToggleLabel')}
            </button>
            <Link
              to="/login"
              onClick={() => setMobileMenuOpen(false)}
              className="px-4 py-2.5 bg-slate-900 border border-slate-800 text-slate-100 font-bold text-xs rounded-xl flex justify-center items-center"
            >
              {t('loginLink')}
            </Link>
            <Link
              to="/register"
              onClick={() => setMobileMenuOpen(false)}
              className="px-4 py-2.5 bg-teal-500 text-slate-950 font-bold text-xs rounded-xl flex justify-center items-center"
            >
              {t('registerLink')}
            </Link>
          </div>
        </div>
      )}
    </>
  );
}

import React from 'react';
import { motion } from 'framer-motion';

export default function Footer({ lang, t }) {
  return (
    <motion.footer 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.8, ease: 'easeOut' }}
      className="mt-auto bg-slate-950 border-t border-slate-900 px-6 md:px-12 lg:px-24 py-12 text-slate-400 text-xs md:text-sm"
    >
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 pb-10 border-b border-slate-900">
        {/* Brand Info */}
        <div className="space-y-4 text-right md:text-right">
          <div className="flex items-center gap-2.5 justify-end">
            <span className="font-extrabold text-sm md:text-base text-slate-100 tracking-wide">{t('clinicTitle')}</span>
            <div className="w-8 h-8 rounded-lg bg-teal-500 flex items-center justify-center text-slate-950">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </div>
          </div>
          <p className="text-xs text-slate-500 leading-relaxed">
            {t('footerDesc')}
          </p>
        </div>

        {/* Links */}
        <div className="space-y-4 text-center">
          <h4 className="font-extrabold text-slate-100 uppercase tracking-wider">{t('workingHours')}</h4>
          <p className="text-slate-455">{t('hoursText')}</p>
          <p className="text-slate-550 font-semibold">{t('address')}</p>
        </div>

        {/* Hotline / Quick info */}
        <div className="space-y-4 text-left md:text-left">
          <h4 className="font-extrabold text-slate-100 uppercase tracking-wider">{t('contactUs')}</h4>
          <div className="flex flex-col gap-2 items-start">
            <span className="text-[10px] text-slate-500">{t('emergency')}</span>
            <a href="tel:19999" className="text-lg font-black text-teal-400 hover:underline font-mono">19999</a>
            <span className="text-xs text-slate-400 font-mono">info@alshifaclinic.com</span>
          </div>
        </div>
      </div>

      {/* Rights */}
      <div className="pt-6 text-center text-xs text-slate-550">
        {t('rights')}
      </div>
    </motion.footer>
  );
}

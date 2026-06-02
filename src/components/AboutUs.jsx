import React from 'react';
import { motion } from 'framer-motion';

export default function AboutUs({ lang, t }) {
  return (
    <section id="about" className="py-20 px-6 md:px-12 lg:px-24 bg-slate-900/30 border-y border-slate-900 relative">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Visual representations */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="relative space-y-4"
        >
          <div className="glass-panel p-6 rounded-2xl border border-teal-500/10 space-y-4 max-w-md ml-auto hover:border-teal-500/20 transition">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-teal-500/10 text-teal-400 flex items-center justify-center">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <h4 className="font-extrabold text-sm text-slate-100">{t('highStandardsEyeCare')}</h4>
            </div>
            <p className="text-xs text-slate-455 leading-relaxed">
              {t('highStandardsDesc')}
            </p>
          </div>
          
          <div className="glass-panel p-6 rounded-2xl border border-teal-500/10 space-y-4 max-w-md mr-auto hover:border-teal-500/20 transition relative -mt-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-teal-600/10 text-teal-400 flex items-center justify-center">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.109A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zm8.25 2.25a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z" />
                </svg>
              </div>
              <h4 className="font-extrabold text-sm text-slate-100">{t('comprehensiveExams')}</h4>
            </div>
            <p className="text-xs text-slate-455 leading-relaxed">
              {t('comprehensiveExamsDesc')}
            </p>
          </div>
        </motion.div>

        {/* Texts */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease: 'easeOut', delay: 0.15 }}
          className="space-y-5 text-right"
        >
          <span className="text-teal-450 font-bold text-xs uppercase tracking-wider block">{t('about')}</span>
          <h2 className="text-2xl md:text-3xl font-extrabold text-white leading-snug">
            {t('aboutTitle')}
          </h2>
          <p className="text-slate-400 text-sm md:text-base leading-relaxed">
            {t('aboutText1')}
          </p>
          <p className="text-slate-500 text-xs md:text-sm leading-relaxed border-r-2 border-teal-500 pr-3.5">
            {t('aboutText2')}
          </p>
        </motion.div>
      </div>
    </section>
  );
}

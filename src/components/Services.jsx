import React from 'react';
import { motion } from 'framer-motion';

export default function Services({ lang, t, handleQuickBook }) {
  return (
    <section id="services" className="py-20 px-6 md:px-12 lg:px-24 relative">
      <div className="max-w-6xl mx-auto space-y-12">
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="text-center space-y-3"
        >
          <span className="text-teal-450 font-bold text-xs uppercase tracking-wider block">{t('services')}</span>
          <h2 className="text-2xl md:text-4xl font-extrabold text-white">
            {t('integratedSpecializedClinics')}
          </h2>
          <p className="text-slate-455 text-xs md:text-sm max-w-xl mx-auto">
            {t('integratedSpecializedDesc')}
          </p>
        </motion.div>

        {/* Services Grid */}
        <motion.div 
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          variants={{
            hidden: { opacity: 0 },
            show: {
              opacity: 1,
              transition: {
                staggerChildren: 0.1
              }
            }
          }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {[
            { title: t('cardiology'), desc: t('cardiologyDesc'), icon: 'M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z' },
            { title: t('pediatrics'), desc: t('pediatricsDesc'), icon: 'M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582' },
            { title: t('internalMed'), desc: t('internalMedDesc'), icon: 'M4.5 12a7.5 7.5 0 0015 0m-15 0a7.5 7.5 0 1115 0m-15 0H3m16.5 0H21m-1.5 0H12m-8.25 0h8.25' },
            { title: t('dentistry'), desc: t('dentistryDesc'), icon: 'M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z' },
            { title: t('labTests'), desc: t('labTestsDesc'), icon: 'M9.75 3.104v1.242c0 .287-.142.553-.385.706L4.856 7.828a.82.82 0 00-.356.684v7.986c0 .279.141.538.375.69l4.51 2.915a.834.834 0 00.91 0l4.51-2.915c.234-.152.375-.411.375-.69V8.512c0-.285-.145-.552-.387-.702l-4.51-2.775a.829.829 0 00-.388-.131V3.104M9.75 3.104A1.875 1.875 0 008.25 5v1.242c0 .287-.142.553-.385.706L3.356 9.728a.82.82 0 00-.356.684v7.986' },
            { title: t('telehealth'), desc: t('telehealthDesc'), icon: 'M15.75 17.25v3.375c0 .621-.504 1.125-1.125 1.125h-9.75a1.125 1.125 0 01-1.125-1.125V3.375c0-.621.504-1.125 1.125-1.125h9.75c.621 0 1.125.504 1.125 1.125V17.25zM15.75 17.25h3.375c.621 0 1.125-.504 1.125-1.125v-9.75c0-.621-.504-1.125-1.125-1.125h-3.375v12z' }
          ].map((serv, idx) => (
            <motion.div 
              variants={{
                hidden: { opacity: 0, y: 30 },
                show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } }
              }}
              key={idx} 
              className="glass-panel p-6 rounded-2xl border border-slate-900 hover:border-teal-500/25 hover:shadow-lg transition-all duration-300 group flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-xl bg-teal-500/10 text-teal-400 group-hover:bg-teal-500 group-hover:text-slate-950 transition-all flex items-center justify-center shadow-inner">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d={serv.icon} />
                  </svg>
                </div>
                <h3 className="text-base md:text-lg font-bold text-slate-100 group-hover:text-teal-450 transition-colors">{serv.title}</h3>
                <p className="text-xs md:text-sm text-slate-400 leading-relaxed">{serv.desc}</p>
              </div>

              <div className="pt-5 mt-auto border-t border-slate-900/60">
                <button 
                  onClick={handleQuickBook}
                  className="text-xs font-bold text-teal-450 group-hover:text-teal-400 transition-colors flex items-center gap-1 cursor-pointer"
                >
                  <span>{t('bookSession')}</span>
                  <svg className={`w-3.5 h-3.5 ${lang === 'ar' ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                  </svg>
                </button>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

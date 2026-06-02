import React from 'react';
import { motion } from 'framer-motion';

export default function Hero({ lang, t, handleQuickBook }) {
  return (
    <section id="hero" className="relative pt-32 pb-20 px-6 md:px-12 lg:px-24 flex flex-col items-center text-center space-y-8 overflow-hidden min-h-[90vh] justify-center">
      {/* Glow Spheres */}
      <motion.div 
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.5, ease: 'easeOut' }}
        className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-teal-500/10 blur-[120px] pointer-events-none"
      ></motion.div>
      <motion.div 
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.8, ease: 'easeOut', delay: 0.2 }}
        className="absolute bottom-10 left-10 w-[250px] h-[250px] rounded-full bg-teal-600/10 blur-[100px] pointer-events-none"
      ></motion.div>

      <div className="relative z-10 max-w-4xl space-y-5">
        <motion.span 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="px-3.5 py-1 bg-teal-500/10 border border-teal-500/35 text-teal-450 rounded-full text-xs font-bold uppercase tracking-wider inline-block"
        >
          {t('premiumOphthalmologyCare')}
        </motion.span>
        <motion.h1 
          initial={{ y: 25, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, ease: 'easeOut', delay: 0.15 }}
          className="text-3xl md:text-5xl lg:text-6xl font-extrabold text-white leading-tight md:leading-snug"
        >
          {t('heroTitle')}
        </motion.h1>
        <motion.p 
          initial={{ y: 25, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, ease: 'easeOut', delay: 0.3 }}
          className="text-slate-400 text-sm md:text-lg max-w-2xl mx-auto leading-relaxed"
        >
          {t('heroSub')}
        </motion.p>

        <motion.div 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, ease: 'easeOut', delay: 0.45 }}
          className="pt-4 flex flex-col sm:flex-row gap-3 justify-center"
        >
          <button
            onClick={handleQuickBook}
            className="px-7 py-3.5 bg-teal-500 hover:bg-teal-400 active:scale-95 text-slate-950 font-extrabold text-sm md:text-base rounded-xl transition duration-150 flex items-center justify-center gap-2 shadow-xl shadow-teal-500/15 cursor-pointer"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25M3 18.75A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5" />
            </svg>
            {t('bookNow')}
          </button>
          <a
            href="#about"
            className="px-7 py-3.5 bg-slate-900 hover:bg-slate-850 text-slate-200 border border-slate-800 rounded-xl font-bold text-sm md:text-base flex items-center justify-center gap-1.5 transition"
          >
            {t('learnMore')}
          </a>
        </motion.div>
      </div>

      {/* Trust numbers / quick stats bar */}
      <motion.div 
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-100px" }}
        variants={{
          hidden: { opacity: 0 },
          show: {
            opacity: 1,
            transition: {
              staggerChildren: 0.15,
              delayChildren: 0.6
            }
          }
        }}
        className="relative z-10 w-full max-w-5xl grid grid-cols-1 sm:grid-cols-3 gap-6 pt-16 border-t border-slate-900/80"
      >
        {[
          { value: '15+', label: t('experience') },
          { value: '25+', label: t('doctorsCount') },
          { value: '12K+', label: t('patientsCount') }
        ].map((stat, i) => (
          <motion.div 
            variants={{
              hidden: { opacity: 0, y: 20 },
              show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } }
            }}
            key={i} 
            className="glass-panel p-5 rounded-2xl border border-slate-900 text-center"
          >
            <h3 className="text-2xl md:text-3xl font-extrabold text-teal-400">{stat.value}</h3>
            <p className="text-xs text-slate-500 mt-1 font-semibold">{stat.label}</p>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}

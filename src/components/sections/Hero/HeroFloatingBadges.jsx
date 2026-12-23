'use client'

import { motion } from 'framer-motion'
import { SiReact, SiNextdotjs, SiTypescript, SiPostgresql } from 'react-icons/si'

const TECH = [
  { Icon: SiReact, label: 'React', className: 'text-sky-600 dark:text-[#38bdf8]' },
  { Icon: SiNextdotjs, label: 'Next.js', className: 'text-slate-900 dark:text-white' },
  { Icon: SiTypescript, label: 'TypeScript', className: 'text-blue-600 dark:text-[#60a5fa]' },
  { Icon: SiPostgresql, label: 'PostgreSQL', className: 'text-sky-700 dark:text-[#38bdf8]' },
]

export default function HeroFloatingBadges() {
  return (
    <>
      <motion.div
        className="absolute -top-5 -left-10 flex items-center gap-2 px-3 py-2 rounded-xl shadow-md shadow-slate-300/30 dark:shadow-black/20 bg-white dark:bg-[#0d1117] border border-slate-200 dark:border-slate-800"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: [0, -6, 0] }}
        transition={{ opacity: { delay: 0.8 }, y: { delay: 0.8, duration: 3, repeat: Infinity, ease: 'easeInOut' } }}
      >
        <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: 'linear-gradient(135deg,#0ea5e9,#6366f1)' }}>
          <i className="bx bx-code-alt text-white text-base" />
        </div>
        <div>
          <p className="text-xs font-black text-slate-900 dark:text-white leading-none">5+</p>
          <p className="text-[9px] text-slate-500 dark:text-slate-400 mt-0.5">Projects</p>
        </div>
      </motion.div>

      <motion.div
        className="absolute -top-5 -right-10 flex items-center gap-2 px-3 py-2 rounded-xl shadow-md shadow-slate-300/30 dark:shadow-black/20 bg-white dark:bg-[#0d1117] border border-slate-200 dark:border-slate-800"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: [0, 6, 0] }}
        transition={{ opacity: { delay: 1 }, y: { delay: 1, duration: 3.5, repeat: Infinity, ease: 'easeInOut' } }}
      >
        <div className="w-8 h-8 rounded-lg flex items-center justify-center bg-violet-100 dark:bg-violet-500/15">
          <i className="bx bx-layer text-violet-600 dark:text-violet-400 text-base" />
        </div>
        <div>
          <p className="text-xs font-black text-slate-900 dark:text-white leading-none">10+</p>
          <p className="text-[9px] text-slate-500 dark:text-slate-400 mt-0.5">Technologies</p>
        </div>
      </motion.div>

      <motion.div
        className="absolute -bottom-[18px] -left-10 h-9 flex items-center gap-2 px-3 rounded-xl shadow-md shadow-slate-300/30 dark:shadow-black/20 bg-white dark:bg-[#0d1117] border border-slate-200 dark:border-slate-800"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: [0, -4, 0] }}
        transition={{ opacity: { delay: 1.2 }, y: { delay: 1.2, duration: 4, repeat: Infinity, ease: 'easeInOut' } }}
      >
        <span className="w-2 h-2 rounded-full bg-emerald-500 dark:bg-emerald-400 animate-pulse flex-shrink-0" />
        <p className="text-xs font-black text-slate-900 dark:text-white leading-none">Open to Work</p>
      </motion.div>

      <motion.div
        className="absolute -bottom-[18px] -right-4 h-9 flex items-center gap-2 px-3 rounded-xl shadow-md shadow-slate-300/30 dark:shadow-black/20 bg-white dark:bg-[#0d1117] border border-slate-200 dark:border-slate-800"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: [0, -4, 0] }}
        transition={{ opacity: { delay: 1.2 }, y: { delay: 1.2, duration: 4, repeat: Infinity, ease: 'easeInOut' } }}
      >
        {TECH.map(({ Icon, label, className }) => (
          <span key={label} title={label} className="inline-flex items-center justify-center">
            <Icon className={`w-4 h-4 ${className}`} aria-label={label} />
          </span>
        ))}
        <span className="text-[10px] text-slate-600 dark:text-slate-400 font-bold ml-0.5">+6</span>
      </motion.div>
    </>
  )
}

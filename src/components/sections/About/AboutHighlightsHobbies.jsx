'use client'

import { motion } from 'framer-motion'

const HIGHLIGHTS = [
  { icon: 'bx-code-alt', label: 'Full Stack', desc: 'MERN & Next.js', iconClass: 'text-sky-600 dark:text-[#38bdf8]', bgClass: 'bg-sky-500/15 dark:bg-[#38bdf8]/12' },
  { icon: 'bx-shield-alt-2', label: 'Backend & APIs', desc: 'PostgreSQL & JWT', iconClass: 'text-indigo-600 dark:text-[#818cf8]', bgClass: 'bg-indigo-500/15 dark:bg-[#818cf8]/12' },
  { icon: 'bx-check-shield', label: 'SQA Enthusiast', desc: 'Learning Software QA', iconClass: 'text-lime-700 dark:text-[#a3e635]', bgClass: 'bg-lime-500/15 dark:bg-[#a3e635]/12' },
  { icon: 'bx-devices', label: 'Responsive', desc: 'UI/UX Design', iconClass: 'text-pink-600 dark:text-[#f472b6]', bgClass: 'bg-pink-500/15 dark:bg-[#f472b6]/12' },
]

const HOBBIES = [
  { icon: 'bx-cricket-ball', label: 'Cricket' },
  { icon: 'bx-heart', label: 'Animal Lover' },
  { icon: 'bx-code-curly', label: 'Coding' },
  { icon: 'bx-book-open', label: 'Learning' },
]

export default function AboutHighlightsHobbies({ fade }) {
  return (
    <>
      <motion.div className="grid grid-cols-2 gap-3 lg:hidden" {...fade(0.3)}>
        {HIGHLIGHTS.map((h) => (
          <div
            key={h.label}
            className="flex items-center gap-3 px-3 py-3 rounded-xl shadow-sm shadow-slate-200/40 dark:shadow-none bg-white dark:bg-white/[0.03] border border-slate-200 dark:border-slate-800"
          >
            <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${h.bgClass}`}>
              <i className={`bx ${h.icon} text-base ${h.iconClass}`} />
            </div>
            <div>
              <p className="text-xs font-bold text-slate-800 dark:text-slate-200 leading-none">{h.label}</p>
              <p className="text-[9px] text-slate-500 dark:text-slate-400 mt-0.5">{h.desc}</p>
            </div>
          </div>
        ))}
      </motion.div>

      <motion.div {...fade(0.35)}>
        <p className="text-[10px] font-bold tracking-[0.18em] uppercase text-slate-500 dark:text-slate-400 mb-3">
          Interests &amp; Hobbies
        </p>
        <div className="flex flex-wrap gap-2 justify-center lg:justify-start">
          {HOBBIES.map((h, i) => (
            <motion.span
              key={h.label}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 + i * 0.1, duration: 0.4, type: 'spring', stiffness: 100 }}
              whileHover={{ scale: 1.05, y: -2 }}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold shadow-sm shadow-slate-200/40 dark:shadow-none bg-white dark:bg-white/[0.04] border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 cursor-default hover:border-violet-400 dark:hover:border-violet-500 hover:text-violet-600 dark:hover:text-violet-300 hover:bg-violet-50 dark:hover:bg-violet-500/10 transition-colors"
            >
              <i className={`bx ${h.icon} text-sm text-violet-600 dark:text-violet-400`} />
              {h.label}
            </motion.span>
          ))}
        </div>
      </motion.div>
    </>
  )
}

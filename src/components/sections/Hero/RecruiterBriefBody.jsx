'use client'

import { motion } from 'framer-motion'
import { ArrowRight, Layers } from 'lucide-react'
import { BRIEF_CARDS, TOP_PROJECTS } from '../../../data/recruiterBriefData'

const ease = [0.16, 1, 0.3, 1]
const gridVars = { hidden: {}, show: { transition: { staggerChildren: 0.05, delayChildren: 0.08 } } }
const projVars = { hidden: {}, show: { transition: { staggerChildren: 0.04, delayChildren: 0.26 } } }
const itemVars = {
  hidden: { opacity: 0, y: 12 },
  show: { opacity: 1, y: 0, transition: { duration: 0.28, ease } },
}

const glassCard =
  'p-3 rounded-xl bg-white/60 dark:bg-white/[0.04] backdrop-blur-md border border-white/70 dark:border-white/10 shadow-sm shadow-slate-200/50 dark:shadow-none hover:bg-white/80 dark:hover:bg-white/[0.07] hover:border-sky-400/50 dark:hover:border-sky-400/40 transition-colors'

export default function RecruiterBriefBody({ onViewProjects }) {
  return (
    <div
      data-lenis-prevent
      className="brief-scroll relative z-10 min-h-0 flex-1 overflow-y-auto overscroll-contain touch-pan-y px-5 py-3.5 sm:px-6 sm:py-4 space-y-3"
      style={{ WebkitOverflowScrolling: 'touch' }}
    >
      <motion.div variants={gridVars} initial="hidden" animate="show" className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        {BRIEF_CARDS.map((card) => {
          const Icon = card.icon
          return (
            <motion.div key={card.title} variants={itemVars} whileHover={{ y: -2, transition: { duration: 0.16 } }} className={glassCard}>
              <div className="flex items-center gap-2 mb-1.5">
                <span className={`w-6 h-6 rounded-md border flex items-center justify-center ${card.accent}`}>
                  <Icon className="w-3.5 h-3.5" />
                </span>
                <h3 className="text-[11px] font-extrabold uppercase tracking-wider text-slate-800 dark:text-slate-200">
                  {card.title}
                </h3>
              </div>
              <ul className="space-y-1">
                {card.items.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-[11px] sm:text-xs text-slate-600 dark:text-slate-300 leading-snug">
                    <span className="w-1 h-1 rounded-full bg-sky-500 mt-1.5 flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          )
        })}
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.28, delay: 0.22, ease }}
        className="p-3 rounded-xl bg-white/55 dark:bg-white/[0.03] backdrop-blur-md border border-white/70 dark:border-white/10 shadow-sm shadow-slate-200/40 dark:shadow-none"
      >
        <div className="flex items-center justify-between gap-2 mb-2">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-slate-700 dark:text-slate-300">
            <Layers className="w-3.5 h-3.5 text-sky-500" /> Key Projects (7+ Built)
          </span>
          <button type="button" onClick={onViewProjects} className="group inline-flex items-center gap-1 text-[11px] font-bold text-sky-600 dark:text-sky-400 hover:underline">
            Explore Slider <ArrowRight className="w-3 h-3 transition-transform duration-200 group-hover:translate-x-0.5" />
          </button>
        </div>
        <motion.div variants={projVars} initial="hidden" animate="show" className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {TOP_PROJECTS.map((proj) => (
            <motion.button
              key={proj.name}
              type="button"
              variants={itemVars}
              whileHover={{ y: -2, scale: 1.03, transition: { duration: 0.15 } }}
              whileTap={{ scale: 0.97 }}
              onClick={onViewProjects}
              className="flex flex-col items-start text-left p-2 rounded-xl bg-white/70 dark:bg-white/[0.05] backdrop-blur-sm border border-white/80 dark:border-white/10 hover:bg-white/90 dark:hover:bg-white/[0.09] hover:border-sky-400/60 dark:hover:border-sky-400/50 transition-colors"
            >
              <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-slate-800 dark:text-slate-100 mb-1">
                <span className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: proj.color }} />
                {proj.name}
              </span>
              <div className="flex flex-wrap gap-1 w-full">
                {proj.tags.map((tag) => (
                  <span key={tag} className="text-[9.5px] font-medium px-1.5 py-0.5 rounded bg-slate-100/80 dark:bg-white/[0.08] text-slate-600 dark:text-slate-300 leading-none">
                    {tag}
                  </span>
                ))}
              </div>
            </motion.button>
          ))}
        </motion.div>
      </motion.div>
    </div>
  )
}

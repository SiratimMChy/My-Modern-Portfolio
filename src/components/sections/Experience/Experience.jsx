'use client'

import { motion } from 'framer-motion'
import { EXP } from '../../../data/experienceData'
import ExperienceCard from './ExperienceCard'

const NODE_BG_CLASS = {
  '#38bdf8': 'bg-sky-600 dark:bg-[#38bdf8]',
  '#818cf8': 'bg-indigo-600 dark:bg-[#818cf8]',
}

export default function Experience() {
  return (
    <section id="experience" className="relative pt-4 pb-8 sm:pt-8 sm:pb-12 overflow-hidden bg-[#F5F5F0]/50 dark:bg-[#060810] transition-colors duration-300">
      <div className="pointer-events-none absolute -top-40 -right-40 w-96 h-96 rounded-full bg-sky-200/20 dark:bg-sky-500/5 blur-[100px]" />
      <div className="pointer-events-none absolute -bottom-40 -left-40 w-96 h-96 rounded-full bg-violet-200/20 dark:bg-violet-600/5 blur-[100px]" />
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-sky-400/20 to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-12 lg:px-20">
        <motion.div
          className="flex flex-col items-center text-center mb-6 sm:mb-10"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-sm border border-sky-400/25 dark:border-sky-500/20 bg-sky-50 dark:bg-sky-500/5 text-sky-600 dark:text-sky-400 text-[10px] font-bold tracking-[0.18em] uppercase mb-5">
            <i className="bx bx-briefcase text-sm" /> Professional Journey
          </span>
          <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-slate-900 dark:text-white" style={{ fontFamily: "var(--font-space-grotesk), 'Space Grotesk', sans-serif" }}>
            Work{' '}
            <span className="bg-gradient-to-r from-sky-500 to-indigo-500 bg-clip-text text-transparent">
              Experience
            </span>
          </h2>
          <motion.div
            className="mt-4 h-[3px] rounded-full"
            style={{ background: 'linear-gradient(90deg,#38bdf8,#818cf8)' }}
            initial={{ width: 0 }}
            whileInView={{ width: 48 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
          />
        </motion.div>

        <div className="relative max-w-7xl mx-auto">
          <div className="absolute left-1/2 top-0 bottom-0 w-px -translate-x-1/2 bg-gradient-to-b from-sky-400/40 via-violet-400/30 to-transparent hidden md:block" />

          <div className="space-y-12">
            {EXP.map((exp, i) => (
              <div key={i} className="relative flex items-start gap-0 md:gap-8">
                <div className="hidden md:block w-1/2 pr-8">
                  {i % 2 === 0 && <ExperienceCard exp={exp} i={i} />}
                </div>

                <div
                  className={`hidden md:flex absolute left-1/2 -translate-x-1/2 top-8 z-10 w-10 h-10 rounded-full items-center justify-center border-2 border-white dark:border-[#060810] ${NODE_BG_CLASS[exp.color] || ''}`}
                  style={NODE_BG_CLASS[exp.color] ? undefined : { background: exp.color }}
                >
                  <i className={`bx ${exp.icon} text-white text-base`} />
                </div>

                <div className="hidden md:block w-1/2 pl-8">
                  {i % 2 !== 0 && <ExperienceCard exp={exp} i={i} />}
                </div>

                <div className="md:hidden w-full">
                  <ExperienceCard exp={exp} i={i} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

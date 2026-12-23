'use client'

import { motion } from 'framer-motion'
import { Card, CardContent } from '../../ui/card'

const EXP_COLOR_CLASS = {
  '#38bdf8': {
    text: 'text-sky-600 dark:text-[#38bdf8]',
    dot: 'bg-sky-600 dark:bg-[#38bdf8]',
  },
  '#818cf8': {
    text: 'text-indigo-600 dark:text-[#818cf8]',
    dot: 'bg-indigo-600 dark:bg-[#818cf8]',
  },
}

export default function ExperienceCard({ exp, i }) {
  const palette = EXP_COLOR_CLASS[exp.color]
  const textClass = palette?.text || ''
  const dotClass = palette?.dot || ''

  return (
    <motion.div
      className="group"
      initial={{ opacity: 0, x: i % 2 === 0 ? -40 : 40 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: 0.1 }}
      whileHover={{ y: -2, transition: { duration: 0.2 } }}
    >
      <Card className="rounded-xl bg-white shadow-md shadow-slate-200/40 dark:shadow-none dark:bg-white/[0.03] border border-slate-200 dark:border-slate-800 overflow-hidden w-full transition-colors group-hover:border-slate-300 dark:hover:border-slate-700">
        <CardContent className="p-4 pt-4 sm:p-6 sm:pt-6">
          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 sm:gap-3 mb-2.5 sm:mb-3">
            <div className="flex items-start gap-2.5 sm:gap-3 min-w-0">
              <div
                className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{ background: exp.color + '1a' }}
              >
                <i className={`bx ${exp.icon} text-base sm:text-lg ${textClass}`} style={textClass ? undefined : { color: exp.color }} />
              </div>
              <div className="min-w-0">
                <p className={`text-sm font-black leading-tight ${textClass}`} style={textClass ? undefined : { color: exp.color }}>{exp.role}</p>
                <p className="text-[11px] sm:text-xs font-semibold text-slate-700 dark:text-slate-300 mt-0.5 leading-snug">{exp.company}</p>
              </div>
            </div>
            <div className="flex items-center gap-2 sm:block text-left sm:text-right flex-shrink-0 pl-11 sm:pl-0">
              <p className="text-[10px] font-bold text-slate-700 dark:text-slate-300 whitespace-nowrap">{exp.period}</p>
              <p className="text-[9px] text-slate-500 dark:text-slate-400 sm:mt-0.5 whitespace-nowrap">{exp.duration}</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 mb-3 sm:mb-4 pl-11 sm:pl-0">
            <span className="text-[9px] font-bold px-2 py-0.5 rounded-md bg-slate-200 dark:bg-white/[0.06] text-slate-700 dark:text-slate-300">{exp.type}</span>
            <span className="text-[9px] text-slate-500 dark:text-slate-400 flex items-center gap-0.5">
              <i className="bx bx-map-pin text-[10px]" />{exp.location}
            </span>
          </div>

          <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed mb-4">{exp.summary}</p>

          {exp.project && (
            <div className="p-3 rounded-xl mb-4 border" style={{ borderColor: exp.color + '30', background: exp.color + '08' }}>
              <p className={`text-[10px] font-bold mb-1 ${textClass}`} style={textClass ? undefined : { color: exp.color }}>
                <i className="bx bx-link-alt mr-1" />{exp.project.name}
              </p>
              <p className="text-[10px] text-slate-600 dark:text-slate-400 leading-relaxed">{exp.project.desc}</p>
            </div>
          )}

          <p className="text-[9px] font-bold tracking-[0.15em] uppercase text-slate-600 dark:text-slate-400 mb-2">Key Responsibilities</p>
          <ul className="space-y-1.5 mb-4">
            {exp.resp.map((r, j) => (
              <motion.li
                key={j}
                className="flex items-start gap-2 text-[11px] text-slate-600 dark:text-slate-300 leading-relaxed"
                initial={{ opacity: 0, x: -8 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 + j * 0.06 }}
              >
                <span className={`w-1.5 h-1.5 rounded-full flex-shrink-0 mt-[5px] ${dotClass}`} style={dotClass ? undefined : { background: exp.color }} />
                {r}
              </motion.li>
            ))}
          </ul>

          {exp.tech?.length > 0 && (
            <>
              <p className="text-[9px] font-bold tracking-[0.15em] uppercase text-slate-600 dark:text-slate-400 mb-2">
                Technologies
              </p>
              <div className="flex flex-wrap gap-1.5">
                {exp.tech.map((t) => (
                  <span
                    key={t}
                    className="text-[10px] font-medium px-2.5 py-1 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-white/[0.03] text-slate-600 dark:text-slate-300"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </>
          )}
        </CardContent>
      </Card>
    </motion.div>
  )
}

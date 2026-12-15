import { motion } from 'framer-motion'
import { Card, CardHeader, CardTitle, CardContent } from '../../ui/card'

import { EXP } from '../../../data/experienceData'

function ExperienceCard({ exp, i }) {
  return (
    <motion.div
      className="group"
      initial={{ opacity: 0, x: i % 2 === 0 ? -40 : 40 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: 0.1 }}
      whileHover={{ y: -2, transition: { duration: 0.2 } }}
    >
      <Card className="rounded-xl bg-white shadow-xl shadow-slate-200/60 dark:shadow-none dark:bg-white/[0.03] border border-slate-200 dark:border-slate-800 overflow-hidden w-full transition-colors group-hover:border-slate-300 dark:hover:border-slate-700">
        <CardContent className="p-4 pt-4 sm:p-6 sm:pt-6">
        
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 sm:gap-3 mb-2.5 sm:mb-3">
          <div className="flex items-start gap-2.5 sm:gap-3 min-w-0">
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl flex items-center justify-center flex-shrink-0"
              style={{ background: exp.color + '18' }}>
              <i className={`bx ${exp.icon} text-base sm:text-lg`} style={{ color: exp.color }} />
            </div>
            <div className="min-w-0">
              <p className="text-sm font-black leading-tight" style={{ color: exp.color }}>{exp.role}</p>
              <p className="text-[11px] sm:text-xs font-semibold text-slate-700 dark:text-slate-300 mt-0.5 leading-snug">{exp.company}</p>
            </div>
          </div>
          <div className="flex items-center gap-2 sm:block text-left sm:text-right flex-shrink-0 pl-11 sm:pl-0">
            <p className="text-[10px] font-bold text-slate-600 dark:text-slate-400 whitespace-nowrap">{exp.period}</p>
            <p className="text-[9px] text-slate-400 sm:mt-0.5 whitespace-nowrap">{exp.duration}</p>
          </div>
        </div>

        
        <div className="flex flex-wrap items-center gap-2 mb-3 sm:mb-4 pl-11 sm:pl-0">
          <span className="text-[9px] font-bold px-2 py-0.5 rounded-md bg-slate-200 dark:bg-white/[0.06] text-slate-500 dark:text-slate-400">{exp.type}</span>
          <span className="text-[9px] text-slate-400 flex items-center gap-0.5">
            <i className="bx bx-map-pin text-[10px]" />{exp.location}
          </span>
        </div>

        
        <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed mb-4">{exp.summary}</p>

        
        {exp.project && (
          <div className="p-3 rounded-xl mb-4 border"
            style={{ borderColor: exp.color + '30', background: exp.color + '08' }}>
            <p className="text-[10px] font-bold mb-1" style={{ color: exp.color }}>
              <i className="bx bx-link-alt mr-1" />{exp.project.name}
            </p>
            <p className="text-[10px] text-slate-500 leading-relaxed">{exp.project.desc}</p>
          </div>
        )}

        
        <p className="text-[9px] font-bold tracking-[0.15em] uppercase text-slate-400 dark:text-slate-600 mb-2">Key Responsibilities</p>
        <ul className="space-y-1.5 mb-4">
          {exp.resp.map((r, j) => (
            <motion.li key={j}
              className="flex items-start gap-2 text-[11px] text-slate-600 dark:text-slate-300 leading-relaxed"
              initial={{ opacity: 0, x: -8 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 + j * 0.06 }}>
              <span className="w-1 h-1 rounded-full flex-shrink-0 mt-[5px]" style={{ background: exp.color }} />
              {r}
            </motion.li>
          ))}
        </ul>

        
        {exp.tech?.length > 0 && (
          <>
            <p className="text-[9px] font-bold tracking-[0.15em] uppercase text-slate-400 dark:text-slate-600 mb-2">
              Technologies
            </p>
            <div className="flex flex-wrap gap-1.5">
              {exp.tech.map(t => (
                <span key={t}
                  className="text-[10px] font-medium px-2.5 py-1 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-white/[0.03] text-slate-500 dark:text-slate-400">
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

export default function Experience() {
  return (
    <section id="experience" className="relative pt-4 pb-8 sm:pt-8 sm:pb-12 overflow-hidden bg-[#F5F5F0]/50 dark:bg-[#060810] transition-colors duration-300">
      <div className="pointer-events-none absolute -top-40 -right-40 w-96 h-96 rounded-full bg-sky-200/20 dark:bg-sky-500/5 blur-[100px]" />
      <div className="pointer-events-none absolute -bottom-40 -left-40 w-96 h-96 rounded-full bg-violet-200/20 dark:bg-violet-600/5 blur-[100px]" />
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-sky-400/20 to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-12 lg:px-20">

        
        <motion.div className="flex flex-col items-center text-center mb-6 sm:mb-10"
          initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.6 }}>
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-sm border border-sky-400/25 dark:border-sky-500/20 bg-sky-50 dark:bg-sky-500/5 text-sky-600 dark:text-sky-400 text-[10px] font-bold tracking-[0.18em] uppercase mb-5">
            <i className="bx bx-briefcase text-sm" /> Professional Journey
          </span>
          <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-slate-900 dark:text-white"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
            Work{' '}
            <span className='bg-gradient-to-r from-sky-500 to-indigo-500 bg-clip-text text-transparent'>
              Experience
            </span>
          </h2>
          <motion.div className="mt-4 h-[3px] rounded-full"
            style={{ background: 'linear-gradient(90deg,#38bdf8,#818cf8)' }}
            initial={{ width: 0 }} whileInView={{ width: 48 }}
            viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.3 }} />
        </motion.div>

        
        <div className="relative max-w-7xl mx-auto">

          
          <div className="absolute left-1/2 top-0 bottom-0 w-px -translate-x-1/2
            bg-gradient-to-b from-sky-400/40 via-violet-400/30 to-transparent hidden md:block" />

          <div className="space-y-12">
            {EXP.map((exp, i) => (
              <div key={i} className="relative flex items-start gap-0 md:gap-8">

                
                <div className="hidden md:block w-1/2 pr-8">
                  {i % 2 === 0 && <ExperienceCard exp={exp} i={i} />}
                </div>

                
                <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 top-8 z-10
                  w-10 h-10 rounded-full items-center justify-center border-2 border-white dark:border-[#060810]"
                  style={{ background: exp.color }}>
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

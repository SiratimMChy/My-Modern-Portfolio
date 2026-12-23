'use client'

import { motion } from 'framer-motion'
import { Card } from '../../ui/card'
import { EDUCATION } from '../../../data/educationData'

export default function EducationDegreeCard() {
  return (
    <motion.div
      className="mb-10 group"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -2, transition: { duration: 0.2 } }}
    >
      <Card className="rounded-xl p-6 sm:p-8 bg-white shadow-md shadow-slate-200/40 dark:shadow-none dark:bg-white/[0.03] border border-slate-200 dark:border-slate-800 group-hover:border-indigo-400/40 transition-colors">
        <div className="flex flex-col sm:flex-row sm:items-center gap-5">
          <motion.div
            className="w-14 h-14 rounded-xl flex items-center justify-center flex-shrink-0"
            style={{ background: 'linear-gradient(135deg,#0ea5e9,#6366f1)' }}
            initial={{ scale: 0, rotate: -20 }}
            whileInView={{ scale: 1, rotate: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2, type: 'spring', stiffness: 200 }}
          >
            <i className="bx bxs-school text-white text-2xl" />
          </motion.div>

          <div className="flex-1 min-w-0">
            <motion.h3
              className="text-base sm:text-lg font-black text-slate-900 dark:text-white leading-tight"
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: 0.25 }}
            >
              {EDUCATION.degree}
            </motion.h3>
            <motion.p
              className="text-sm font-semibold mt-1"
              style={{ color: '#0ea5e9' }}
              initial={{ opacity: 0, x: -12 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.32 }}
            >
              {EDUCATION.institution}
            </motion.p>
          </div>

          <motion.div
            className="flex flex-wrap gap-2 sm:flex-col sm:items-end"
            initial={{ opacity: 0, x: 16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: 0.35 }}
          >
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#EBE8E0] dark:bg-white/[0.05] text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-800">
              <i className="bx bx-calendar text-sm" />
              {EDUCATION.duration}
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold text-emerald-600 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800/50 bg-emerald-50 dark:bg-emerald-500/5">
              <i className="bx bxs-badge-check text-sm" />
              {EDUCATION.status}
            </span>
          </motion.div>
        </div>
      </Card>
    </motion.div>
  )
}

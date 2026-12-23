'use client'

import { motion } from 'framer-motion'
import { X } from 'lucide-react'

const ease = [0.16, 1, 0.3, 1]

export default function RecruiterBriefHeader({ onClose }) {
  return (
    <div className="relative z-10 flex items-start justify-between gap-4 px-5 pt-4 pb-3 sm:px-6 sm:pt-5 sm:pb-3.5 border-b border-slate-200/60 dark:border-white/10 bg-white/40 dark:bg-white/[0.02] flex-shrink-0">
      <div>
        <motion.div
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25, delay: 0.04, ease }}
          className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-md bg-emerald-500/10 border border-emerald-500/25 text-emerald-600 dark:text-emerald-400 text-[10px] font-bold tracking-wider uppercase mb-2"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse flex-shrink-0" />
          10s Brief · Open to Work
        </motion.div>
        <motion.h2
          id="recruiter-brief-title"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.28, delay: 0.08, ease }}
          className="text-lg sm:text-xl font-black text-slate-900 dark:text-white tracking-tight leading-tight"
          style={{ fontFamily: "var(--font-space-grotesk), 'Space Grotesk', sans-serif" }}
        >
          Siratim Mustakim Chowdhury
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25, delay: 0.12, ease }}
          className="text-[11px] sm:text-xs text-slate-500 dark:text-slate-400 mt-0.5"
        >
          Full Stack Developer · AI/ML &amp; SQA Enthusiast · Sylhet, Bangladesh
        </motion.p>
      </div>
      <motion.button
        type="button"
        onClick={onClose}
        aria-label="Close quick brief"
        whileHover={{ rotate: 90, scale: 1.08 }}
        whileTap={{ scale: 0.92 }}
        transition={{ duration: 0.18 }}
        className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/[0.06] transition-colors flex-shrink-0"
      >
        <X className="w-5 h-5" />
      </motion.button>
    </div>
  )
}

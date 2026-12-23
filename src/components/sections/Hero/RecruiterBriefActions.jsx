'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { Copy, Check, FileText } from 'lucide-react'
import { FaLinkedin, FaGithub } from 'react-icons/fa'
import { Button } from '../../ui/button'
import { BRIEF_RESUME_URL } from '../../../data/recruiterBriefData'

const ease = [0.16, 1, 0.3, 1]
const actionAnim = (i) => ({
  initial: { opacity: 0, y: 8 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.24, delay: 0.24 + i * 0.04, ease },
  whileHover: { y: -2, scale: 1.02 },
  whileTap: { scale: 0.97 },
})

const btnCls =
  'group relative overflow-hidden h-9 w-full px-3 text-xs font-semibold justify-center gap-1.5 hover:bg-transparent dark:hover:bg-transparent shadow-sm hover:shadow-md transition-all duration-300'

const Shimmer = () => (
  <span className="pointer-events-none absolute inset-0 translate-x-[-110%] group-hover:translate-x-[110%] transition-transform duration-700 bg-gradient-to-r from-transparent via-sky-500/15 dark:via-white/20 to-transparent skew-x-[-20deg]" />
)

export default function RecruiterBriefActions({ copied, onCopyEmail }) {
  return (
    <div className="relative z-10 grid grid-cols-2 sm:grid-cols-4 gap-2 px-5 py-3.5 sm:px-6 sm:py-4 border-t border-slate-200/60 dark:border-white/10 bg-white/40 dark:bg-white/[0.02] flex-shrink-0">
      <motion.div {...actionAnim(0)}>
        <Button size="sm" variant="outline" className={btnCls} asChild>
          <a href={BRIEF_RESUME_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-1.5">
            <Shimmer />
            <FileText className="relative z-10 w-3.5 h-3.5 text-sky-500" />
            <span className="relative z-10">View Resume</span>
          </a>
        </Button>
      </motion.div>

      <motion.div {...actionAnim(1)}>
        <Button type="button" size="sm" variant="outline" onClick={onCopyEmail} className={btnCls}>
          <Shimmer />
          <AnimatePresence mode="wait" initial={false}>
            {copied ? (
              <motion.span
                key="copied"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.16 }}
                className="relative z-10 inline-flex items-center gap-1.5"
              >
                <Check className="w-3.5 h-3.5 text-emerald-500" />
                <span className="text-emerald-600 dark:text-emerald-400">Copied!</span>
              </motion.span>
            ) : (
              <motion.span
                key="copy"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.16 }}
                className="relative z-10 inline-flex items-center gap-1.5"
              >
                <Copy className="w-3.5 h-3.5 text-slate-500 dark:text-slate-400" />
                <span>Copy Email</span>
              </motion.span>
            )}
          </AnimatePresence>
        </Button>
      </motion.div>

      <motion.div {...actionAnim(2)}>
        <Button size="sm" variant="outline" className={btnCls} asChild>
          <a href="https://www.linkedin.com/in/siratim-mustakim-chowdhury" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-1.5">
            <Shimmer />
            <FaLinkedin className="relative z-10 w-3.5 h-3.5 text-[#0A66C2] dark:text-[#38bdf8]" />
            <span className="relative z-10">LinkedIn</span>
          </a>
        </Button>
      </motion.div>

      <motion.div {...actionAnim(3)}>
        <Button size="sm" variant="outline" className={btnCls} asChild>
          <a href="https://github.com/SiratimMChy" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-1.5">
            <Shimmer />
            <FaGithub className="relative z-10 w-3.5 h-3.5 text-slate-800 dark:text-white" />
            <span className="relative z-10">GitHub</span>
          </a>
        </Button>
      </motion.div>
    </div>
  )
}

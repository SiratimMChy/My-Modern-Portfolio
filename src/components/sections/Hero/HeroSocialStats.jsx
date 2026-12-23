'use client'

import { motion } from 'framer-motion'
import { Button } from '../../ui/button'

const SOCIALS = [
  { icon: 'bxl-linkedin', href: 'https://www.linkedin.com/in/siratim-mustakim-chowdhury', label: 'LinkedIn' },
  { icon: 'bxl-github', href: 'https://github.com/SiratimMChy', label: 'GitHub' },
  { icon: 'bx-envelope', href: 'mailto:chysiratimmustakim@gmail.com', label: 'Email' },
]

export default function HeroSocialStats() {
  return (
    <motion.div
      className="flex flex-col sm:flex-row items-center lg:items-start gap-5 justify-center lg:justify-start"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.85 }}
    >
      <div className="flex items-center gap-2">
        {SOCIALS.map((s, index) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.85 + index * 0.1, duration: 0.3 }}
            whileHover={{ scale: 1.1, y: -2 }}
            whileTap={{ scale: 0.95 }}
          >
            <Button variant="outline" size="icon" className="w-11 h-11 rounded-lg border-slate-300 dark:border-slate-800 text-slate-700 dark:text-slate-300 group hover:bg-transparent dark:hover:bg-transparent transition-all duration-300 hover:shadow-sm" asChild>
              <a href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label}>
                <i className={`bx ${s.icon} text-xl transition-all duration-300 ${
                  s.icon === 'bxl-linkedin' ? 'group-hover:text-[#0077b5]' :
                  s.icon === 'bxl-github' ? 'group-hover:text-slate-900 dark:group-hover:text-white' :
                  'group-hover:text-sky-600 dark:group-hover:text-sky-400'
                } group-hover:scale-110 group-hover:rotate-12`} />
              </a>
            </Button>
          </motion.div>
        ))}
      </div>

      <span className="hidden sm:block w-px h-7 bg-slate-300 dark:bg-slate-800" />

      <div className="flex items-center gap-5">
        {[['5+', 'Projects'], ['10+', 'Technologies']].map(([v, l], i) => (
          <div key={l} className="flex items-center gap-5">
            {i > 0 && <span className="w-px h-5 bg-slate-300 dark:bg-slate-800" />}
            <div>
              <p className="text-lg font-black leading-none text-slate-900 dark:text-white">{v}</p>
              <p className="text-[10px] mt-0.5 font-medium tracking-wide text-slate-500 dark:text-slate-400">{l}</p>
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  )
}

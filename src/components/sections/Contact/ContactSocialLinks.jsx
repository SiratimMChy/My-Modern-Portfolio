'use client'

import { motion } from 'framer-motion'
import { Button } from '../../ui/button'
import { SOCIALS } from '../../../data/contactData'

export default function ContactSocialLinks() {
  return (
    <div className="p-5">
      <p className="text-[9px] font-bold tracking-[0.15em] uppercase text-slate-500 dark:text-slate-400 mb-3">
        Connect with me
      </p>
      <div className="flex gap-3">
        {SOCIALS.map((s, index) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.85 + index * 0.1, duration: 0.3 }}
            whileHover={{ scale: 1.1, y: -2 }}
            whileTap={{ scale: 0.95 }}
          >
            <Button
              variant="outline"
              size="icon"
              className="w-11 h-11 rounded-lg border-slate-300 dark:border-slate-800 text-slate-700 dark:text-slate-300 group hover:bg-transparent dark:hover:bg-transparent transition-all duration-300 hover:shadow-sm"
              asChild
            >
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
    </div>
  )
}

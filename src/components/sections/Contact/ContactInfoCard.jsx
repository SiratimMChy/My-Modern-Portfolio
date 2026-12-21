import { useState } from 'react'
import { motion } from 'framer-motion'
import { Copy, Check } from 'lucide-react'
import { Card } from '../../ui/card'
import { Button } from '../../ui/button'
import { CONTACT_INFO, SOCIALS } from '../../../data/contactData'

export default function ContactInfoCard() {
  const [copied, setCopied] = useState(false)

  const handleCopyEmail = async (email) => {
    try {
      await navigator.clipboard.writeText(email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // Ignore clipboard permission failures
    }
  }

  return (
    <Card className="rounded-xl bg-white shadow-xl shadow-slate-200/60 dark:shadow-none dark:bg-white/[0.03] border border-slate-200 dark:border-slate-800 h-full flex flex-col overflow-hidden">
      <div className="p-5 border-b border-slate-200 dark:border-slate-800">
        <div className="flex items-center gap-3 mb-3">
          <div
            className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
            style={{ background: 'linear-gradient(135deg,#38bdf8,#818cf8)' }}
          >
            <i className="bx bx-user text-white text-base" />
          </div>
          <div>
            <p className="text-sm font-black text-slate-900 dark:text-white">Let's Work Together</p>
            <div className="h-[2px] w-5 rounded-full mt-1" style={{ background: '#38bdf8' }} />
          </div>
        </div>
        <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
          Have a project in mind or want to discuss a collaboration? I'd love to hear from you. Feel free to reach out - I typically respond within 24 hours.
        </p>
      </div>

      <div className="p-5 border-b border-slate-200 dark:border-slate-800 space-y-3 flex-1">
        {CONTACT_INFO.map((c, i) => (
          <motion.div
            key={i}
            className="flex items-center gap-3"
            initial={{ opacity: 0, x: -12 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15 + i * 0.08 }}
          >
            <div
              className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
              style={{ background: c.color + '15' }}
            >
              <i className={`bx ${c.icon} text-sm`} style={{ color: c.color }} />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-[9px] font-bold tracking-[0.12em] uppercase text-slate-400 dark:text-slate-600">{c.label}</p>
              {c.href ? (
                <a href={c.href} className="text-xs font-medium text-slate-700 dark:text-slate-300 hover:text-sky-500 dark:hover:text-sky-400 transition-colors truncate block">
                  {c.value}
                </a>
              ) : (
                <p className="text-xs font-medium text-slate-700 dark:text-slate-300">{c.value}</p>
              )}
            </div>
            {c.label === 'Email' && (
              <button
                type="button"
                onClick={() => handleCopyEmail(c.value)}
                aria-label="Copy email address"
                className="ml-auto inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[10px] font-semibold border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-white/[0.04] text-slate-600 dark:text-slate-300 hover:border-sky-400 dark:hover:border-sky-500 hover:text-sky-600 dark:hover:text-sky-400 transition-colors flex-shrink-0"
              >
                {copied ? (
                  <>
                    <Check className="w-3 h-3 text-emerald-500" />
                    <span className="text-emerald-600 dark:text-emerald-400">Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3 h-3" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            )}
          </motion.div>
        ))}
      </div>

      <div className="p-5">
        <p className="text-[9px] font-bold tracking-[0.15em] uppercase text-slate-400 dark:text-slate-600 mb-3">Connect with me</p>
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
                className="w-11 h-11 rounded-lg group hover:bg-transparent dark:hover:bg-transparent transition-all duration-300 hover:shadow-sm"
                asChild
              >
                <a href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label}>
                  <i className={`bx ${s.icon} text-xl transition-all duration-300 ${
                    s.icon === 'bxl-linkedin' ? 'group-hover:text-[#0077b5]' :
                    s.icon === 'bxl-github' ? 'group-hover:text-slate-900 dark:group-hover:text-white' :
                    'group-hover:text-sky-500'
                  } group-hover:scale-110 group-hover:rotate-12`} />
                </a>
              </Button>
            </motion.div>
          ))}
        </div>
      </div>
    </Card>
  )
}

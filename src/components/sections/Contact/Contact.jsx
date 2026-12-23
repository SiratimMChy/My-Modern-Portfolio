'use client'

import { motion } from 'framer-motion'
import { Card } from '../../ui/card'
import ContactForm from './ContactForm'
import ContactInfoCard from './ContactInfoCard'
import BackgroundParticles from '../../ui/BackgroundParticles'

const fade = (delay = 0) => ({
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.5, delay, ease: [0.16, 1, 0.3, 1] },
})

export default function Contact() {
  return (
    <section id="contact" className="relative pt-4 pb-8 sm:pt-8 sm:pb-12 overflow-hidden bg-[#F5F5F0]/50 dark:bg-[#060810] transition-colors duration-300">
      <BackgroundParticles />

      <div className="pointer-events-none absolute -top-32 -left-32 w-[500px] h-[500px] rounded-full bg-sky-200/25 dark:bg-sky-600/8 blur-[110px]" />
      <div className="pointer-events-none absolute -bottom-32 -right-32 w-[400px] h-[400px] rounded-full bg-violet-200/25 dark:bg-violet-700/8 blur-[100px]" />
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-sky-400/25 to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-12 lg:px-20">
        <motion.div className="flex flex-col items-center text-center mb-6 sm:mb-10" {...fade(0)}>
          <motion.span
            className="inline-flex items-center gap-2 px-3 py-1 rounded-sm border border-sky-400/25 dark:border-sky-500/20 bg-sky-50 dark:bg-sky-500/5 text-sky-600 dark:text-sky-400 text-[10px] font-bold tracking-[0.18em] uppercase mb-5"
            initial={{ opacity: 0, scale: 0.85 }} whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }} transition={{ duration: 0.4, delay: 0.1 }}
          >
            <i className="bx bx-chat text-sm" /> Get In Touch
          </motion.span>
          <motion.h2
            className="text-3xl sm:text-4xl font-black tracking-tight leading-[1.05] text-slate-900 dark:text-white"
            style={{ fontFamily: "var(--font-space-grotesk), 'Space Grotesk', sans-serif" }}
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.15 }}
          >
            Contact{' '}
            <span className='bg-gradient-to-r from-sky-500 to-indigo-500 bg-clip-text text-transparent'>
              Me
            </span>
          </motion.h2>
          <motion.div className="mt-4 h-[3px] rounded-full"
            style={{ background: 'linear-gradient(90deg,#38bdf8,#818cf8)' }}
            initial={{ width: 0 }} whileInView={{ width: 48 }}
            viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.3 }} />
          <motion.p className="mt-5 text-sm text-slate-500 dark:text-slate-400 max-w-md" {...fade(0.35)}>
            Have a project in mind or want to discuss a collaboration? I'd love to hear from you.
          </motion.p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.4fr] gap-8 items-stretch">
          <motion.div className="h-full" {...fade(0.1)}>
            <ContactInfoCard />
          </motion.div>

          <motion.div className="h-full" {...fade(0.2)}>
            <Card className="rounded-xl p-6 sm:p-8 bg-white shadow-md shadow-slate-200/40 dark:shadow-none dark:bg-white/[0.03] border border-slate-200 dark:border-slate-800 h-full">
              <p className="text-sm font-black text-slate-900 dark:text-white mb-1">Send a Message</p>
              <div className="h-[2px] w-6 rounded-full mb-6" style={{ background: '#818cf8' }} />
              <ContactForm />
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

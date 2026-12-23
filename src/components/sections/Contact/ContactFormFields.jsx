'use client'

import { motion } from 'framer-motion'
import { ModernButton } from '../../ui/modern-button'

const inputClass =
  'w-full px-4 py-2.5 rounded-xl text-sm bg-white dark:bg-white/[0.04] border border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-200 placeholder-slate-400 dark:placeholder-slate-600 focus:outline-none focus:border-sky-400 dark:focus:border-sky-500 transition-colors duration-150'

const labelClass =
  'block text-[10px] font-bold tracking-[0.12em] uppercase text-slate-500 dark:text-slate-400 mb-1.5'

export default function ContactFormFields({ form, loading, onChange, onSubmit }) {
  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {[
          { id: 'name', label: 'Name *', type: 'text', placeholder: 'Your name' },
          { id: 'email', label: 'Email *', type: 'email', placeholder: 'your@email.com' },
        ].map((f) => (
          <div key={f.id}>
            <label htmlFor={f.id} className={labelClass}>{f.label}</label>
            <input
              id={f.id}
              type={f.type}
              placeholder={f.placeholder}
              value={form[f.id]}
              onChange={onChange}
              required
              className={inputClass}
            />
          </div>
        ))}
      </div>

      <div>
        <label htmlFor="subject" className={labelClass}>Subject</label>
        <input
          id="subject"
          type="text"
          placeholder="Project inquiry, collaboration..."
          value={form.subject}
          onChange={onChange}
          className={inputClass}
        />
      </div>

      <div>
        <label htmlFor="message" className={labelClass}>Message *</label>
        <textarea
          id="message"
          rows={5}
          placeholder="Tell me about your project or idea..."
          value={form.message}
          onChange={onChange}
          required
          className={`${inputClass} resize-none`}
        />
      </div>

      <ModernButton type="submit" disabled={loading} variant="gradient" className="group relative w-full overflow-hidden" asChild>
        <motion.button whileHover={{ scale: loading ? 1 : 1.01 }} whileTap={{ scale: loading ? 1 : 0.99 }}>
          <span className="absolute inset-0 translate-x-[-110%] group-hover:translate-x-[110%] transition-transform duration-700 bg-gradient-to-r from-transparent via-white/20 to-transparent skew-x-[-20deg]" />
          {loading ? (
            <span className="gap-2 flex items-center">
              <svg className="w-4 h-4 animate-spin" viewBox="0 0 24 24" fill="none">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
              </svg>
              <span className="relative z-10">Sending...</span>
            </span>
          ) : (
            <span className="gap-2 flex items-center">
              <i className="bx bx-send text-base relative z-10 group-hover:translate-x-0.5 transition-transform duration-200" />
              <span className="relative z-10">Send Message</span>
            </span>
          )}
        </motion.button>
      </ModernButton>
    </form>
  )
}

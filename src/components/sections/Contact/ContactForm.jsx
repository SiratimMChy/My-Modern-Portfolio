'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import emailjs from '@emailjs/browser'
import ContactFormFields from './ContactFormFields'

export default function ContactForm() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [loading, setLoading] = useState(false)
  const [status, setStatus] = useState({ type: '', msg: '' })

  const onChange = (e) => setForm((f) => ({ ...f, [e.target.id]: e.target.value }))

  const onSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setStatus({ type: '', msg: '' })

    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setStatus({ type: 'error', msg: 'Please fill in all required fields.' })
      setLoading(false)
      return
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      setStatus({ type: 'error', msg: 'Please enter a valid email address.' })
      setLoading(false)
      return
    }

    const svcId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID
    const tplId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID
    const pubKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY

    if (!svcId || !tplId || !pubKey || svcId === 'your_service_id_here') {
      setStatus({
        type: 'error',
        msg: 'Contact form not configured. Email me directly at chysiratimmustakim@gmail.com',
      })
      setLoading(false)
      return
    }

    try {
      await emailjs.send(
        svcId,
        tplId,
        {
          from_name: form.name,
          from_email: form.email,
          subject: form.subject || 'New Contact Form Message',
          message: form.message,
          reply_to: form.email,
        },
        { publicKey: pubKey }
      )
      setStatus({ type: 'success', msg: "Message sent! I'll get back to you within 24 hours." })
      setForm({ name: '', email: '', subject: '', message: '' })
    } catch (error) {
      console.error('EmailJS Error:', error)
      setStatus({
        type: 'error',
        msg: 'Failed to send. Please email me directly at chysiratimmustakim@gmail.com',
      })
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <AnimatePresence>
        {status.msg && (
          <motion.div
            className={`flex items-start gap-3 p-4 rounded-xl mb-5 text-xs font-medium ${
              status.type === 'success'
                ? 'bg-emerald-50 dark:bg-emerald-500/8 border border-emerald-200 dark:border-emerald-500/20 text-emerald-700 dark:text-emerald-400'
                : 'bg-red-50 dark:bg-red-500/8 border border-red-200 dark:border-red-500/20 text-red-700 dark:text-red-400'
            }`}
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
          >
            <i
              className={`bx ${
                status.type === 'success' ? 'bx-check-circle' : 'bx-error-circle'
              } text-base flex-shrink-0 mt-0.5`}
            />
            {status.msg}
          </motion.div>
        )}
      </AnimatePresence>

      <ContactFormFields form={form} loading={loading} onChange={onChange} onSubmit={onSubmit} />
    </>
  )
}

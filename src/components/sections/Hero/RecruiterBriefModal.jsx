'use client'

import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { BRIEF_EMAIL } from '../../../data/recruiterBriefData'
import RecruiterBriefHeader from './RecruiterBriefHeader'
import RecruiterBriefBody from './RecruiterBriefBody'
import RecruiterBriefActions from './RecruiterBriefActions'

/**
 * Compact 10-second recruiter summary modal with key roles, stack, proof, and instant actions.
 */
export default function RecruiterBriefModal({ isOpen, onClose }) {
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (!isOpen) return
    if (window.lenis) window.lenis.stop()
    document.body.style.overflow = 'hidden'
    const onKeyDown = (e) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      if (window.lenis) window.lenis.start()
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [isOpen, onClose])

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(BRIEF_EMAIL)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      window.location.href = `mailto:${BRIEF_EMAIL}`
    }
  }

  const handleViewProjects = () => {
    onClose()
    setTimeout(() => {
      const target = document.querySelector('#projects')
      if (window.lenis && target) window.lenis.scrollTo(target, { offset: -56 })
      else target?.scrollIntoView({ behavior: 'smooth' })
    }, 150)
  }

  if (typeof document === 'undefined') return null

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <motion.div
          data-lenis-prevent
          className="fixed inset-0 z-[70] flex items-center justify-center p-3 sm:p-4 bg-black/65 backdrop-blur-md"
          onClick={onClose}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="recruiter-brief-title"
            data-lenis-prevent
            onClick={(e) => e.stopPropagation()}
            initial={{ opacity: 0, scale: 0.94, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 16 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="w-full max-w-2xl max-h-[86vh] flex flex-col rounded-xl bg-white dark:bg-[#0d1117] border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden"
          >
            <RecruiterBriefHeader onClose={onClose} />
            <RecruiterBriefBody onViewProjects={handleViewProjects} />
            <RecruiterBriefActions copied={copied} onCopyEmail={handleCopyEmail} />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  )
}

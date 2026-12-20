import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  X,
  Copy,
  Check,
  FileText,
  Briefcase,
  Code2,
  Trophy,
  Award,
  ArrowRight,
  Layers,
} from 'lucide-react'
import { FaLinkedin, FaGithub } from 'react-icons/fa'
import { Button } from '../../ui/button'

const EMAIL = 'chysiratimmustakim@gmail.com'
const RESUME_URL = '/SIRATIM_MUSTAKIM_CHOWDHURY_Full Stack Developer.pdf'

const BRIEF_CARDS = [
  {
    icon: Briefcase,
    title: 'Target Roles',
    accent: 'text-sky-600 dark:text-sky-400 bg-sky-500/10 border-sky-500/20',
    items: [
      'Junior Full Stack Developer',
      'Software Engineering Intern',
      'Entry-Level SQA Role',
    ],
  },
  {
    icon: Code2,
    title: 'Core Tech Stack',
    accent: 'text-indigo-600 dark:text-indigo-400 bg-indigo-500/10 border-indigo-500/20',
    items: [
      'MERN Stack, Next.js, TypeScript',
      'PostgreSQL, SQL, REST APIs, Postman',
      'Java, Python, Tailwind CSS',
    ],
  },
  {
    icon: Award,
    title: 'Experience & Education',
    accent: 'text-violet-600 dark:text-violet-400 bg-violet-500/10 border-violet-500/20',
    items: [
      'Web Developer (Contract), Javed Paribahan',
      'B.Sc. in CSE, Leading University, Sylhet',
      'Team Lead for university projects (She & ClassMate, A+ grade)',
    ],
  },
  {
    icon: Trophy,
    title: 'Problem Solving',
    accent: 'text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 border-emerald-500/20',
    items: [
      'Codeforces: Pupil (Max Rating 1232)',
      'CodeChef: 2 Star (Max Rating 1446)',
      'Active on LeetCode & HackerRank',
    ],
  },
]

const TOP_PROJECTS = [
  { name: 'EventHive', tags: ['REST API', 'PostgreSQL'], color: '#38bdf8' },
  { name: 'Navora', tags: ['Next.js', 'Groq AI'], color: '#818cf8' },
  { name: 'Hemovia', tags: ['MERN Stack', 'Stripe'], color: '#f472b6' },
  { name: 'Cashnivo', tags: ['MERN Stack', 'AI Advisor'], color: '#34d399' },
]

/**
 * Compact 10-second recruiter summary modal with key roles, stack, proof, and instant actions.
 */
export default function RecruiterBriefModal({ isOpen, onClose }) {
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (!isOpen) return

    if (window.lenis) window.lenis.stop()
    document.body.style.overflow = 'hidden'

    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKeyDown)

    return () => {
      if (window.lenis) window.lenis.start()
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [isOpen, onClose])

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      window.location.href = `mailto:${EMAIL}`
    }
  }

  const handleViewProjects = () => {
    onClose()
    setTimeout(() => {
      const target = document.querySelector('#projects')
      if (window.lenis && target) {
        window.lenis.scrollTo(target, { offset: -56 })
      } else {
        target?.scrollIntoView({ behavior: 'smooth' })
      }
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
            {/* Header */}
            <div className="flex items-start justify-between gap-4 px-5 pt-4 pb-3 sm:px-6 sm:pt-5 sm:pb-3.5 border-b border-slate-200 dark:border-slate-800 flex-shrink-0">
              <div>
                <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-md bg-emerald-500/10 border border-emerald-500/25 text-emerald-600 dark:text-emerald-400 text-[10px] font-bold tracking-wider uppercase mb-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse flex-shrink-0" />
                  10s Brief · Open to Work
                </div>
                <h2
                  id="recruiter-brief-title"
                  className="text-lg sm:text-xl font-black text-slate-900 dark:text-white tracking-tight leading-tight"
                  style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                >
                  Siratim Mustakim Chowdhury
                </h2>
                <p className="text-[11px] sm:text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  Full Stack Developer · AI/ML &amp; SQA Enthusiast · Sylhet, Bangladesh
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close quick brief"
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/[0.06] transition-colors flex-shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Scrollable Body */}
            <div
              data-lenis-prevent
              className="brief-scroll min-h-0 flex-1 overflow-y-auto overscroll-contain touch-pan-y px-5 py-3.5 sm:px-6 sm:py-4 space-y-3"
              style={{ WebkitOverflowScrolling: 'touch' }}
            >
              {/* 2x2 Snapshot Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {BRIEF_CARDS.map((card) => {
                  const Icon = card.icon
                  return (
                    <div
                      key={card.title}
                      className="p-3 rounded-xl bg-slate-50/80 dark:bg-white/[0.03] border border-slate-200/80 dark:border-slate-800"
                    >
                      <div className="flex items-center gap-2 mb-1.5">
                        <span className={`w-6 h-6 rounded-md border flex items-center justify-center ${card.accent}`}>
                          <Icon className="w-3.5 h-3.5" />
                        </span>
                        <h3 className="text-[11px] font-extrabold uppercase tracking-wider text-slate-800 dark:text-slate-200">
                          {card.title}
                        </h3>
                      </div>
                      <ul className="space-y-1">
                        {card.items.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2 text-[11px] sm:text-xs text-slate-600 dark:text-slate-300 leading-snug"
                          >
                            <span className="w-1 h-1 rounded-full bg-sky-500 mt-1.5 flex-shrink-0" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )
                })}
              </div>

              {/* Single-row Highlighted Projects */}
              <div className="p-3 rounded-xl bg-slate-50/80 dark:bg-white/[0.03] border border-slate-200/80 dark:border-slate-800">
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-slate-700 dark:text-slate-300">
                    <Layers className="w-3.5 h-3.5 text-sky-500" /> Key Projects (7+ Built)
                  </span>
                  <button
                    type="button"
                    onClick={handleViewProjects}
                    className="inline-flex items-center gap-1 text-[11px] font-bold text-sky-600 dark:text-sky-400 hover:underline"
                  >
                    Explore Slider <ArrowRight className="w-3 h-3" />
                  </button>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {TOP_PROJECTS.map((proj) => (
                    <button
                      key={proj.name}
                      type="button"
                      onClick={handleViewProjects}
                      className="flex flex-col items-start text-left p-2 rounded-xl bg-white dark:bg-white/[0.04] border border-slate-200 dark:border-slate-700/80 hover:border-sky-400 dark:hover:border-sky-500 transition-colors"
                    >
                      <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-slate-800 dark:text-slate-100 mb-1">
                        <span className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: proj.color }} />
                        {proj.name}
                      </span>
                      <div className="flex flex-wrap gap-1 w-full">
                        {proj.tags.map((tag) => (
                          <span
                            key={tag}
                            className="text-[9.5px] font-medium px-1.5 py-0.5 rounded bg-slate-100 dark:bg-white/[0.06] text-slate-600 dark:text-slate-300 leading-none"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Quick Recruiter Actions (pinned footer) */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 px-5 py-3.5 sm:px-6 sm:py-4 border-t border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-white/[0.02] flex-shrink-0">
              <Button
                size="sm"
                variant="outline"
                className="h-9 w-full px-3 text-xs font-semibold justify-center"
                asChild
              >
                <a
                  href={RESUME_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5"
                >
                  <FileText className="w-3.5 h-3.5 text-sky-500" /> View Resume
                </a>
              </Button>

              <Button
                type="button"
                size="sm"
                variant="outline"
                onClick={handleCopyEmail}
                className="h-9 w-full px-3 text-xs font-semibold justify-center gap-1.5"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-500" />
                    <span className="text-emerald-600 dark:text-emerald-400">Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5 text-slate-500 dark:text-slate-400" />
                    <span>Copy Email</span>
                  </>
                )}
              </Button>

              <Button
                size="sm"
                variant="outline"
                className="h-9 w-full px-3 text-xs font-semibold justify-center"
                asChild
              >
                <a
                  href="https://www.linkedin.com/in/siratim-mustakim-chowdhury"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5"
                >
                  <FaLinkedin className="w-3.5 h-3.5 text-[#0A66C2] dark:text-[#38bdf8]" /> LinkedIn
                </a>
              </Button>

              <Button
                size="sm"
                variant="outline"
                className="h-9 w-full px-3 text-xs font-semibold justify-center"
                asChild
              >
                <a
                  href="https://github.com/SiratimMChy"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5"
                >
                  <FaGithub className="w-3.5 h-3.5 text-slate-800 dark:text-white" /> GitHub
                </a>
              </Button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  )
}

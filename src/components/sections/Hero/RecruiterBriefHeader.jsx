import { X } from 'lucide-react'

export default function RecruiterBriefHeader({ onClose }) {
  return (
    <div className="flex items-start justify-between gap-4 px-5 pt-4 pb-3 sm:px-6 sm:pt-5 sm:pb-3.5 border-b border-slate-200 dark:border-slate-800 flex-shrink-0">
      <div>
        <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-md bg-emerald-500/10 border border-emerald-500/25 text-emerald-600 dark:text-emerald-400 text-[10px] font-bold tracking-wider uppercase mb-2">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse flex-shrink-0" />
          10s Brief · Open to Work
        </div>
        <h2
          id="recruiter-brief-title"
          className="text-lg sm:text-xl font-black text-slate-900 dark:text-white tracking-tight leading-tight"
          style={{ fontFamily: "var(--font-space-grotesk), 'Space Grotesk', sans-serif" }}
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
  )
}

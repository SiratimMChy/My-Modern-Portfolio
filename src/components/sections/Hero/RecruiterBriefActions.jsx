import { Copy, Check, FileText } from 'lucide-react'
import { FaLinkedin, FaGithub } from 'react-icons/fa'
import { Button } from '../../ui/button'
import { BRIEF_RESUME_URL } from '../../../data/recruiterBriefData'

export default function RecruiterBriefActions({ copied, onCopyEmail }) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 px-5 py-3.5 sm:px-6 sm:py-4 border-t border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-white/[0.02] flex-shrink-0">
      <Button size="sm" variant="outline" className="h-9 w-full px-3 text-xs font-semibold justify-center" asChild>
        <a href={BRIEF_RESUME_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-1.5">
          <FileText className="w-3.5 h-3.5 text-sky-500" /> View Resume
        </a>
      </Button>

      <Button
        type="button"
        size="sm"
        variant="outline"
        onClick={onCopyEmail}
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

      <Button size="sm" variant="outline" className="h-9 w-full px-3 text-xs font-semibold justify-center" asChild>
        <a href="https://www.linkedin.com/in/siratim-mustakim-chowdhury" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-1.5">
          <FaLinkedin className="w-3.5 h-3.5 text-[#0A66C2] dark:text-[#38bdf8]" /> LinkedIn
        </a>
      </Button>

      <Button size="sm" variant="outline" className="h-9 w-full px-3 text-xs font-semibold justify-center" asChild>
        <a href="https://github.com/SiratimMChy" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-1.5">
          <FaGithub className="w-3.5 h-3.5 text-slate-800 dark:text-white" /> GitHub
        </a>
      </Button>
    </div>
  )
}

'use client'

import { ArrowRight, Layers } from 'lucide-react'
import { BRIEF_CARDS, TOP_PROJECTS } from '../../../data/recruiterBriefData'

export default function RecruiterBriefBody({ onViewProjects }) {
  return (
    <div
      data-lenis-prevent
      className="brief-scroll min-h-0 flex-1 overflow-y-auto overscroll-contain touch-pan-y px-5 py-3.5 sm:px-6 sm:py-4 space-y-3"
      style={{ WebkitOverflowScrolling: 'touch' }}
    >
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

      <div className="p-3 rounded-xl bg-slate-50/80 dark:bg-white/[0.03] border border-slate-200/80 dark:border-slate-800">
        <div className="flex items-center justify-between gap-2 mb-2">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-slate-700 dark:text-slate-300">
            <Layers className="w-3.5 h-3.5 text-sky-500" /> Key Projects (7+ Built)
          </span>
          <button
            type="button"
            onClick={onViewProjects}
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
              onClick={onViewProjects}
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
  )
}

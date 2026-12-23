'use client'

import { motion } from 'framer-motion'
import { SiPostgresql, SiPostman } from 'react-icons/si'

const REACT_SKILL_ICONS = {
  postgresql: SiPostgresql,
  postman: SiPostman,
}

const chipVariants = {
  hidden: { opacity: 0, y: 15 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: 'easeOut' },
  },
  hover: {
    scale: 1.05,
    y: -2,
    transition: { duration: 0.2, ease: 'easeOut' },
  },
}

const LIGHT_COLOR_MAP = {
  '#d1d5db': 'text-slate-800 dark:text-[#d1d5db]',
  '#ffffff': 'text-slate-800 dark:text-white',
  '#a8b9cc': 'text-slate-600 dark:text-[#a8b9cc]',
  '#f7df1e': 'text-amber-600 dark:text-[#f7df1e]',
  '#ffca28': 'text-amber-600 dark:text-[#ffca28]',
  '#61dafb': 'text-sky-600 dark:text-[#61dafb]',
  '#a3e635': 'text-lime-700 dark:text-[#a3e635]',
  '#38bdf8': 'text-sky-600 dark:text-[#38bdf8]',
  '#f472b6': 'text-pink-600 dark:text-[#f472b6]',
  '#818cf8': 'text-indigo-600 dark:text-[#818cf8]',
}

export default function SkillChip({ skill, catTitle, index }) {
  const mappedClass = LIGHT_COLOR_MAP[skill.color] || ''
  const iconStyle = mappedClass ? {} : { color: skill.color }
  const iconClass = mappedClass
  const isLightColor = Boolean(iconClass)
  const ReactIcon = skill.reactIcon ? REACT_SKILL_ICONS[skill.icon] : null
  const maskId = `m${catTitle.replace(/ /g, '')}${index}`

  return (
    <motion.div
      className="chip flex flex-col items-center justify-center gap-1.5 py-3.5 rounded-xl cursor-default select-none
        bg-white shadow-sm shadow-slate-200/60 dark:shadow-none dark:bg-white/[0.04]
        border border-slate-200 dark:border-slate-800
        hover:border-slate-300 dark:hover:border-slate-700
        transition-all duration-150 relative overflow-hidden group/chip"
      variants={chipVariants}
      whileHover="hover"
    >
      <div className="absolute inset-0 opacity-0 group-hover/chip:opacity-100 transition-opacity duration-300 bg-gradient-to-br from-sky-500/10 to-violet-500/10 pointer-events-none" />

      <motion.div
        className="w-9 h-9 rounded-lg flex items-center justify-center relative z-10 overflow-hidden bg-slate-100 dark:bg-transparent"
        variants={{
          hover: {
            scale: 1.15,
            rotate: -10,
            y: -4,
            transition: { type: 'spring', stiffness: 300, damping: 15 },
          },
        }}
      >
        <div className="absolute inset-0 hidden dark:block opacity-[0.12]" style={{ backgroundColor: skill.color }} />
        {skill.svg ? (
          <svg viewBox="0 0 180 180" className={`w-5 h-5 relative z-10 ${iconClass}`} fill="currentColor" style={iconStyle}>
            <mask id={maskId} maskUnits="userSpaceOnUse">
              <circle cx="90" cy="90" r="90" fill="white" />
              <path d="M149 154L69.5 54H54v72.5h13V71l73 95.5a90.3 90.3 0 0 0 9-12.5z" fill="black" />
              <rect x="107" y="54" width="13" height="72" fill="black" />
            </mask>
            <circle cx="90" cy="90" r="90" fill={isLightColor ? 'currentColor' : skill.color} mask={`url(#${maskId})`} />
          </svg>
        ) : ReactIcon ? (
          <ReactIcon className={`w-5 h-5 relative z-10 ${iconClass}`} style={iconStyle} />
        ) : (
          <i className={`bx ${skill.icon} text-xl relative z-10 ${iconClass}`} style={iconStyle} />
        )}
      </motion.div>

      <span className="text-[10px] font-semibold text-slate-600 dark:text-slate-400 text-center leading-tight px-1 relative z-10">
        {skill.name}
      </span>
    </motion.div>
  )
}

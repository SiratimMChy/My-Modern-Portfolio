'use client'

import { motion } from 'framer-motion'
import { Card, CardHeader, CardTitle, CardContent } from '../../ui/card'
import { Badge } from '../../ui/badge'
import SkillChip from './SkillChip'

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: 'easeOut' },
  },
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.05 },
  },
}

const CAT_TEXT_CLASS = {
  '#38bdf8': 'text-sky-600 dark:text-[#38bdf8]',
  '#34d399': 'text-emerald-600 dark:text-[#34d399]',
  '#818cf8': 'text-indigo-600 dark:text-[#818cf8]',
  '#fb923c': 'text-orange-600 dark:text-[#fb923c]',
  '#a3e635': 'text-lime-700 dark:text-[#a3e635]',
}

export default function SkillCategoryCard({ cat }) {
  const textClass = CAT_TEXT_CLASS[cat.color] || ''
  return (
    <motion.div
      className={`group skill-card ${cat.fullWidth ? 'md:col-span-2' : ''}`}
      variants={cardVariants}
      whileHover={{ y: -3, boxShadow: '0 8px 16px rgba(59, 130, 246, 0.08)' }}
    >
      <Card className="relative overflow-hidden h-full rounded-xl
        bg-white shadow-md shadow-slate-200/40 dark:shadow-none dark:bg-white/[0.03]
        border border-slate-200 dark:border-slate-800
        hover:border-slate-300 dark:hover:border-slate-700
        transition-all duration-300 cursor-default">
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-gradient-to-br from-sky-500/5 to-violet-500/5 pointer-events-none" />

        <CardHeader className="flex flex-row items-center gap-3 relative z-10 p-6 pb-2 space-y-0">
          <div className="flex-shrink-0">
            <Badge
              className="category-badge-icon shadow-none w-10 h-10 rounded-xl flex items-center justify-center p-0 border-2 cursor-default"
              style={{ borderColor: cat.color, background: `${cat.color}15` }}
              data-color={cat.color}
            >
              <i className={`bx ${cat.icon} text-lg ${textClass}`} style={textClass ? undefined : { color: cat.color }} />
            </Badge>
          </div>
          <div className="flex-1 min-w-0">
            <CardTitle className="text-sm font-bold text-slate-800 dark:text-slate-200 leading-tight">
              {cat.title}
            </CardTitle>
            <motion.div
              className="h-[2px] w-6 rounded-full mt-1.5"
              style={{ background: cat.color }}
              initial={{ width: 0 }}
              whileInView={{ width: 24 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            />
          </div>
          <motion.span
            className={`text-[10px] font-bold px-2 py-0.5 rounded-md flex-shrink-0 ${textClass}`}
            style={{ ...(textClass ? {} : { color: cat.color }), background: `${cat.color}18` }}
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            transition={{ duration: 0.4, delay: 0.3 }}
          >
            {cat.skills.length}
          </motion.span>
        </CardHeader>

        <CardContent className="p-6 pt-4">
          <motion.div
            className={`grid gap-2.5 relative z-10 ${cat.fullWidth ? 'grid-cols-3 sm:grid-cols-5' : 'grid-cols-3'}`}
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {cat.skills.map((skill, si) => (
              <SkillChip key={si} skill={skill} catTitle={cat.title} index={si} />
            ))}
          </motion.div>
        </CardContent>
      </Card>
    </motion.div>
  )
}

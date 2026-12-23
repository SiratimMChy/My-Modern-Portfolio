'use client'

import { motion } from 'framer-motion'
import { Button } from '../../ui/button'
import { CATEGORIES } from '../../../data/projectsData'

export default function ProjectsFilterBar({ filter, onFilterChange }) {
  return (
    <motion.div
      className="flex justify-center px-0 mb-10"
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: 0.2 }}
    >
      <div className="w-full sm:w-auto inline-flex flex-row items-center gap-1.5 sm:gap-1 p-2 sm:p-1 rounded-xl bg-white dark:bg-white/[0.04] border border-slate-200 dark:border-slate-800">
        {CATEGORIES.map((cat, index) => (
          <motion.div
            key={cat.id}
            className="flex-1 sm:flex-none"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.3, delay: 0.3 + index * 0.05 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Button
              variant={filter === cat.id ? 'default' : 'ghost'}
              size="sm"
              onClick={() => onFilterChange(cat.id)}
              className={`gap-1 px-2 sm:px-3 text-[11px] sm:text-xs h-8 sm:h-8 w-full sm:w-24 rounded-lg ${
                filter === cat.id
                  ? 'bg-gradient-to-r from-sky-500 to-indigo-500 text-white hover:from-sky-400 hover:to-indigo-400 border-0'
                  : 'text-slate-500 dark:text-slate-400'
              }`}
            >
              <i className={`bx ${cat.icon} text-xs`} />
              {cat.label}
            </Button>
          </motion.div>
        ))}
      </div>
    </motion.div>
  )
}

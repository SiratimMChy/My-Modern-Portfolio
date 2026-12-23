'use client'

import { motion } from 'framer-motion'
import { Button } from '../../ui/button'
import { Badge } from '../../ui/badge'

export default function ProjectDetailHeader({ project, onClose, itemVariants }) {
  return (
    <div className="sticky top-0 bg-gradient-to-r from-sky-500 via-sky-600 to-indigo-600 px-4 py-3.5 sm:px-6 sm:py-5 text-white z-10">
      <div className="flex items-center justify-between gap-2 sm:gap-4">
        <div className="flex items-center flex-nowrap gap-2.5 sm:gap-4 flex-1 min-w-0">
          <motion.div 
            className="w-9 h-9 sm:w-11 sm:h-11 flex items-center justify-center bg-white/20 backdrop-blur-sm border border-white/30 rounded-lg flex-shrink-0"
            whileHover={{ scale: 1.05, rotate: 5 }}
          >
            <i className="bx bx-code-alt text-xl sm:text-2xl text-white"></i>
          </motion.div>
          
          <motion.h1 
            className="text-lg sm:text-2xl font-bold tracking-tight truncate"
            variants={itemVariants}
          >
            {project.name}
          </motion.h1>
          
          <motion.div 
            className="flex items-center flex-shrink-0 sm:ml-1"
            variants={itemVariants}
          >
            <Badge className="px-2 py-0.5 sm:px-3 sm:py-1 bg-white/20 hover:bg-white/30 transition-colors backdrop-blur-sm border border-white/30 text-[10px] sm:text-xs font-semibold rounded-md uppercase tracking-wider shadow-sm">
              {project.category}
            </Badge>
          </motion.div>
        </div>
        <Button
          onClick={onClose}
          variant="ghost"
          size="icon"
          className="h-8 w-8 sm:h-10 sm:w-10 text-white hover:bg-white/20 rounded-lg flex-shrink-0"
        >
          <i className="bx bx-x text-xl sm:text-2xl"></i>
        </Button>
      </div>
    </div>
  )
}

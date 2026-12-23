'use client'

import { motion } from 'framer-motion'
import { Button } from '../../ui/button'

export default function ProjectDetailLinks({ project, setShowSourceModal, itemVariants }) {
  return (
    <motion.div 
      className="flex flex-col sm:flex-row gap-4 pt-6 border-t border-border"
      variants={itemVariants}
    >
      {project.liveLink && (
        <Button
          onClick={() => window.open(project.liveLink, '_blank')}
          className="w-full sm:flex-1 bg-gradient-to-r from-sky-500 to-indigo-500 hover:from-sky-400 hover:to-indigo-400 text-white rounded-lg"
          asChild
        >
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <i className="bx bx-link-external text-lg mr-2"></i>
            {project.category === 'Backend' ? 'View Live API' : 'View Live Project'}
          </motion.button>
        </Button>
      )}
      
      <Button
        onClick={() => {
          if (typeof project.githubLink === 'object') {
            setShowSourceModal(true)
          } else {
            window.open(project.githubLink, '_blank')
          }
        }}
        variant="outline"
        className="group relative overflow-hidden hover:bg-transparent dark:hover:bg-transparent hover:text-foreground w-full sm:flex-1 rounded-lg"
        asChild
      >
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <span className="absolute inset-0 translate-x-[-110%] group-hover:translate-x-[110%] transition-transform duration-700 bg-gradient-to-r from-transparent via-white/20 to-transparent skew-x-[-20deg] pointer-events-none" />
          <i className="bx bxl-github text-lg mr-2 relative z-10"></i>
          <span className="relative z-10">View Source Code</span>
        </motion.button>
      </Button>
    </motion.div>
  )
}

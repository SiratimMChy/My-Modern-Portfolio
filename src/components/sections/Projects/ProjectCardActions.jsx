'use client'

import { motion } from 'framer-motion'
import { Button } from '../../ui/button'
import ProjectSourceButton from './ProjectSourceButton'

export default function ProjectCardActions({ project, onShowSource }) {
  const handleLinkKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      e.stopPropagation()
      e.currentTarget.click()
    }
  }

  const liveLabel = project.category === 'Backend' ? 'Live API' : 'Live Demo'

  return (
    <div className="flex gap-2 mt-auto relative z-10">
      {project.category !== 'Mobile' && (
        <motion.div
          className="flex-1"
          initial={{ opacity: 0, x: -10 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.3, delay: 0.3 }}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
        >
          <Button
            size="sm"
            className="w-full text-[10px] h-8 text-white border-0 rounded-lg bg-gradient-to-r from-sky-500 to-indigo-500 hover:from-sky-400 hover:to-indigo-400 transition-all duration-300"
            asChild={!!project.liveLink}
            disabled={!project.liveLink}
          >
            {project.liveLink ? (
              <a
                href={project.liveLink}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                onKeyDown={handleLinkKeyDown}
              >
                <i className="mr-1 text-xs bx bx-link-external" /> {liveLabel}
              </a>
            ) : (
              <>
                <i className="mr-1 text-xs bx bx-link-external" /> {liveLabel}
              </>
            )}
          </Button>
        </motion.div>
      )}
      <ProjectSourceButton
        project={project}
        onShowSource={onShowSource}
        onLinkKeyDown={handleLinkKeyDown}
      />
    </div>
  )
}

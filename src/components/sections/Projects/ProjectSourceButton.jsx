'use client'

import { motion } from 'framer-motion'
import { Button } from '../../ui/button'

export default function ProjectSourceButton({ project, onShowSource, onLinkKeyDown }) {
  const hasGithub = Boolean(project.githubLink && project.githubLink !== '#')
  const shimmer = (
    <span className="absolute inset-0 translate-x-[-110%] group-hover/btn:translate-x-[110%] transition-transform duration-700 bg-gradient-to-r from-transparent via-white/20 to-transparent skew-x-[-20deg] pointer-events-none" />
  )

  return (
    <motion.div
      className={project.category === 'Mobile' ? 'w-full' : 'flex-1'}
      initial={{ opacity: 0, x: 10 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.3, delay: project.category === 'Mobile' ? 0.3 : 0.35 }}
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.97 }}
    >
      <Button
        size="sm"
        variant="outline"
        className="group/btn relative overflow-hidden hover:bg-transparent dark:hover:bg-transparent hover:text-foreground w-full text-[10px] h-8 rounded-lg"
        asChild={hasGithub}
        disabled={!hasGithub}
      >
        {hasGithub ? (
          typeof project.githubLink === 'object' ? (
            <button
              type="button"
              onClick={(e) => {
                e.preventDefault()
                e.stopPropagation()
                onShowSource()
              }}
              onKeyDown={onLinkKeyDown}
            >
              {shimmer}
              <i className="mr-1 text-xs bx bxl-github relative z-10" />
              <span className="relative z-10">Source Code</span>
            </button>
          ) : (
            <a
              href={project.githubLink}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              onKeyDown={onLinkKeyDown}
            >
              {shimmer}
              <i className="mr-1 text-xs bx bxl-github relative z-10" />
              <span className="relative z-10">Source Code</span>
            </a>
          )
        ) : (
          <>
            <i className="mr-1 text-xs bx bxl-github" /> Source Code
          </>
        )}
      </Button>
    </motion.div>
  )
}

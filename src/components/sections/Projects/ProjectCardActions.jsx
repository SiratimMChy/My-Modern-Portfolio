import { motion } from 'framer-motion'
import { Button } from '../../ui/button'

export default function ProjectCardActions({ project, onShowSource }) {
  const handleLinkKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      e.stopPropagation()
      e.currentTarget.click()
    }
  }

  const shimmer = (
    <span className="absolute inset-0 translate-x-[-110%] group-hover/btn:translate-x-[110%] transition-transform duration-700 bg-gradient-to-r from-transparent via-white/20 to-transparent skew-x-[-20deg] pointer-events-none" />
  )

  const liveLabel = project.category === 'Backend' ? 'Live API' : 'Live Demo'
  const hasGithub = Boolean(project.githubLink && project.githubLink !== '#')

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
                onKeyDown={handleLinkKeyDown}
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
                onKeyDown={handleLinkKeyDown}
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
    </div>
  )
}

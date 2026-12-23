'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'
import SourceCodeModal from './SourceCodeModal'
import ProjectDetailHeader from './ProjectDetailHeader'
import ProjectDetailOverview from './ProjectDetailOverview'
import ProjectDetailTech from './ProjectDetailTech'
import ProjectDetailHighlights from './ProjectDetailHighlights'
import ProjectDetailLinks from './ProjectDetailLinks'
import {
  DETAIL_CONTAINER_VARIANTS,
  DETAIL_ITEM_VARIANTS,
  useProjectDetailModal,
} from './useProjectDetailModal'

const ProjectDetail = ({ project, onClose }) => {
  const [showSourceModal, setShowSourceModal] = useState(false)
  useProjectDetailModal()

  if (!project) return null

  return (
    <motion.div
      className="fixed inset-0 bg-black/60 backdrop-blur-md flex items-center justify-center p-3 sm:p-4 z-[60]"
      onClick={onClose}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      data-lenis-prevent
    >
      <motion.div
        className="bg-background max-w-6xl w-full max-h-[calc(100dvh-1.5rem)] sm:max-h-[90dvh] overflow-y-auto overscroll-contain touch-pan-y shadow-2xl border border-border rounded-xl"
        style={{ WebkitOverflowScrolling: 'touch' }}
        onClick={(e) => e.stopPropagation()}
        variants={DETAIL_CONTAINER_VARIANTS}
        initial="hidden"
        animate="visible"
        exit="hidden"
        data-lenis-prevent
      >
        <ProjectDetailHeader
          project={project}
          onClose={onClose}
          itemVariants={DETAIL_ITEM_VARIANTS}
        />

        <div className="p-6 space-y-8">
          <ProjectDetailOverview project={project} itemVariants={DETAIL_ITEM_VARIANTS} />
          <ProjectDetailTech tech={project.tech} itemVariants={DETAIL_ITEM_VARIANTS} />
          <ProjectDetailHighlights project={project} itemVariants={DETAIL_ITEM_VARIANTS} />
          <ProjectDetailLinks
            project={project}
            setShowSourceModal={setShowSourceModal}
            itemVariants={DETAIL_ITEM_VARIANTS}
          />
        </div>

        <SourceCodeModal
          isOpen={showSourceModal}
          onClose={() => setShowSourceModal(false)}
          githubLink={project.githubLink}
        />
      </motion.div>
    </motion.div>
  )
}

export default ProjectDetail

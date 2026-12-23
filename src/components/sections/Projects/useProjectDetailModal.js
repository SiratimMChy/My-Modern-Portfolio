'use client'

import { useEffect } from 'react'

export const DETAIL_CONTAINER_VARIANTS = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.6, staggerChildren: 0.1 },
  },
}

export const DETAIL_ITEM_VARIANTS = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: 'easeOut' },
  },
}

export function useProjectDetailModal() {
  useEffect(() => {
    if (window.lenis) window.lenis.stop()
    document.body.style.overflow = 'hidden'

    return () => {
      if (window.lenis) window.lenis.start()
      document.body.style.overflow = ''
    }
  }, [])
}

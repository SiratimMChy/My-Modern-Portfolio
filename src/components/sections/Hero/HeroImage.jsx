'use client'

import { useEffect } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'
import HeroFloatingBadges from './HeroFloatingBadges'

function useParallax(strength = 0.012) {
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 60, damping: 18 })
  const sy = useSpring(y, { stiffness: 60, damping: 18 })
  useEffect(() => {
    const move = (e) => {
      x.set((e.clientX - window.innerWidth / 2) * strength)
      y.set((e.clientY - window.innerHeight / 2) * strength)
    }
    window.addEventListener('mousemove', move)
    return () => window.removeEventListener('mousemove', move)
  }, [strength, x, y])
  return { x: sx, y: sy }
}

export default function HeroImage() {
  const para = useParallax()

  return (
    <motion.div
      className="relative flex-shrink-0 flex items-center justify-center w-full lg:w-auto"
      style={{ x: para.x, y: para.y }}
      initial={{ opacity: 0, x: 40 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.9, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="relative w-[260px] sm:w-[300px] lg:w-[340px] lg:mr-10 max-[360px]:scale-[0.8] max-[360px]:origin-center transition-transform duration-300">
        <motion.div
          className="relative rounded-xl overflow-hidden shadow-2xl"
          style={{ rotate: 3 }}
          whileHover={{ rotate: 0, scale: 1.02, transition: { duration: 0.3 } }}
        >
          <div className="absolute top-0 inset-x-0 h-1 z-10" style={{ background: 'linear-gradient(90deg,#38bdf8,#6366f1,#c084fc)' }} />

          <img
            src="/profile-image.jpg"
            alt="Siratim Mustakim Chowdhury"
            fetchPriority="high"
            decoding="async"
            className="w-full aspect-[3/4] object-cover"
            style={{ objectPosition: '50% 10%' }}
          />

          <div className="absolute bottom-0 inset-x-0 h-24 bg-gradient-to-t from-black/60 to-transparent" />
          <div className="absolute bottom-8 left-4">
            <p className="text-white text-xs font-bold tracking-wide">Siratim Mustakim</p>
            <p className="text-white/60 text-[10px] mt-0.5">Full Stack Developer</p>
          </div>
        </motion.div>

        <HeroFloatingBadges />

        <div
          className="absolute inset-0 rounded-xl -z-10 border border-slate-200 dark:border-slate-800 bg-[#EBE8E0] dark:bg-slate-900"
          style={{ transform: 'rotate(5.2deg) translate(6px, 6px)' }}
        />
      </div>
    </motion.div>
  )
}

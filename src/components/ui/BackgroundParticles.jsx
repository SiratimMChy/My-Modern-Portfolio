'use client'

import { useRef, useEffect } from 'react'
import { gsap } from 'gsap'

const PARTICLE_POSITIONS = [
  { left: '12%', top: '18%' },
  { left: '78%', top: '22%' },
  { left: '34%', top: '64%' },
  { left: '88%', top: '71%' },
  { left: '22%', top: '82%' },
  { left: '56%', top: '14%' },
  { left: '68%', top: '52%' },
  { left: '45%', top: '38%' },
]

export default function BackgroundParticles() {
  const particlesRef = useRef(null)

  useEffect(() => {
    if (!particlesRef.current) return
    const particles = particlesRef.current.querySelectorAll('.skill-particle')
    const tweens = Array.from(particles).map((particle, index) =>
      gsap.to(particle, {
        y: -20 - Math.random() * 30,
        x: -10 + Math.random() * 20,
        opacity: 0,
        duration: 3 + Math.random() * 2,
        delay: index * 0.1,
        repeat: -1,
        ease: 'sine.inOut',
      })
    )

    return () => {
      tweens.forEach((tween) => tween.kill())
    }
  }, [])

  return (
    <div ref={particlesRef} className="absolute inset-0 pointer-events-none">
      {PARTICLE_POSITIONS.map((pos, i) => (
        <div
          key={i}
          className="skill-particle absolute w-1 h-1 rounded-full"
          style={{
            background: `hsl(${200 + i * 20}, 100%, 60%)`,
            left: pos.left,
            top: pos.top,
            opacity: 0.3,
          }}
        />
      ))}
    </div>
  )
}

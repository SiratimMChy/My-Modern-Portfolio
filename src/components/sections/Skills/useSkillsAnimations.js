'use client'

import { useEffect } from 'react'
import { gsap } from 'gsap'

export function useSkillsAnimations(sectionRef) {
  useEffect(() => {
    const badgeIcons = sectionRef.current?.querySelectorAll('.category-badge-icon')
    badgeIcons?.forEach((icon, index) => {
      gsap.fromTo(
        icon,
        { opacity: 0, scale: 0.5, y: 20 },
        { opacity: 1, scale: 1, y: 0, duration: 0.6, ease: 'back.out(1.5)', delay: index * 0.1 }
      )

      gsap.to(icon, {
        y: -4,
        duration: 2 + index * 0.3,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        delay: index * 0.1 + 0.6,
      })

      icon.addEventListener('mouseenter', () => {
        gsap.to(icon, {
          boxShadow: `0 0 20px ${icon.dataset.color}80`,
          scale: 1.12,
          duration: 0.3,
          ease: 'power2.out',
        })
      })

      icon.addEventListener('mouseleave', () => {
        gsap.to(icon, {
          boxShadow: `0 0 0px ${icon.dataset.color}00`,
          scale: 1,
          duration: 0.3,
          ease: 'power2.out',
        })
      })
    })

    const cards = sectionRef.current?.querySelectorAll('.skill-card')
    cards?.forEach((card) => {
      card.addEventListener('mouseenter', () => {
        gsap.to(card, { boxShadow: '0 8px 16px rgba(59, 130, 246, 0.08)', duration: 0.3 })
      })
      card.addEventListener('mouseleave', () => {
        gsap.to(card, { boxShadow: '0 0px 0px rgba(59, 130, 246, 0)', duration: 0.3 })
      })
    })
  }, [sectionRef])
}

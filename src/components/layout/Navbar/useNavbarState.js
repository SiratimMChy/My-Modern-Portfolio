'use client'

import { useEffect, useState } from 'react'
import { gsap } from 'gsap'

export function useNavbarState(navRef, logoRef, menuRef) {
  const [activeSection, setActiveSection] = useState('home')

  useEffect(() => {
    const handleScroll = () => {
      const sections = document.querySelectorAll('section[id]')
      let currentSection = 'home'
      sections.forEach((section) => {
        if (window.scrollY >= section.offsetTop - 100) {
          currentSection = section.getAttribute('id')
        }
      })
      setActiveSection(currentSection)
    }

    window.addEventListener('scroll', handleScroll)
    handleScroll()
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    const tl = gsap.timeline()
    tl.fromTo(navRef.current, { y: -100, opacity: 0 }, { y: 0, opacity: 1, duration: 1, ease: 'power2.out' })
      .fromTo(logoRef.current, { opacity: 0, x: -14, scale: 0.94 }, { opacity: 1, x: 0, scale: 1, duration: 0.7, ease: 'power3.out' }, '-=0.5')
      .fromTo(menuRef.current.children, { y: -20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, stagger: 0.1, ease: 'power2.out' }, '-=0.4')

    const menuItems = menuRef.current.querySelectorAll('a')
    menuItems.forEach((item) => {
      item.addEventListener('mouseenter', () => gsap.to(item, { y: -2, duration: 0.3, ease: 'power2.out' }))
      item.addEventListener('mouseleave', () => gsap.to(item, { y: 0, duration: 0.3, ease: 'power2.out' }))
    })
  }, [navRef, logoRef, menuRef])

  return activeSection
}

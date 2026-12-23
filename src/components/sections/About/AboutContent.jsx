'use client'

import { motion } from 'framer-motion'
import { ModernButton } from '../../ui/modern-button'
import AboutHighlightsHobbies from './AboutHighlightsHobbies'

const fade = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.55, delay, ease: [0.16, 1, 0.3, 1] },
})

export default function AboutContent() {
  return (
    <div className="space-y-7 text-center lg:text-left order-1 lg:order-2">
      <motion.h3 className="text-xl sm:text-2xl font-extrabold text-slate-800 dark:text-slate-200" {...fade(0.1)}>
        Full Stack Developer
      </motion.h3>

      <motion.div className="space-y-4 text-slate-700 dark:text-slate-300 font-medium text-sm leading-[1.9] text-justify tracking-tight" {...fade(0.2)}>
        <p>
          I am a Computer Science and Engineering graduate from{' '}
          <span className="text-slate-900 dark:text-white font-bold">Leading University, Sylhet</span>, focused on building scalable, secure, and user-friendly applications. I have a strong foundation in{' '}
          <span className="text-slate-900 dark:text-white font-bold">JavaScript, TypeScript, and Java</span>, specializing in the{' '}
          <span className="text-slate-900 dark:text-white font-bold">MERN stack</span>, Next.js, PostgreSQL, SQL, and REST APIs.
        </p>
        <p>
          During university, I led development teams for major projects like{' '}
          <span className="text-sky-600 dark:text-sky-400 font-bold">She</span>, a Java-based women's safety Android app with real-time SOS tracking, and{' '}
          <span className="text-violet-600 dark:text-violet-400 font-bold">ClassMate</span>, a collaborative academic platform. Both earned A+ grades, and ClassMate earned strong recommendations from my supervisor. Professionally, I worked as a Web Developer at{' '}
          <span className="text-sky-600 dark:text-sky-400 font-bold">Javed Paribahan</span>{' '}
          to digitize manual billing operations through a web application. I have also built several full-stack and backend projects, including{' '}
          <span className="text-violet-600 dark:text-violet-400 font-bold">Cashnivo</span>, a personal finance tracker with a smart AI advisor;{' '}
          <span className="text-sky-600 dark:text-sky-400 font-bold">Navora</span>, a travel booking platform with AI recommendations and Stripe payments;{' '}
          <span className="text-violet-600 dark:text-violet-400 font-bold">Hemovia</span>, a blood donation platform; and{' '}
          <span className="text-sky-600 dark:text-sky-400 font-bold">EventHive</span>, a PostgreSQL event booking API with JWT and role-based access. Alongside development, I practice{' '}
          <span className="text-slate-900 dark:text-white font-bold">Manual and API Testing</span>{' '}
          to strengthen validation and application reliability.
        </p>
        <p>
          Outside of development, I sharpen my problem-solving skills on{' '}
          <span className="text-sky-600 dark:text-sky-400 font-bold">HackerRank</span>,{' '}
          <span className="text-violet-600 dark:text-violet-400 font-bold">Codeforces</span> (Pupil, max rating 1232),{' '}
          <span className="text-indigo-600 dark:text-indigo-400 font-bold">CodeChef</span> (2 Star, max rating 1446), and{' '}
          <span className="text-cyan-600 dark:text-cyan-400 font-bold">LeetCode</span>, while expanding my skills in{' '}
          <span className="text-slate-900 dark:text-white font-bold">AI/ML and SQA</span>. Currently, I am seeking{' '}
          <span className="text-slate-900 dark:text-white font-bold">Junior Developer, Internship, or entry-level SQA</span>{' '}
          roles where I can learn from experienced professionals, gain hands-on experience, and contribute to real-world projects.
        </p>
      </motion.div>

      <AboutHighlightsHobbies fade={fade} />

      <motion.div className="flex flex-wrap gap-3 justify-center lg:justify-start" {...fade(0.45)}>
        <ModernButton variant="gradient" className="group relative overflow-hidden" asChild>
          <a href="#contact" className="gap-2">
            <span className="absolute inset-0 translate-x-[-110%] group-hover:translate-x-[110%] transition-transform duration-700 bg-gradient-to-r from-transparent via-white/20 to-transparent skew-x-[-20deg]" />
            <i className="bx bx-send text-base relative z-10" />
            <span className="relative z-10 gap-2 flex items-center">Let's Connect</span>
          </a>
        </ModernButton>
        <ModernButton variant="outline" className="group relative overflow-hidden hover:bg-transparent dark:hover:bg-transparent" asChild>
          <a href="#projects" className="gap-2">
            <span className="absolute inset-0 translate-x-[-110%] group-hover:translate-x-[110%] transition-transform duration-700 bg-gradient-to-r from-transparent via-white/20 to-transparent skew-x-[-20deg]" />
            <i className="bx bx-folder text-base relative z-10" />
            <span className="relative z-10">View Projects</span>
          </a>
        </ModernButton>
      </motion.div>
    </div>
  )
}

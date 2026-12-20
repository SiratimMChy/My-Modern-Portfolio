import { motion } from 'framer-motion'
import { ModernButton } from '../../ui/modern-button'

const HIGHLIGHTS = [
  { icon: 'bx-code-alt', label: 'Full Stack', desc: 'MERN & Next.js', color: '#38bdf8' },
  { icon: 'bx-shield-alt-2', label: 'Backend & APIs', desc: 'PostgreSQL & JWT', color: '#818cf8' },
  { icon: 'bx-check-shield', label: 'SQA Enthusiast', desc: 'Learning Software QA', color: '#a3e635' },
  { icon: 'bx-devices', label: 'Responsive', desc: 'UI/UX Design', color: '#f472b6' },
]

const HOBBIES = [
  { icon: 'bx-cricket-ball', label: 'Cricket' },
  { icon: 'bx-heart', label: 'Animal Lover' },
  { icon: 'bx-code-curly', label: 'Coding' },
  { icon: 'bx-book-open', label: 'Learning' },
]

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

      <motion.div className="grid grid-cols-2 gap-3 lg:hidden" {...fade(0.3)}>
        {HIGHLIGHTS.map(h => (
          <div key={h.label}
            className="flex items-center gap-3 px-3 py-3 rounded-xl shadow-md shadow-slate-200/60 dark:shadow-none bg-white dark:bg-white/[0.03] border border-slate-200 dark:border-slate-800">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0" style={{ background: `${h.color}18` }}>
              <i className={`bx ${h.icon} text-base`} style={{ color: h.color }} />
            </div>
            <div>
              <p className="text-xs font-bold text-slate-800 dark:text-slate-200 leading-none">{h.label}</p>
              <p className="text-[9px] text-slate-400 mt-0.5">{h.desc}</p>
            </div>
          </div>
        ))}
      </motion.div>

      <motion.div {...fade(0.35)}>
        <p className="text-[10px] font-bold tracking-[0.18em] uppercase text-slate-400 dark:text-slate-600 mb-3">
          Interests & Hobbies
        </p>
        <div className="flex flex-wrap gap-2 justify-center lg:justify-start">
          {HOBBIES.map((h, i) => (
            <motion.span 
              key={h.label}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 + i * 0.1, duration: 0.4, type: "spring", stiffness: 100 }}
              whileHover={{ scale: 1.05, y: -2 }}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold shadow-sm shadow-slate-200/60 dark:shadow-none bg-white dark:bg-white/[0.04] border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 cursor-default hover:border-violet-400 dark:hover:border-violet-500 hover:text-violet-600 dark:hover:text-violet-300 hover:bg-violet-50 dark:hover:bg-violet-500/10 transition-colors"
            >
              <i className={`bx ${h.icon} text-sm text-violet-500 dark:text-violet-400`} />
              {h.label}
            </motion.span>
          ))}
        </div>
      </motion.div>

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

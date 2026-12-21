import { Briefcase, Code2, Trophy, Award } from 'lucide-react'

export const BRIEF_EMAIL = 'chysiratimmustakim@gmail.com'
export const BRIEF_RESUME_URL = '/SIRATIM_MUSTAKIM_CHOWDHURY_Full Stack Developer.pdf'

export const BRIEF_CARDS = [
  {
    icon: Briefcase,
    title: 'Target Roles',
    accent: 'text-sky-600 dark:text-sky-400 bg-sky-500/10 border-sky-500/20',
    items: [
      'Junior Full Stack Developer',
      'Software Engineering Intern',
      'Entry-Level SQA Role',
    ],
  },
  {
    icon: Code2,
    title: 'Core Tech Stack',
    accent: 'text-indigo-600 dark:text-indigo-400 bg-indigo-500/10 border-indigo-500/20',
    items: [
      'MERN Stack, Next.js, TypeScript',
      'PostgreSQL, SQL, REST APIs, Postman',
      'Java, Python, Tailwind CSS',
    ],
  },
  {
    icon: Award,
    title: 'Experience & Education',
    accent: 'text-violet-600 dark:text-violet-400 bg-violet-500/10 border-violet-500/20',
    items: [
      'Web Developer (Contract), Javed Paribahan',
      'B.Sc. in CSE, Leading University, Sylhet',
      'Team Lead for university projects (She & ClassMate, A+ grade)',
    ],
  },
  {
    icon: Trophy,
    title: 'Problem Solving',
    accent: 'text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 border-emerald-500/20',
    items: [
      'Codeforces: Pupil (Max Rating 1232)',
      'CodeChef: 2 Star (Max Rating 1446)',
      'Active on LeetCode & HackerRank',
    ],
  },
]

export const TOP_PROJECTS = [
  { name: 'EventHive', tags: ['REST API', 'PostgreSQL'], color: '#38bdf8' },
  { name: 'Navora', tags: ['Next.js', 'Groq AI'], color: '#818cf8' },
  { name: 'Hemovia', tags: ['MERN Stack', 'Stripe'], color: '#f472b6' },
  { name: 'Cashnivo', tags: ['MERN Stack', 'AI Advisor'], color: '#34d399' },
]

import { Inter, Space_Grotesk } from 'next/font/google'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800', '900'],
  variable: '--font-inter',
  display: 'swap',
})

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-space-grotesk',
  display: 'swap',
})

export const viewport = {
  themeColor: '#0f172a',
  width: 'device-width',
  initialScale: 1,
}

export const metadata = {
  metadataBase: new URL('https://siratim-portfolio.vercel.app'),
  title: 'Siratim Mustakim Chowdhury - Full Stack Developer Portfolio',
  description:
    'Portfolio of Siratim Mustakim Chowdhury, a Full Stack Developer skilled in the MERN stack, Next.js, TypeScript, PostgreSQL, Java, and Manual & API Testing.',
  keywords: [
    'Siratim Mustakim Chowdhury',
    'Full Stack Developer',
    'MERN Stack',
    'Next.js',
    'TypeScript',
    'PostgreSQL',
    'React',
    'SQA Enthusiast',
    'Portfolio',
  ],
  authors: [{ name: 'Siratim Mustakim Chowdhury' }],
  robots: {
    index: true,
    follow: true,
  },
  verification: {
    google: '5YZMuU33Zd1Wlf-J_su56quGCSIHYe1l2A8jHkLFQYU',
  },
  alternates: {
    canonical: '/',
  },
  icons: {
    icon: [
      { url: '/favicon.svg', type: 'image/svg+xml' },
      { url: '/favicon.png', type: 'image/png' },
    ],
    apple: '/favicon.png',
  },
  openGraph: {
    type: 'website',
    url: 'https://siratim-portfolio.vercel.app/',
    title: 'Siratim Mustakim Chowdhury - Full Stack Developer',
    description:
      'Explore full-stack projects, technical experience, and problem-solving highlights by Siratim Mustakim Chowdhury (MERN, Next.js, TypeScript, PostgreSQL).',
    images: [
      {
        url: 'https://siratim-portfolio.vercel.app/profile-image.jpg',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Siratim Mustakim Chowdhury - Full Stack Developer',
    description:
      'Explore full-stack projects, technical experience, and problem-solving highlights by Siratim Mustakim Chowdhury.',
    images: ['https://siratim-portfolio.vercel.app/profile-image.jpg'],
  },
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Siratim Mustakim Chowdhury',
  url: 'https://siratim-portfolio.vercel.app/',
  image: 'https://siratim-portfolio.vercel.app/profile-image.jpg',
  email: 'mailto:chysiratimmustakim@gmail.com',
  jobTitle: 'Full Stack Developer',
  alumniOf: {
    '@type': 'CollegeOrUniversity',
    name: 'Leading University, Sylhet',
  },
  knowsAbout: [
    'MERN Stack',
    'React.js',
    'Next.js',
    'TypeScript',
    'JavaScript',
    'Node.js',
    'Express.js',
    'PostgreSQL',
    'MongoDB',
    'REST APIs',
    'Manual Testing',
    'API Testing',
  ],
  sameAs: [
    'https://www.linkedin.com/in/siratim-mustakim-chowdhury',
    'https://github.com/SiratimMChy',
  ],
}

const themeInitScript = `
(function() {
  try {
    if (localStorage.theme === 'dark' || (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  } catch (e) {}
})();
`

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`scroll-pt-12 ${inter.variable} ${spaceGrotesk.variable}`}
      suppressHydrationWarning
    >
      <head>
        <link rel="preconnect" href="https://unpkg.com" crossOrigin="anonymous" />
        <link rel="preload" as="image" href="/profile-image.jpg" fetchPriority="high" />
        <link
          href="https://unpkg.com/boxicons@2.1.4/css/boxicons.min.css"
          rel="stylesheet"
        />
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="font-body antialiased">{children}</body>
    </html>
  )
}

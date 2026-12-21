import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import { generateChatReply } from './api/chat.js'

function localApiPlugin() {
  return {
    name: 'local-api-chat',
    configureServer(server) {
      const env = loadEnv(server.config.mode, process.cwd(), '')
      server.middlewares.use('/api/chat', (req, res, next) => {
        if (req.method !== 'POST') return next()
        let body = ''
        req.on('data', (chunk) => { body += chunk })
        req.on('end', async () => {
          try {
            const { messages } = JSON.parse(body || '{}')
            if (!Array.isArray(messages) || messages.length === 0) {
              res.statusCode = 400
              res.setHeader('Content-Type', 'application/json')
              return res.end(JSON.stringify({ error: 'Messages array is required' }))
            }
            const reply = await generateChatReply(
              messages,
              env.GROQ_API_KEY || env.VITE_GROQ_API_KEY
            )
            res.statusCode = 200
            res.setHeader('Content-Type', 'application/json')
            res.end(JSON.stringify({ reply }))
          } catch (error) {
            console.error('Local API Error:', error)
            res.statusCode = 500
            res.setHeader('Content-Type', 'application/json')
            res.end(JSON.stringify({ error: 'Failed to get AI response' }))
          }
        })
      })
    },
  }
}

export default defineConfig({
  plugins: [react(), localApiPlugin()],
  build: {
    chunkSizeWarningLimit: 1000,
    rollupOptions: {
      output: {
        manualChunks: {
          'react-vendor': ['react', 'react-dom'],
          'animation-vendor': ['framer-motion', 'gsap'],
          'ui-vendor': ['lucide-react'],
          'components': [
            './src/components/sections/Hero/Hero.jsx',
            './src/components/sections/About/About.jsx',
            './src/components/sections/Skills/Skills.jsx',
            './src/components/sections/Projects/Projects.jsx',
            './src/components/sections/Education/Education.jsx',
            './src/components/sections/Contact/Contact.jsx',
            './src/components/layout/Footer/Footer.jsx',
            './src/components/layout/Navbar/Navbar.jsx',
            './src/components/AiChatbot/AiChatbot.jsx'
          ],
          'ui-components': [
            './src/components/ui/button.jsx',
            './src/components/ui/card.jsx',
            './src/components/ui/badge.jsx',
            './src/components/ui/modern-button.jsx'
          ]
        },
        chunkFileNames: (chunkInfo) => {
          const facadeModuleId = chunkInfo.facadeModuleId
          if (facadeModuleId) {
            return 'assets/[name]-[hash].js'
          }
          return 'assets/chunk-[hash].js'
        }
      }
    },
    minify: 'esbuild',
    esbuild: {
      drop: ['console', 'debugger']
    }
  },
  optimizeDeps: {
    include: ['react', 'react-dom', 'framer-motion', 'gsap']
  }
})
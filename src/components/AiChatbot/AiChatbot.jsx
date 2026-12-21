import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Bot, Trash2 } from 'lucide-react'
import { FaComments } from 'react-icons/fa'
import ChatMessages from './ChatMessages'
import ChatInputBar from './ChatInputBar'

const WELCOME_MESSAGE = {
  role: 'assistant',
  content: "Hi! I'm Siratim's AI Assistant. How can I help you today?",
}

const AiChatbot = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState(() => {
    const saved = localStorage.getItem('chatbot_messages')
    if (saved) {
      try { return JSON.parse(saved) } catch (e) {}
    }
    return [WELCOME_MESSAGE]
  })
  const [input, setInput] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const messagesEndRef = useRef(null)

  useEffect(() => {
    localStorage.setItem('chatbot_messages', JSON.stringify(messages))
  }, [messages])

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, isOpen])

  const handleClearChat = () => setMessages([WELCOME_MESSAGE])

  const handleSend = async (overrideText) => {
    const raw = typeof overrideText === 'string' ? overrideText : input
    if (!raw.trim() || isLoading) return

    const userText = raw.trim()
    if (typeof overrideText !== 'string') setInput('')

    const newMessages = [...messages, { role: 'user', content: userText }]
    setMessages(newMessages)
    setIsLoading(true)

    try {
      const apiMessages = newMessages.map((msg) => ({
        role: msg.role === 'assistant' ? 'assistant' : 'user',
        content: msg.content,
      }))

      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: apiMessages }),
      })

      if (!response.ok) throw new Error(`Chat request failed with status ${response.status}`)

      const data = await response.json()
      const aiResponse = data.reply || "I'm sorry, I couldn't process that. Please try again."
      setMessages([...newMessages, { role: 'assistant', content: aiResponse }])
    } catch (error) {
      console.error('Groq API Error:', error)
      setMessages([
        ...newMessages,
        {
          role: 'assistant',
          content: "Sorry, I'm experiencing some technical difficulties right now. Please reach out to Siratim directly via email.",
        },
      ])
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 flex flex-col items-end">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9, originBottomRight: true }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            transition={{ duration: 0.2 }}
            className="mb-4 w-[calc(100vw-2rem)] sm:w-[400px] h-[500px] max-h-[75vh] flex flex-col bg-white dark:bg-[#0f172a] rounded-xl shadow-2xl overflow-hidden border border-slate-200 dark:border-slate-800"
          >
            <div className="flex items-center justify-between px-4 py-3 bg-gradient-to-r from-sky-500 to-indigo-500 text-white">
              <div className="flex items-center gap-2">
                <Bot size={24} />
                <div>
                  <h3 className="font-semibold text-sm">Siratim's AI Assistant</h3>
                  <p className="text-[10px] text-white/80">Ask me anything about Siratim</p>
                </div>
              </div>
              <button onClick={handleClearChat} className="p-1.5 hover:bg-white/20 rounded-lg transition-colors" title="Clear Chat">
                <Trash2 size={16} />
              </button>
            </div>

            <ChatMessages
              messages={messages}
              isLoading={isLoading}
              onQuickSelect={handleSend}
              messagesEndRef={messagesEndRef}
            />

            <ChatInputBar input={input} isLoading={isLoading} onChange={setInput} onSend={handleSend} />
          </motion.div>
        )}
      </AnimatePresence>

      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`w-14 h-14 rounded-xl flex items-center justify-center shadow-sm transition-all duration-300 hover:scale-105 active:scale-95 ${
          isOpen
            ? 'bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
            : 'bg-gradient-to-r from-sky-500 to-indigo-500 hover:from-sky-400 hover:to-indigo-400 text-white'
        }`}
      >
        {isOpen ? <X size={24} /> : <FaComments size={24} />}
      </button>
    </div>
  )
}

export default AiChatbot

'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Bot, Trash2 } from 'lucide-react'
import { FaComments } from 'react-icons/fa'
import ChatMessages from './ChatMessages'
import ChatInputBar from './ChatInputBar'
import { useChatbot } from './useChatbot'

const AiChatbot = () => {
  const [isOpen, setIsOpen] = useState(false)
  const {
    messages,
    input,
    setInput,
    isLoading,
    messagesEndRef,
    handleClearChat,
    handleSend,
  } = useChatbot(isOpen)

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 flex flex-col items-end">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            transition={{ duration: 0.2 }}
            style={{ transformOrigin: 'bottom right' }}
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

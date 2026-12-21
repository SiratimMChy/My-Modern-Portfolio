import { useState, useRef, useEffect } from 'react'

const WELCOME_MESSAGE = {
  role: 'assistant',
  content: "Hi! I'm Siratim's AI Assistant. How can I help you today?",
}

export function useChatbot(isOpen) {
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

  return { messages, input, setInput, isLoading, messagesEndRef, handleClearChat, handleSend }
}

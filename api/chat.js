import Groq from 'groq-sdk'
import { SYSTEM_PROMPT } from '../src/lib/chatbotPrompt.js'

/**
 * Generates an AI assistant reply using Groq with the grounded portfolio prompt.
 */
export async function generateChatReply(messages, apiKey) {
  if (!apiKey) {
    throw new Error('GROQ_API_KEY is not configured')
  }

  const groq = new Groq({ apiKey })
  const sanitized = messages.slice(-12).map((msg) => ({
    role: msg.role === 'assistant' ? 'assistant' : 'user',
    content: String(msg.content || '').slice(0, 2000),
  }))

  const completion = await groq.chat.completions.create({
    model: 'openai/gpt-oss-120b',
    temperature: 0.5,
    max_tokens: 1024,
    messages: [
      { role: 'system', content: SYSTEM_PROMPT },
      ...sanitized,
    ],
  })

  return (
    completion.choices[0]?.message?.content ||
    "I'm sorry, I couldn't process that. Please try again."
  )
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' })
  }

  try {
    const { messages } = req.body || {}
    if (!Array.isArray(messages) || messages.length === 0) {
      return res.status(400).json({ error: 'Messages array is required' })
    }

    const reply = await generateChatReply(
      messages,
      process.env.GROQ_API_KEY || process.env.VITE_GROQ_API_KEY
    )

    return res.status(200).json({ reply })
  } catch (error) {
    console.error('Groq API Error:', error)
    return res.status(500).json({ error: 'Failed to get AI response' })
  }
}

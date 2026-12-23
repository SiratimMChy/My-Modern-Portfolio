import Groq from 'groq-sdk'
import { SYSTEM_PROMPT } from './chatbotPrompt'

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

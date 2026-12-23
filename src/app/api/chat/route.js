import { NextResponse } from 'next/server'
import { generateChatReply } from '@/lib/groqChat'

export async function POST(request) {
  try {
    const body = await request.json().catch(() => ({}))
    const { messages } = body || {}

    if (!Array.isArray(messages) || messages.length === 0) {
      return NextResponse.json(
        { error: 'Messages array is required' },
        { status: 400 }
      )
    }

    const reply = await generateChatReply(
      messages,
      process.env.GROQ_API_KEY || process.env.VITE_GROQ_API_KEY
    )

    return NextResponse.json({ reply }, { status: 200 })
  } catch (error) {
    console.error('Groq API Error:', error)
    return NextResponse.json(
      { error: 'Failed to get AI response' },
      { status: 500 }
    )
  }
}

import { NextResponse } from 'next/server'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export async function POST(request) {
  try {
    const body = await request.json().catch(() => ({}))
    const name = String(body?.name || '').trim().slice(0, 120)
    const email = String(body?.email || '').trim().slice(0, 200)
    const subject = String(body?.subject || '').trim().slice(0, 200)
    const message = String(body?.message || '').trim().slice(0, 4000)

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: 'Please fill in all required fields.' },
        { status: 400 }
      )
    }

    if (!EMAIL_RE.test(email)) {
      return NextResponse.json(
        { error: 'Please enter a valid email address.' },
        { status: 400 }
      )
    }

    const serviceId = process.env.EMAILJS_SERVICE_ID
    const templateId = process.env.EMAILJS_TEMPLATE_ID
    const publicKey = process.env.EMAILJS_PUBLIC_KEY
    const privateKey = process.env.EMAILJS_PRIVATE_KEY

    if (!serviceId || !templateId || !publicKey || serviceId === 'your_service_id_here') {
      return NextResponse.json(
        { error: 'Contact form not configured. Email me directly at chysiratimmustakim@gmail.com' },
        { status: 500 }
      )
    }

    const payload = {
      service_id: serviceId,
      template_id: templateId,
      user_id: publicKey,
      ...(privateKey ? { accessToken: privateKey } : {}),
      template_params: {
        from_name: name,
        from_email: email,
        subject: subject || 'New Contact Form Message',
        message,
        reply_to: email,
      },
    }

    const res = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    })

    if (!res.ok) {
      const details = await res.text().catch(() => '')
      console.error('EmailJS API Error:', res.status, details)
      return NextResponse.json(
        { error: 'Failed to send. Please email me directly at chysiratimmustakim@gmail.com' },
        { status: 502 }
      )
    }

    return NextResponse.json({ ok: true }, { status: 200 })
  } catch (error) {
    console.error('Contact API Error:', error)
    return NextResponse.json(
      { error: 'Failed to send. Please email me directly at chysiratimmustakim@gmail.com' },
      { status: 500 }
    )
  }
}

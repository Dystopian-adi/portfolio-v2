import { NextResponse } from 'next/server'
import nodemailer from 'nodemailer'

const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c] as string))

export async function POST(request: Request) {
  try {
    const { name, email, message, website } = await request.json()
    if (website) return NextResponse.json({ success: true }) // honeypot: bots fill this field

    const valid =
      typeof name === 'string' && name.trim().length > 0 && name.length <= 100 &&
      typeof email === 'string' && email.length <= 200 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) &&
      typeof message === 'string' && message.trim().length >= 10 && message.length <= 5000
    if (!valid) return NextResponse.json({ success: false }, { status: 400 })

    if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS || !process.env.EMAIL_RECEIVER) {
      console.error('Contact form: missing EMAIL_* environment variables')
      return NextResponse.json({ success: false }, { status: 500 })
    }

    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: { user: process.env.EMAIL_USER, pass: process.env.EMAIL_PASS },
    })

    // Notify only the site owner; no auto-reply, so the form can't be used to send mail to arbitrary addresses.
    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: process.env.EMAIL_RECEIVER,
      replyTo: email,
      subject: `Portfolio contact: ${name.replace(/[\r\n]+/g, ' ').slice(0, 100)}`,
      html: `<p><strong>Name:</strong> ${esc(name)}</p><p><strong>Email:</strong> ${esc(email)}</p><p><strong>Message:</strong></p><p>${esc(message).replace(/\n/g, '<br>')}</p>`,
    })
    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Error sending email:', error)
    return NextResponse.json({ success: false }, { status: 500 })
  }
}

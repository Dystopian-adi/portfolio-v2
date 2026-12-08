import type { Metadata } from 'next'
import '../styles/globals.css'
import { site } from '@/lib/site'

export const metadata: Metadata = {
  title: {
    default: `${site.name} | ${site.headline}`,
    template: `%s | ${site.name}`,
  },
  description:
    'PHP and Laravel developer with 5+ years of experience building web applications, APIs, payment integrations, and WhatsApp notifications. Open to remote roles.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}

import type { Metadata } from 'next'
import './globals.css'
import Cursor from '@/components/cursor'

export const metadata: Metadata = {
  title: 'Portfolio — The Builder',
  description: 'Full-stack developer building practical, scalable digital solutions.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
        <Cursor />
        {children}
      </body>
    </html>
  )
}
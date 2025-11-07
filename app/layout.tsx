import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Temp Mail - Temporary Email Service',
  description: 'Free temporary email service to protect your privacy',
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

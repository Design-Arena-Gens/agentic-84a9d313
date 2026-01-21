import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Health Optimization Hub',
  description: 'Evidence-based health information for optimal living',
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

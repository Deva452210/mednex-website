import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'MedNex Laboratory & Diagnostic',
  description: 'Your Trusted Partner in Health and Diagnostics. Accurate, Reliable Blood Test Services in Madurai.',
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

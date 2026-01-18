import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Zealthy EMR & Patient Portal',
  description: 'Mini EMR and Patient Portal Application',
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

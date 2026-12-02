import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'IQ Test Platform - O‘zbekcha',
  description: 'IQ Test, Mantiqiy savollar, Matematika va Fizika - bepul, ro‘yxatdan o‘tmasdan',
  keywords: ['IQ test', 'mantiqiy savollar', 'matematika', 'fizika', 'o‘zbekcha test'],
  authors: [{ name: 'IQ Test Platform' }],
  robots: 'index, follow',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="uz">
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  )
}
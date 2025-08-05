import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'APC Gym Chatbot',
  description: 'AI-powered chatbot for APC Gym',
}

// Declare global particlesJS
declare global {
  interface Window {
    particlesJS: any
  }
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <script src="https://cdn.jsdelivr.net/particles.js/2.0.0/particles.min.js"></script>
      </head>
      <body className={inter.className}>{children}</body>
    </html>
  )
} 
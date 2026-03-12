import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'ShopZone — Deals, Electronics, Fashion & More',
  description: 'E-commerce Week 3 — NexaSecure Tech',
}

export default function RootLayout({children}:{children:React.ReactNode}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}

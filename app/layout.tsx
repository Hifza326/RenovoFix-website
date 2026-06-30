import type { Metadata } from 'next'
import { Poppins } from 'next/font/google'
import './globals.css'
import WhatsAppFloat from './components/WhatsAppFloat'
import PageAnimations from './components/PageAnimations'

const poppins = Poppins({
  variable: '--font-poppins',
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'RenovoFix | Home Maintenance UAE',
  description:
    'Professional home maintenance company in Dubai & UAE. AC servicing, plumbing, electrical, water tank cleaning, handyman, and annual maintenance contracts.',
  icons: {
    icon: { url: '/favicon.svg', type: 'image/svg+xml' },
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${poppins.variable} h-full antialiased`}>
      <body className="min-h-full">
        <PageAnimations />
        {children}
        <WhatsAppFloat />
      </body>
    </html>
  )
}

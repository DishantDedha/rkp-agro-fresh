import React from 'react'
import { Geist } from 'next/font/google'
import './globals.css'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

const geist = Geist({ subsets: ['latin'] })

export const metadata = {
  metadataBase: new URL('https://rkpagrofresh.com'),
  title: 'RKP Agro Fresh – Bulk Vegetable Supplier Mumbai & Delhi',
  description: 'RKP Agro Fresh supplies farm-fresh fruits and vegetables to Blinkit, Swiggy, Reliance, Star Bazaar and more. Operating from APMC Mumbai & Azadpur Mandi Delhi.',
  keywords: 'bulk vegetable supplier Mumbai, agro fresh wholesale, APMC market supplier, Blinkit vegetable supplier, quick commerce produce India',
  openGraph: {
    title: 'RKP Agro Fresh – Bulk Vegetable Supplier',
    description: 'Farm-fresh produce supplied to India\'s top retail & quick-commerce platforms.',
    url: 'https://rkpagrofresh.com',
    siteName: 'RKP Agro Fresh',
    images: [{ url: '/logo.png' }],
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={geist.className}>
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  )
}
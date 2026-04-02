'use client'

import { Toaster } from 'sonner'
import Navbar from '@/components/sections/navbar'
import Hero from '@/components/sections/hero'
import Services from '@/components/sections/services'
import Trust from '@/components/sections/trust'
import Pricing from '@/components/sections/pricing'
import Payment from '@/components/sections/payment'
import Testimonials from '@/components/sections/testimonials'
import Contact from '@/components/sections/contact'
import Footer from '@/components/sections/footer'
import WhatsAppButton from '@/components/whatsapp-button'

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <div className="section-divider" />
        <Services />
        <div className="section-divider" />
        <Trust />
        <div className="section-divider" />
        <Pricing />
        <div className="section-divider" />
        <Payment />
        <div className="section-divider" />
        <Testimonials />
        <div className="section-divider" />
        <Contact />
      </main>
      <Footer />
      <WhatsAppButton />
      <Toaster
        theme="dark"
        position="top-center"
        richColors
        toastOptions={{
          style: {
            background: 'rgba(10, 10, 20, 0.9)',
            border: '1px solid rgba(255, 255, 255, 0.08)',
            backdropFilter: 'blur(20px)',
          },
        }}
      />
    </div>
  )
}

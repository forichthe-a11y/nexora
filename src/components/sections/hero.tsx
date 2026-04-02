'use client'

import { ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'

export default function Hero() {
  const scrollTo = (id: string) => {
    const el = document.querySelector(id)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background grid */}
      <div className="absolute inset-0 bg-grid" />

      {/* Floating orbs */}
      <div className="hero-orb hero-orb-1" />
      <div className="hero-orb hero-orb-2" />
      <div className="hero-orb hero-orb-3" />

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-20">
        <h1
          className="text-4xl sm:text-5xl md:text-7xl font-bold leading-tight tracking-tight animate-fade-in-up"
          style={{ animationDelay: '0.1s', opacity: 0 }}
        >
          <span className="neon-text-cyan">Anything You Need.</span>
          <br />
          <span className="neon-text-gold">We Make It Happen.</span>
        </h1>

        <p
          className="mt-6 text-lg sm:text-xl text-white/50 max-w-2xl mx-auto animate-fade-in-up"
          style={{ animationDelay: '0.3s', opacity: 0 }}
        >
          From loans, property, vehicles, gold, agriculture, business, and digital services — everything legal, one platform.
        </p>

        <div
          className="mt-10 flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up"
          style={{ animationDelay: '0.5s', opacity: 0 }}
        >
          <Button
            onClick={() => scrollTo('#services')}
            className="neon-btn-cyan rounded-full px-8 py-6 text-base"
            size="lg"
          >
            Explore Services
            <ArrowRight className="size-5" />
          </Button>
          <Button
            onClick={() => scrollTo('#contact')}
            className="neon-btn-gold rounded-full px-8 py-6 text-base"
            size="lg"
          >
            Contact Us
          </Button>
        </div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#07070d] to-transparent" />
    </section>
  )
}

'use client'

import { ArrowRight } from 'lucide-react'

const footerLinks = [
  { label: 'Services', href: '#services' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Payment', href: '#payment' },
  { label: 'Contact', href: '#contact' },
]

export default function Footer() {
  const handleClick = (href: string) => {
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <footer className="mt-auto relative">
      {/* Neon divider */}
      <div className="h-px bg-gradient-to-r from-transparent via-[#00f0ff44] to-transparent" />

      <div className="glass py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-8">
            {/* Brand */}
            <div className="text-center sm:text-left">
              <h3 className="text-lg font-bold tracking-wider neon-text-cyan">
                NEXORA
              </h3>
              <p className="text-sm text-white/40 mt-1">
                The Global Services Nexus
              </p>
              <p className="text-xs text-white/30 mt-2 italic">
                &ldquo;Anything You Need. We Make It Happen.&rdquo;
              </p>
            </div>

            {/* Links */}
            <nav className="flex items-center gap-6">
              {footerLinks.map((link) => (
                <button
                  key={link.href}
                  onClick={() => handleClick(link.href)}
                  className="text-sm text-white/50 hover:text-[#00f0ff] transition-colors cursor-pointer bg-transparent border-none"
                >
                  {link.label}
                </button>
              ))}
            </nav>
          </div>

          {/* Copyright */}
          <div className="mt-10 pt-6 border-t border-white/5 text-center">
            <p className="text-xs text-white/25">
              © 2025 NEXORA. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}

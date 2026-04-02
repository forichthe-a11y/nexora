'use client'

import { useState } from 'react'
import { Menu, ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  Sheet,
  SheetTrigger,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from '@/components/ui/sheet'
const navLinks = [
  { label: 'Services', href: '#services' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Payment', href: '#payment' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)

  const handleNavClick = (href: string) => {
    setOpen(false)
    const el = document.querySelector(href)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <header className="fixed top-0 left-0 right-0 z-50 glass-strong">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="text-xl font-bold tracking-wider neon-text-cyan cursor-pointer bg-transparent border-none"
          >
            NEXORA
          </button>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => handleNavClick(link.href)}
                className="text-sm text-white/60 hover:text-[#00f0ff] transition-colors cursor-pointer bg-transparent border-none"
              >
                {link.label}
              </button>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center gap-2">
            <Button
              onClick={() => handleNavClick('#contact')}
              className="neon-btn-cyan rounded-full px-6"
              size="sm"
            >
              Get Started
              <ArrowRight className="size-4" />
            </Button>
          </div>

          {/* Mobile Menu */}
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="md:hidden text-white/70 hover:text-white">
                <Menu className="size-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="glass-strong border-none">
              <SheetHeader>
                <SheetTitle className="neon-text-cyan text-xl tracking-wider">
                  NEXORA
                </SheetTitle>
                <SheetDescription className="text-white/40">
                  The Global Services Nexus
                </SheetDescription>
              </SheetHeader>
              <nav className="flex flex-col gap-2 mt-6 px-4">
                {navLinks.map((link) => (
                  <button
                    key={link.href}
                    onClick={() => handleNavClick(link.href)}
                    className="text-left text-base text-white/70 hover:text-[#00f0ff] py-3 px-4 rounded-lg hover:bg-white/5 transition-all cursor-pointer bg-transparent border-none"
                  >
                    {link.label}
                  </button>
                ))}
                <Button
                  onClick={() => handleNavClick('#contact')}
                  className="neon-btn-cyan rounded-full mt-4"
                >
                  Get Started
                  <ArrowRight className="size-4" />
                </Button>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}

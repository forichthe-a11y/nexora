'use client'

import { useState, useEffect } from 'react'
import QRCode from 'qrcode'
import { Copy, Check, ScanLine, QrCode, ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import UPIScanner from '@/components/upi-scanner'

const upiAccounts = [
  {
    id: 'aaron',
    label: 'NEXORA Account',
    upiId: 'kotchadeaaron-1@okaxis',
    accent: '#00f0ff',
    accentBg: 'rgba(0, 240, 255, 0.04)',
    accentBorder: 'rgba(0, 240, 255, 0.12)',
    accentBorderLight: 'rgba(0, 240, 255, 0.1)',
    glow: 'rgba(0, 240, 255, 0.06)',
  },
  {
    id: 'deepanshu',
    label: 'Deepanshu Gaur',
    upiId: 'gaur-deepanshu@ptyes',
    accent: '#ffd700',
    accentBg: 'rgba(255, 215, 0, 0.04)',
    accentBorder: 'rgba(255, 215, 0, 0.12)',
    accentBorderLight: 'rgba(255, 215, 0, 0.1)',
    glow: 'rgba(255, 215, 0, 0.06)',
  },
]

export default function Payment() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [copiedId, setCopiedId] = useState<string | null>(null)
  const [showScanner, setShowScanner] = useState(false)
  const [qrDataUrls, setQrDataUrls] = useState<Record<string, string>>({})
  const active = upiAccounts[activeIndex]

  // Generate QR codes client-side on mount
  useEffect(() => {
    upiAccounts.forEach((acc) => {
      if (!qrDataUrls[acc.id]) {
        const upiLink = `upi://pay?pa=${encodeURIComponent(acc.upiId)}&cu=INR`
        QRCode.toDataURL(upiLink, {
          width: 256,
          margin: 2,
          errorCorrectionLevel: 'M',
          color: { dark: '#1a1a2e', light: '#ffffff' },
        }).then((url) => {
          setQrDataUrls((prev) => ({ ...prev, [acc.id]: url }))
        })
      }
    })
  }, [])

  const handleCopy = async (upiId: string) => {
    try {
      await navigator.clipboard.writeText(upiId)
      setCopiedId(upiId)
      toast.success('UPI ID copied!')
      setTimeout(() => setCopiedId(null), 2000)
    } catch {
      toast.error('Failed to copy')
    }
  }

  const goNext = () => setActiveIndex((i) => (i + 1) % upiAccounts.length)
  const goPrev = () => setActiveIndex((i) => (i - 1 + upiAccounts.length) % upiAccounts.length)

  return (
    <section id="payment" className="py-20 sm:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Title */}
        <div className="text-center mb-14">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white">
            Make a <span className="neon-text-cyan">Payment</span>
          </h2>
          <p className="mt-3 text-white/40 text-sm max-w-sm mx-auto">
            Scan the QR code or copy the UPI ID below to complete your payment.
          </p>
          <div className="mt-5 mx-auto w-20 h-[2px] rounded-full bg-gradient-to-r from-transparent via-[#00f0ff] to-transparent" />
        </div>

        <div className="max-w-sm mx-auto space-y-6">
          {/* Main Payment Card */}
          <div className="rounded-2xl p-6 sm:p-8 space-y-5 text-center"
            style={{
              background: 'linear-gradient(145deg, rgba(15,15,25,0.95), rgba(8,8,16,0.98))',
              border: `1px solid ${active.accentBorder}`,
              boxShadow: `0 0 40px ${active.glow}, 0 8px 32px rgba(0,0,0,0.4)`,
            }}
          >
            {/* Account Tab Switcher */}
            <div className="flex items-center justify-center gap-3">
              <button
                onClick={goPrev}
                className="w-7 h-7 rounded-full flex items-center justify-center bg-white/5 hover:bg-white/10 transition-colors border-none cursor-pointer"
                aria-label="Previous account"
              >
                <ChevronLeft className="w-4 h-4 text-white/40" />
              </button>

              <div className="flex gap-2">
                {upiAccounts.map((acc, i) => (
                  <button
                    key={acc.id}
                    onClick={() => setActiveIndex(i)}
                    className="px-3.5 py-1.5 rounded-full text-xs font-medium transition-all border-none cursor-pointer"
                    style={{
                      background: i === activeIndex ? acc.accentBg : 'rgba(255,255,255,0.03)',
                      color: i === activeIndex ? acc.accent : 'rgba(255,255,255,0.35)',
                      border: i === activeIndex ? `1px solid ${acc.accentBorderLight}` : '1px solid transparent',
                      boxShadow: i === activeIndex ? `0 0 12px ${acc.glow}` : 'none',
                    }}
                  >
                    {acc.label}
                  </button>
                ))}
              </div>

              <button
                onClick={goNext}
                className="w-7 h-7 rounded-full flex items-center justify-center bg-white/5 hover:bg-white/10 transition-colors border-none cursor-pointer"
                aria-label="Next account"
              >
                <ChevronRight className="w-4 h-4 text-white/40" />
              </button>
            </div>

            {/* Title */}
            <h3 className="text-lg font-semibold text-white tracking-wide">
              Pay to {active.label}
            </h3>

            {/* Real QR Code */}
            <div className="flex justify-center">
              <div className="w-56 h-56 sm:w-64 sm:h-64 bg-white rounded-2xl p-3"
                style={{ boxShadow: `0 0 30px ${active.glow}` }}
              >
                {qrDataUrls[active.id] ? (
                  <img
                    src={qrDataUrls[active.id]}
                    alt={`UPI QR Code - ${active.upiId}`}
                    width={224}
                    height={224}
                    className="w-full h-full rounded-xl"
                  />
                ) : (
                  <div className="w-full h-full rounded-xl bg-white/80 animate-pulse" />
                )}
              </div>
            </div>

            {/* UPI ID */}
            <div className="space-y-2">
              <p className="text-[11px] text-white/30 uppercase tracking-[0.15em] font-medium">
                UPI ID
              </p>
              <div className="flex items-center justify-center gap-2.5 rounded-xl px-4 py-3"
                style={{
                  background: active.accentBg,
                  border: `1px solid ${active.accentBorderLight}`,
                }}
              >
                <QrCode className="w-4 h-4 shrink-0" style={{ color: active.accent, opacity: 0.5 }} />
                <code className="text-sm font-mono tracking-wide" style={{ color: active.accent }}>
                  {active.upiId}
                </code>
                <button
                  onClick={() => handleCopy(active.upiId)}
                  className="shrink-0 p-1 rounded-lg transition-all cursor-pointer bg-transparent border-none"
                  style={{ background: copiedId === active.upiId ? 'rgba(0,255,136,0.1)' : 'rgba(255,255,255,0.05)' }}
                  aria-label={`Copy ${active.upiId}`}
                >
                  {copiedId === active.upiId ? (
                    <Check className="w-4 h-4 text-[#00ff88]" />
                  ) : (
                    <Copy className="w-4 h-4 text-white/40" />
                  )}
                </button>
              </div>
            </div>

            {/* Instruction */}
            <p className="text-xs text-white/25">
              Scan QR or copy UPI ID to pay
            </p>
          </div>

          {/* Scan a QR Code Button */}
          <button
            onClick={() => setShowScanner(true)}
            className="w-full flex items-center justify-between gap-3 rounded-2xl px-5 py-4 cursor-pointer transition-all group"
            style={{
              background: 'rgba(255, 215, 0, 0.03)',
              border: '1px solid rgba(255, 215, 0, 0.1)',
            }}
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center"
                style={{ background: 'rgba(255, 215, 0, 0.08)' }}
              >
                <ScanLine className="w-5 h-5 text-[#ffd700]" />
              </div>
              <div className="text-left">
                <p className="text-sm font-medium text-white/80 group-hover:text-white transition-colors">
                  Scan a UPI QR Code
                </p>
                <p className="text-[11px] text-white/30">
                  Scan any UPI QR to extract payment details
                </p>
              </div>
            </div>
            <ArrowRight className="w-4 h-4 text-white/20 group-hover:text-[#ffd700] group-hover:translate-x-0.5 transition-all" />
          </button>
        </div>
      </div>

      {/* UPI Scanner Modal */}
      {showScanner && (
        <UPIScanner
          onClose={() => setShowScanner(false)}
          onScanResult={() => {}}
        />
      )}
    </section>
  )
}

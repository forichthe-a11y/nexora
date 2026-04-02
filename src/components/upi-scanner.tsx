'use client'

import { useState, useEffect, useRef, useCallback } from 'react'
import {
  ScanLine, X, Camera, CheckCircle, AlertCircle,
  Copy, ExternalLink, RefreshCw, Shield,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { toast } from 'sonner'

interface ParsedUPI {
  upiId: string
  name: string
  amount: string
  note: string
  currency: string
  upiLink: string
}

function parseUPIString(data: string): ParsedUPI | null {
  try {
    if (data.startsWith('upi://')) {
      const url = new URL(data)
      const params = url.searchParams
      const upiId = params.get('pa') || ''
      const name = params.get('pn') || ''
      const amount = params.get('am') || ''
      const note = params.get('tn') || ''
      const currency = params.get('cu') || 'INR'
      if (upiId) return { upiId, name, amount, note, currency, upiLink: data }
    }
    if (data.includes('@') && !data.includes('://') && !data.includes('.')) {
      return {
        upiId: data.trim(), name: '', amount: '', note: '',
        currency: 'INR', upiLink: `upi://pay?pa=${encodeURIComponent(data.trim())}`,
      }
    }
    if (data.includes('pa=') || data.includes('upi')) {
      const match = data.match(/pa=([^&]+)/)
      if (match) {
        const nameMatch = data.match(/pn=([^&]+)/)
        const amountMatch = data.match(/am=([^&]+)/)
        const noteMatch = data.match(/tn=([^&]+)/)
        return {
          upiId: match[1],
          name: nameMatch ? decodeURIComponent(nameMatch[1]) : '',
          amount: amountMatch ? amountMatch[1] : '',
          note: noteMatch ? decodeURIComponent(noteMatch[1]) : '',
          currency: 'INR',
          upiLink: data.includes('upi://') ? data : '',
        }
      }
    }
    return null
  } catch {
    return null
  }
}

export default function UPIScanner({
  onClose,
  onScanResult,
}: {
  onClose: () => void
  onScanResult: (data: string) => void
}) {
  const [mode, setMode] = useState<'idle' | 'scanning' | 'result'>('idle')
  const [scannedData, setScannedData] = useState<string | null>(null)
  const [parsedUPI, setParsedUPI] = useState<ParsedUPI | null>(null)
  const [isNonUPI, setIsNonUPI] = useState(false)
  const [cameraError, setCameraError] = useState<string | null>(null)
  const [isStarting, setIsStarting] = useState(false)
  const scannerRef = useRef<HTMLDivElement>(null)
  const html5QrRef = useRef<unknown>(null)
  const hasScanned = useRef(false)

  const stopScanner = useCallback(async () => {
    try {
      const Html5Qrcode = (await import('html5-qrcode')).Html5Qrcode
      if (html5QrRef.current && html5QrRef.current instanceof Html5Qrcode) {
        const scanner = html5QrRef.current as { stop: () => Promise<void>; clear: () => Promise<void> }
        try { await scanner.stop() } catch { /* ignore */ }
        try { await scanner.clear() } catch { /* ignore */ }
      }
    } catch { /* ignore */ }
    html5QrRef.current = null
  }, [])

  const startScanner = useCallback(async () => {
    if (!scannerRef.current || isStarting) return
    setCameraError(null)
    setIsStarting(true)
    hasScanned.current = false

    try {
      const { Html5Qrcode } = await import('html5-qrcode')
      const scannerId = 'upi-scanner-' + Date.now()
      scannerRef.current.id = scannerId

      const scanner = new Html5Qrcode(scannerId)
      html5QrRef.current = scanner

      await scanner.start(
        { facingMode: 'environment' },
        { fps: 10, qrbox: { width: 240, height: 240 }, aspectRatio: 1.0 },
        (decodedText: string) => {
          if (!hasScanned.current) {
            hasScanned.current = true
            setScannedData(decodedText)
            const parsed = parseUPIString(decodedText)
            if (parsed) {
              setParsedUPI(parsed)
              setIsNonUPI(false)
              toast.success('UPI QR Code scanned!')
            } else {
              setParsedUPI(null)
              setIsNonUPI(true)
              toast.info('QR scanned — not a UPI payment code.')
            }
            onScanResult(decodedText)
            setMode('result')
            stopScanner()
          }
        },
        () => { /* QR not found in frame — expected */ }
      )
      setMode('scanning')
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err)
      if (msg.includes('NotAllowedError') || msg.includes('Permission')) {
        setCameraError('Camera permission denied. Please allow camera access.')
      } else if (msg.includes('NotFoundError')) {
        setCameraError('No camera found on this device.')
      } else if (msg.includes('NotReadableError')) {
        setCameraError('Camera is being used by another app.')
      } else {
        setCameraError('Could not start camera. Please try again.')
      }
      toast.error('Camera error')
    } finally {
      setIsStarting(false)
    }
  }, [onScanResult, stopScanner, isStarting])

  useEffect(() => { return () => { stopScanner() } }, [stopScanner])

  const handleReset = () => {
    setScannedData(null)
    setParsedUPI(null)
    setIsNonUPI(false)
    hasScanned.current = false
    setMode('idle')
    setTimeout(() => startScanner(), 100)
  }

  const handleCopy = async (text: string) => {
    try { await navigator.clipboard.writeText(text); toast.success('Copied!') }
    catch { toast.error('Copy failed') }
  }

  const handleOpenUPI = () => {
    if (parsedUPI?.upiLink) {
      window.open(parsedUPI.upiLink, '_blank')
    }
  }

  return (
    <div className="fixed inset-0 z-[60] flex items-end sm:items-center justify-center">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/85 backdrop-blur-md" onClick={onClose} />

      {/* Modal */}
      <div
        className="relative w-full max-w-md sm:rounded-2xl overflow-hidden z-10 flex flex-col sm:max-h-[90vh]"
        style={{
          background: 'linear-gradient(160deg, rgba(14,14,24,0.98), rgba(6,6,14,0.99))',
          borderTop: '1px solid rgba(255,255,255,0.06)',
          borderLeft: mode === 'scanning' ? 'none' : '1px solid rgba(255,255,255,0.06)',
          borderRight: mode === 'scanning' ? 'none' : '1px solid rgba(255,255,255,0.06)',
          borderBottom: 'none',
          maxHeight: '100vh',
        }}
      >
        {/* ===== SCANNING MODE — Full screen camera ===== */}
        {mode === 'scanning' && (
          <div className="relative w-full aspect-square max-h-[70vh] bg-black flex items-center justify-center overflow-hidden">
            <div ref={scannerRef} id="upi-scanner-container" className="w-full h-full" />

            {/* Scan overlay */}
            <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
              {/* Outer frame */}
              <div className="relative w-[260px] h-[260px] sm:w-[280px] sm:h-[280px]">
                {/* Corners */}
                <div className="absolute -top-[1px] -left-[1px] w-8 h-8 border-t-[2.5px] border-l-[2.5px] rounded-tl-lg" style={{ borderColor: '#00f0ff' }} />
                <div className="absolute -top-[1px] -right-[1px] w-8 h-8 border-t-[2.5px] border-r-[2.5px] rounded-tr-lg" style={{ borderColor: '#00f0ff' }} />
                <div className="absolute -bottom-[1px] -left-[1px] w-8 h-8 border-b-[2.5px] border-l-[2.5px] rounded-bl-lg" style={{ borderColor: '#00f0ff' }} />
                <div className="absolute -bottom-[1px] -right-[1px] w-8 h-8 border-b-[2.5px] border-r-[2.5px] rounded-br-lg" style={{ borderColor: '#00f0ff' }} />

                {/* Scan line */}
                <div
                  className="absolute left-3 right-3 h-[2px] rounded-full"
                  style={{
                    background: 'linear-gradient(90deg, transparent, #00f0ff, transparent)',
                    animation: 'scanLine 2.5s ease-in-out infinite',
                    boxShadow: '0 0 12px rgba(0,240,255,0.5)',
                  }}
                />
              </div>
            </div>

            {/* Top controls */}
            <div className="absolute top-0 left-0 right-0 p-4 flex items-center justify-between"
              style={{ background: 'linear-gradient(to bottom, rgba(0,0,0,0.7), transparent)' }}
            >
              <button onClick={onClose} className="w-10 h-10 rounded-full flex items-center justify-center bg-black/40 backdrop-blur-sm border-none cursor-pointer" aria-label="Close">
                <X className="w-5 h-5 text-white/80" />
              </button>
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/40 backdrop-blur-sm">
                <div className="w-2 h-2 rounded-full bg-[#00f0ff] animate-pulse" />
                <span className="text-xs text-white/70 font-medium">Scanning...</span>
              </div>
              <div className="w-10" />
            </div>

            {/* Bottom hint */}
            <div className="absolute bottom-0 left-0 right-0 p-6 text-center"
              style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.7), transparent)' }}
            >
              <p className="text-sm text-white/60">Point camera at a UPI QR code</p>
            </div>
          </div>
        )}

        {/* ===== HEADER (always visible except full-screen scanning) ===== */}
        {mode !== 'scanning' && (
          <div className="flex items-center justify-between px-5 py-4" style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
            <div className="flex items-center gap-2.5">
              {mode === 'result' && parsedUPI ? (
                <CheckCircle className="w-5 h-5 text-[#00ff88]" />
              ) : mode === 'result' && isNonUPI ? (
                <AlertCircle className="w-5 h-5 text-[#ffd700]" />
              ) : (
                <ScanLine className="w-5 h-5 text-[#00f0ff]" />
              )}
              <h3 className="text-base font-semibold text-white">
                {mode === 'result' && parsedUPI ? 'Payment Detected' : mode === 'result' && isNonUPI ? 'QR Scanned' : 'UPI Scanner'}
              </h3>
            </div>
            <button onClick={onClose} className="w-8 h-8 rounded-full flex items-center justify-center bg-white/5 hover:bg-white/10 transition-colors border-none cursor-pointer" aria-label="Close">
              <X className="w-4 h-4 text-white/50" />
            </button>
          </div>
        )}

        {/* ===== IDLE / ERROR STATE ===== */}
        {(mode === 'idle') && (
          <div className="p-6 space-y-5">
            {cameraError ? (
              <div className="text-center space-y-4 py-6">
                <div className="w-16 h-16 mx-auto rounded-2xl flex items-center justify-center" style={{ background: 'rgba(255,70,70,0.1)' }}>
                  <AlertCircle className="w-8 h-8 text-red-400" />
                </div>
                <div>
                  <p className="text-sm text-white/70 font-medium">Camera Error</p>
                  <p className="text-xs text-white/35 mt-1">{cameraError}</p>
                </div>
                <Button onClick={startScanner} className="neon-btn-cyan rounded-xl px-6 py-2.5 text-sm">
                  Try Again
                </Button>
              </div>
            ) : (
              <div className="text-center space-y-6 py-4">
                {/* Scanner illustration */}
                <div className="relative w-44 h-44 mx-auto">
                  <div className="absolute inset-0 rounded-2xl border border-white/5 bg-white/[0.02]" />
                  {/* Corners */}
                  <div className="absolute top-0 left-0 w-6 h-6 border-t-2 border-l-2 rounded-tl-lg" style={{ borderColor: 'rgba(0,240,255,0.4)' }} />
                  <div className="absolute top-0 right-0 w-6 h-6 border-t-2 border-r-2 rounded-tr-lg" style={{ borderColor: 'rgba(0,240,255,0.4)' }} />
                  <div className="absolute bottom-0 left-0 w-6 h-6 border-b-2 border-l-2 rounded-bl-lg" style={{ borderColor: 'rgba(0,240,255,0.4)' }} />
                  <div className="absolute bottom-0 right-0 w-6 h-6 border-b-2 border-r-2 rounded-br-lg" style={{ borderColor: 'rgba(0,240,255,0.4)' }} />
                  {/* Grid */}
                  <div className="absolute inset-3 opacity-[0.04]"
                    style={{ backgroundImage: 'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)', backgroundSize: '16px 16px' }}
                  />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Camera className="w-10 h-10 text-white/10" />
                  </div>
                </div>

                <div>
                  <p className="text-sm text-white/60 font-medium">Ready to Scan</p>
                  <p className="text-xs text-white/25 mt-1">
                    Open camera to scan any UPI QR code and extract payment details instantly.
                  </p>
                </div>
              </div>
            )}

            <Button
              onClick={startScanner}
              disabled={isStarting}
              className="w-full rounded-xl py-5 text-sm font-medium neon-btn-cyan"
            >
              {isStarting ? (
                <><RefreshCw className="w-4 h-4 mr-2 animate-spin" />Starting Camera...</>
              ) : (
                <><ScanLine className="w-4 h-4 mr-2" />Open Scanner</>
              )}
            </Button>
          </div>
        )}

        {/* ===== RESULT — UPI Detected ===== */}
        {mode === 'result' && parsedUPI && (
          <div className="p-5 space-y-4 animate-fade-in-up">
            {/* UPI ID — Main result */}
            <div className="rounded-xl p-4 space-y-1" style={{ background: 'rgba(0,240,255,0.04)', border: '1px solid rgba(0,240,255,0.1)' }}>
              <p className="text-[10px] text-[#00f0ff]/60 uppercase tracking-[0.12em] font-medium">UPI ID</p>
              <div className="flex items-center gap-2 mt-1">
                <code className="text-lg font-mono font-semibold text-[#00f0ff] flex-1 break-all">
                  {parsedUPI.upiId}
                </code>
                <button onClick={() => handleCopy(parsedUPI.upiId)} className="shrink-0 w-9 h-9 rounded-lg flex items-center justify-center hover:bg-white/5 transition-colors bg-transparent border-none cursor-pointer" aria-label="Copy UPI ID">
                  <Copy className="w-4 h-4 text-white/40" />
                </button>
              </div>
            </div>

            {/* Details grid */}
            <div className="grid grid-cols-2 gap-3">
              {parsedUPI.name && (
                <div className="rounded-xl p-3" style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)' }}>
                  <p className="text-[10px] text-white/25 uppercase tracking-[0.1em]">Payee</p>
                  <p className="text-sm text-white/70 mt-0.5 truncate">{parsedUPI.name}</p>
                </div>
              )}
              {parsedUPI.amount && (
                <div className="rounded-xl p-3" style={{ background: 'rgba(0,255,136,0.03)', border: '1px solid rgba(0,255,136,0.08)' }}>
                  <p className="text-[10px] text-[#00ff88]/50 uppercase tracking-[0.1em]">Amount</p>
                  <p className="text-lg font-semibold text-[#00ff88] mt-0.5">₹{parsedUPI.amount}</p>
                </div>
              )}
              {parsedUPI.note && (
                <div className="rounded-xl p-3 col-span-2" style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)' }}>
                  <p className="text-[10px] text-white/25 uppercase tracking-[0.1em]">Transaction Note</p>
                  <p className="text-sm text-white/60 mt-0.5">{parsedUPI.note}</p>
                </div>
              )}
            </div>

            {/* Actions */}
            <div className="flex gap-2.5 pt-1">
              <Button onClick={handleReset} variant="outline" className="flex-1 rounded-xl py-4 border-white/10 text-white/60 hover:text-white hover:bg-white/5">
                <ScanLine className="w-4 h-4 mr-2" />Scan Again
              </Button>
              {parsedUPI.upiLink && (
                <Button onClick={handleOpenUPI} className="flex-1 rounded-xl py-4 neon-btn-cyan">
                  <ExternalLink className="w-4 h-4 mr-2" />Open UPI
                </Button>
              )}
            </div>

            {/* Security note */}
            <div className="flex items-center justify-center gap-1.5 pt-1">
              <Shield className="w-3 h-3 text-white/15" />
              <p className="text-[10px] text-white/15">Scanned data stays on your device</p>
            </div>
          </div>
        )}

        {/* ===== RESULT — Non-UPI ===== */}
        {mode === 'result' && isNonUPI && scannedData && (
          <div className="p-5 space-y-4 animate-fade-in-up">
            <div className="rounded-xl p-4" style={{ background: 'rgba(255,215,0,0.04)', border: '1px solid rgba(255,215,0,0.1)' }}>
              <p className="text-[10px] text-[#ffd700]/50 uppercase tracking-[0.12em] font-medium">Scanned Data</p>
              <p className="text-sm text-white/60 mt-1 break-all leading-relaxed">{scannedData}</p>
            </div>

            <div className="rounded-xl p-3 text-center" style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)' }}>
              <p className="text-xs text-white/30">This QR code does not contain UPI payment details.</p>
            </div>

            <div className="flex gap-2.5">
              <Button onClick={handleReset} variant="outline" className="flex-1 rounded-xl py-4 border-white/10 text-white/60 hover:text-white hover:bg-white/5">
                <ScanLine className="w-4 h-4 mr-2" />Scan Again
              </Button>
              <Button onClick={() => handleCopy(scannedData)} className="flex-1 rounded-xl py-4 neon-btn-gold">
                <Copy className="w-4 h-4 mr-2" />Copy Data
              </Button>
            </div>
          </div>
        )}
      </div>

      {/* Scan line animation */}
      <style>{`
        @keyframes scanLine {
          0% { top: 8px; opacity: 0; }
          10% { opacity: 1; }
          90% { opacity: 1; }
          100% { top: calc(100% - 10px); opacity: 0; }
        }
      `}</style>
    </div>
  )
}

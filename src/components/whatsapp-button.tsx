'use client'

import { MessageCircle } from 'lucide-react'

export default function WhatsAppButton() {
  const handleClick = () => {
    window.open(
      'https://wa.me/918698387604?text=Hi%20NEXORA%2C%20I%20need%20help%20with...',
      '_blank',
      'noopener,noreferrer'
    )
  }

  return (
    <button
      onClick={handleClick}
      className="whatsapp-float"
      aria-label="Chat on WhatsApp"
    >
      <MessageCircle className="text-white" size={28} />
    </button>
  )
}

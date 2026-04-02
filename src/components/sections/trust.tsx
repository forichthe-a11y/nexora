'use client'

import { useEffect, useRef, useState } from 'react'
import { Layers, CheckCircle, Zap, MapPin } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'

const stats = [
  {
    icon: Layers,
    value: '1000+',
    label: 'Services',
    description: 'Comprehensive service offerings across 13 categories',
    color: '#00f0ff',
  },
  {
    icon: CheckCircle,
    value: 'Verified',
    label: 'Network',
    description: 'Every service provider verified and vetted thoroughly',
    color: '#00ff88',
  },
  {
    icon: Zap,
    value: 'Fast',
    label: 'Execution',
    description: 'Same-day delivery available for premium clients',
    color: '#ffd700',
  },
  {
    icon: MapPin,
    value: 'Pan India',
    label: 'Reach',
    description: 'Pan India + Global coverage for all your needs',
    color: '#b400ff',
  },
]

export default function Trust() {
  const containerRef = useRef<HTMLDivElement>(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.3 }
    )

    const el = containerRef.current
    if (el) observer.observe(el)
    return () => {
      if (el) observer.unobserve(el)
    }
  }, [])

  return (
    <section ref={containerRef} className="py-20 sm:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {stats.map((stat, index) => {
            const Icon = stat.icon
            return (
              <Card
                key={stat.label}
                className={`glass border-white/5 transition-all duration-700 ${
                  isVisible
                    ? 'opacity-100 translate-y-0'
                    : 'opacity-0 translate-y-8'
                }`}
                style={{ transitionDelay: `${index * 150}ms` }}
              >
                <CardContent className="p-6 flex flex-col items-center text-center gap-4">
                  <div
                    className="w-14 h-14 rounded-xl flex items-center justify-center"
                    style={{
                      background: `${stat.color}10`,
                      border: `1px solid ${stat.color}25`,
                    }}
                  >
                    <Icon className="size-7" style={{ color: stat.color }} />
                  </div>
                  <div>
                    <div
                      className="counter-number text-2xl sm:text-3xl font-bold"
                      style={{ color: stat.color }}
                    >
                      {stat.value}
                    </div>
                    <div className="text-white/70 font-medium mt-1">{stat.label}</div>
                  </div>
                  <p className="text-sm text-white/40">{stat.description}</p>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}

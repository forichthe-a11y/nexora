'use client'

import { useState } from 'react'
import {
  Landmark,
  Building2,
  Shield,
  Home,
  Car,
  Gem,
  Boxes,
  Briefcase,
  Monitor,
  Users,
  Truck,
  Lightbulb,
  Globe,
  Sprout,
  ChevronDown,
  Check,
} from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'

const services = [
  {
    icon: Landmark,
    title: 'Loans & Credit',
    description: 'Personal and business loan solutions with competitive rates.',
    subs: ['Personal Loan', 'Business Loan', 'Home Loan', 'Credit Card', 'Loan Transfer'],
    color: '#00f0ff',
  },
  {
    icon: Building2,
    title: 'Banking & Finance',
    description: 'Complete banking and wealth management services.',
    subs: ['Account Opening', 'FD/RD', 'Mutual Funds', 'Tax Planning', 'Wealth Management'],
    color: '#00f0ff',
  },
  {
    icon: Shield,
    title: 'Insurance',
    description: 'Comprehensive insurance coverage for life, health, and more.',
    subs: ['Life Insurance', 'Health Insurance', 'Vehicle Insurance', 'Term Plans', 'Business Insurance'],
    color: '#00f0ff',
  },
  {
    icon: Home,
    title: 'Property & Real Estate',
    description: 'End-to-end property services from purchase to legal documentation.',
    subs: ['Buy/Sell Property', 'Rental Services', 'Legal Documentation', 'Valuation', 'RERA Assistance'],
    color: '#ffd700',
  },
  {
    icon: Car,
    title: 'Vehicles & Transport',
    description: 'Complete vehicle purchase, registration, and financing.',
    subs: ['New Vehicle Purchase', 'Used Vehicle', 'Insurance', 'Registration', 'Loan on Vehicle'],
    color: '#ffd700',
  },
  {
    icon: Gem,
    title: 'Gold, Silver & Assets',
    description: 'Gold loans, digital gold, and asset management services.',
    subs: ['Gold Loan', 'Digital Gold', 'Silver Purchase', 'Asset Valuation', 'Locker Services'],
    color: '#ffd700',
  },
  {
    icon: Boxes,
    title: 'Materials & Resources',
    description: 'Construction materials and industrial supplies sourcing.',
    subs: ['Construction Materials', 'Water Supply', 'Wood & Timber', 'Steel & Hardware', 'Sand & Aggregates'],
    color: '#b400ff',
  },
  {
    icon: Briefcase,
    title: 'Business & Legal',
    description: 'Legal compliance, registration, and business services.',
    subs: ['Company Registration', 'GST Filing', 'Trademark', 'Compliance', 'Contracts & Agreements'],
    color: '#b400ff',
  },
  {
    icon: Monitor,
    title: 'Digital & Tech',
    description: 'Web, app, marketing, and cybersecurity solutions.',
    subs: ['Website Development', 'App Development', 'Digital Marketing', 'Cyber Security', 'Cloud Services'],
    color: '#b400ff',
  },
  {
    icon: Users,
    title: 'Hiring & Workforce',
    description: 'End-to-end recruitment and workforce management.',
    subs: ['Recruitment', 'Staffing', 'Payroll', 'Training', 'Background Verification'],
    color: '#00ff88',
  },
  {
    icon: Truck,
    title: 'Operations & Logistics',
    description: 'Warehousing, transportation, and supply chain management.',
    subs: ['Warehousing', 'Transportation', 'Supply Chain', 'Inventory', 'Last Mile Delivery'],
    color: '#00ff88',
  },
  {
    icon: Lightbulb,
    title: 'Consulting & Strategy',
    description: 'Expert business consulting and financial advisory.',
    subs: ['Business Consulting', 'Financial Advisory', 'Market Research', 'Strategy Planning', 'Risk Management'],
    color: '#00ff88',
  },
  {
    icon: Globe,
    title: 'Global & Lifestyle',
    description: 'International services and luxury lifestyle management.',
    subs: ['Visa Assistance', 'Travel Services', 'International Trade', 'Luxury Services', 'Concierge'],
    color: '#ff0080',
  },
  {
    icon: Sprout,
    title: 'Agriculture & Farming',
    description: 'End-to-end agricultural solutions from seeds to market.',
    subs: ['Seeds & Fertilizers', 'Farm Equipment & Machinery', 'Soil Testing & Analysis', 'Irrigation Solutions', 'Crop Consulting & Advisory', 'Organic & Natural Farming', 'Agricultural Loans & Insurance', 'Cold Storage & Warehousing', 'Agricultural Land & Leasing', 'Government Scheme Assistance'],
    color: '#4ade80',
  },
]

export default function Services() {
  const [expandedCards, setExpandedCards] = useState<string[]>([])

  const toggleCard = (title: string) => {
    setExpandedCards((prev) =>
      prev.includes(title) ? prev.filter((t) => t !== title) : [...prev, title]
    )
  }

  return (
    <section id="services" className="py-20 sm:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Title */}
        <div className="text-center mb-16">
          <Badge variant="outline" className="neon-border-cyan text-[#00f0ff] mb-4 border-[#00f0ff55]">
            Services
          </Badge>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white">
            Our Service <span className="neon-text-cyan">Ecosystem</span>
          </h2>
          <div className="mt-4 mx-auto w-24 h-1 rounded-full bg-gradient-to-r from-[#00f0ff] to-[#b400ff]" />
          <p className="mt-4 text-white/50 max-w-2xl mx-auto">
            14 comprehensive service categories covering every aspect of your personal and business needs.
          </p>
        </div>

        {/* Service Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {services.map((service) => {
            const Icon = service.icon
            const isExpanded = expandedCards.includes(service.title)

            return (
              <Card
                key={service.title}
                className="service-card glass cursor-pointer border-white/5 hover:border-white/10"
                onClick={() => toggleCard(service.title)}
              >
                <CardHeader className="pb-0">
                  <div className="flex items-center gap-3">
                    <div
                      className="w-10 h-10 rounded-lg flex items-center justify-center"
                      style={{
                        background: `${service.color}15`,
                        border: `1px solid ${service.color}30`,
                      }}
                    >
                      <Icon className="size-5" style={{ color: service.color }} />
                    </div>
                    <div className="flex-1">
                      <CardTitle className="text-base text-white/90">{service.title}</CardTitle>
                    </div>
                    <ChevronDown
                      className={`size-4 text-white/30 transition-transform duration-300 ${
                        isExpanded ? 'rotate-180' : ''
                      }`}
                    />
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-white/40 mb-2">{service.description}</p>
                  <div
                    className={`overflow-hidden transition-all duration-300 ${
                      isExpanded ? 'max-h-60 opacity-100 mt-3' : 'max-h-0 opacity-0'
                    }`}
                  >
                    <div className="space-y-2">
                      {service.subs.map((sub) => (
                        <div key={sub} className="flex items-center gap-2 text-sm text-white/60">
                          <Check className="size-3 shrink-0" style={{ color: service.color }} />
                          {sub}
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}

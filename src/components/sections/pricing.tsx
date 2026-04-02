'use client'

import { ArrowRight, Check } from 'lucide-react'
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'

const plans = [
  {
    name: 'Basic',
    price: '₹299',
    description: 'Perfect for individuals getting started.',
    features: ['Lead Generation', '5 Service Categories', 'Email Support', '7-day Delivery'],
    popular: false,
    btnStyle: 'neon-btn-cyan',
  },
  {
    name: 'Standard',
    price: '₹799',
    description: 'For growing businesses and professionals.',
    features: [
      'All Basic Features',
      '10 Service Categories',
      'Priority Support',
      '3-day Delivery',
      'Dedicated Manager',
    ],
    popular: false,
    btnStyle: 'neon-btn-cyan',
  },
  {
    name: 'Premium',
    price: '₹1,999',
    description: 'Full access to everything we offer.',
    features: [
      'All Standard Features',
      'All 13 Categories',
      '24/7 Support',
      'Same-day Delivery',
      'Custom Solutions',
    ],
    popular: true,
    btnStyle: 'neon-btn-gold',
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    description: 'Tailored solutions for large organizations.',
    features: [
      'Everything Unlimited',
      'Dedicated Team',
      'SLA Guarantee',
      'Global Access',
    ],
    popular: false,
    btnStyle: 'neon-btn-cyan',
  },
]

export default function Pricing() {
  const scrollTo = (id: string) => {
    const el = document.querySelector(id)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="pricing" className="py-20 sm:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Title */}
        <div className="text-center mb-16">
          <Badge variant="outline" className="neon-border-cyan text-[#00f0ff] mb-4 border-[#00f0ff55]">
            Pricing
          </Badge>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white">
            Simple, <span className="neon-text-cyan">Transparent</span> Pricing
          </h2>
          <div className="mt-4 mx-auto w-24 h-1 rounded-full bg-gradient-to-r from-[#00f0ff] to-[#ffd700]" />
          <p className="mt-4 text-white/50 max-w-2xl mx-auto">
            Choose the plan that fits your needs. No hidden fees, no surprises.
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {plans.map((plan) => (
            <Card
              key={plan.name}
              className={`glass relative flex flex-col ${
                plan.popular ? 'pricing-popular' : 'border-white/5'
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 z-10">
                  <Badge className="bg-gradient-to-r from-[#00f0ff] to-[#ffd700] text-black font-semibold border-none px-4">
                    POPULAR
                  </Badge>
                </div>
              )}

              <CardHeader className="text-center pb-2">
                <CardTitle className="text-lg text-white/80 font-medium">{plan.name}</CardTitle>
                <div className="mt-2">
                  <span className={`text-3xl sm:text-4xl font-bold ${plan.popular ? 'neon-text-gold' : 'neon-text-cyan'}`}>
                    {plan.price}
                  </span>
                  {plan.price !== 'Custom' && (
                    <span className="text-white/30 text-sm ml-1">/month</span>
                  )}
                </div>
                <p className="text-sm text-white/40 mt-2">{plan.description}</p>
              </CardHeader>

              <CardContent className="flex-1 pt-0">
                <div className="space-y-3">
                  {plan.features.map((feature) => (
                    <div key={feature} className="flex items-start gap-3 text-sm">
                      <Check className="size-4 shrink-0 mt-0.5 text-[#00f0ff]" />
                      <span className="text-white/60">{feature}</span>
                    </div>
                  ))}
                </div>
              </CardContent>

              <CardFooter className="pt-0">
                <Button
                  onClick={() => scrollTo('#contact')}
                  className={`w-full rounded-full ${plan.btnStyle}`}
                >
                  Get Started
                  <ArrowRight className="size-4" />
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}

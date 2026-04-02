'use client'

import { Star, Quote } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'

const testimonials = [
  {
    name: 'Rajesh K.',
    role: 'Business Owner',
    quote: 'Aaron Global helped me secure a business loan in just 2 days. Incredible service!',
    rating: 5,
  },
  {
    name: 'Priya M.',
    role: 'IT Professional',
    quote: 'Got my entire legal documentation done without stepping out of my home.',
    rating: 5,
  },
  {
    name: 'Amit S.',
    role: 'Real Estate Developer',
    quote: 'Their property and real estate services are top-notch. Highly recommended.',
    rating: 5,
  },
  {
    name: 'Sneha R.',
    role: 'Startup Founder',
    quote: 'From company registration to GST filing — they handled everything.',
    rating: 5,
  },
  {
    name: 'Vikram P.',
    role: 'NRI',
    quote: 'Being overseas, I needed someone trustworthy. Aaron Global delivered beyond expectations.',
    rating: 5,
  },
  {
    name: 'Deepa T.',
    role: 'Doctor',
    quote: 'Gold loan and asset management made so simple. Thank you, team!',
    rating: 4,
  },
]

export default function Testimonials() {
  return (
    <section className="py-20 sm:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Title */}
        <div className="text-center mb-16">
          <Badge variant="outline" className="neon-border-cyan text-[#00f0ff] mb-4 border-[#00f0ff55]">
            Testimonials
          </Badge>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white">
            What Our <span className="neon-text-cyan">Clients</span> Say
          </h2>
          <div className="mt-4 mx-auto w-24 h-1 rounded-full bg-gradient-to-r from-[#00f0ff] to-[#b400ff]" />
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 max-h-[700px] overflow-y-auto pr-2">
          {testimonials.map((testimonial, index) => (
            <Card
              key={index}
              className="glass border-white/5 hover:border-white/10 transition-colors"
            >
              <CardContent className="p-6 flex flex-col gap-4">
                {/* Quote icon */}
                <Quote className="size-6 text-[#00f0ff] opacity-30" />

                {/* Stars */}
                <div className="flex gap-1">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className={`size-4 ${
                        i < testimonial.rating
                          ? 'text-[#ffd700] fill-[#ffd700]'
                          : 'text-white/10'
                      }`}
                    />
                  ))}
                </div>

                {/* Quote text */}
                <p className="text-white/60 text-sm leading-relaxed flex-1">
                  &ldquo;{testimonial.quote}&rdquo;
                </p>

                {/* Author */}
                <div className="flex items-center gap-3 pt-2 border-t border-white/5">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#00f0ff33] to-[#b400ff33] flex items-center justify-center border border-white/10">
                    <span className="text-sm font-semibold text-[#00f0ff]">
                      {testimonial.name.charAt(0)}
                    </span>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-white/80">{testimonial.name}</p>
                    <p className="text-xs text-white/40">{testimonial.role}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}

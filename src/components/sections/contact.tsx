'use client'

import { useState } from 'react'
import { Loader2, Send, Instagram, MessageCircle, User } from 'lucide-react'
import { toast } from 'sonner'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'

const categories = [
  'Loans & Credit',
  'Banking & Finance',
  'Insurance',
  'Property & Real Estate',
  'Vehicles & Transport',
  'Gold, Silver & Assets',
  'Materials & Resources',
  'Business & Legal',
  'Digital & Tech',
  'Hiring & Workforce',
  'Operations & Logistics',
  'Consulting & Strategy',
  'Global & Lifestyle',
  'Agriculture & Farming',
]

const team = [
  {
    name: 'Deepanshu Gaur',
    instagram: 'deepanshu_rajput._7',
    role: 'Co-Founder',
    color: '#ffd700',
    initials: 'DG',
  },
  {
    name: 'Aaron Kotchade',
    instagram: 'aaron_kotchade_',
    role: 'Co-Founder',
    color: '#00f0ff',
    initials: 'AK',
  },
]

export default function Contact() {
  const [loading, setLoading] = useState(false)
  const [form, setForm] = useState({
    name: '',
    phone: '',
    category: '',
    service: '',
  })

  const handleChange = (field: string, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.name || !form.phone || !form.category || !form.service) {
      toast.error('Please fill in all fields.')
      return
    }
    setLoading(true)
    // Simulate a brief loading state for UX
    setTimeout(() => {
      toast.success('Thank you! We will get back to you soon.')
      setForm({ name: '', phone: '', category: '', service: '' })
      setLoading(false)
    }, 600)
  }

  return (
    <section id="contact" className="py-20 sm:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Title */}
        <div className="text-center mb-16">
          <Badge variant="outline" className="neon-border-cyan text-[#00f0ff] mb-4 border-[#00f0ff55]">
            Contact
          </Badge>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white">
            Get In <span className="neon-text-cyan">Touch</span>
          </h2>
          <div className="mt-4 mx-auto w-24 h-1 rounded-full bg-gradient-to-r from-[#00f0ff] to-[#ffd700]" />
          <p className="mt-4 text-white/50 max-w-2xl mx-auto">
            Tell us what you need and we&apos;ll connect you with the right service.
          </p>
        </div>

        {/* Team / Social Media Cards */}
        <div className="grid sm:grid-cols-2 gap-4 max-w-2xl mx-auto mb-12">
          {team.map((member) => (
            <div
              key={member.name}
              className="rounded-2xl p-5 flex items-center gap-4 transition-all hover:translate-y-[-2px]"
              style={{
                background: 'linear-gradient(145deg, rgba(15,15,25,0.9), rgba(8,8,16,0.95))',
                border: `1px solid ${member.color}15`,
                boxShadow: `0 4px 20px ${member.color}08`,
              }}
            >
              {/* Avatar */}
              <div
                className="w-14 h-14 rounded-xl flex items-center justify-center shrink-0"
                style={{
                  background: `linear-gradient(135deg, ${member.color}18, ${member.color}08)`,
                  border: `1px solid ${member.color}25`,
                }}
              >
                <span className="text-base font-bold" style={{ color: member.color }}>
                  {member.initials}
                </span>
              </div>

              {/* Info */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <h4 className="text-sm font-semibold text-white truncate">{member.name}</h4>
                  <span className="text-[10px] px-1.5 py-0.5 rounded-full font-medium" style={{ background: `${member.color}15`, color: member.color, border: `1px solid ${member.color}20` }}>
                    {member.role}
                  </span>
                </div>

                {/* Instagram */}
                <a
                  href={`https://instagram.com/${member.instagram}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 mt-2 group"
                >
                  <Instagram className="w-4 h-4 shrink-0 transition-colors" style={{ color: `${member.color}99` }} />
                  <span className="text-xs truncate group-hover:underline" style={{ color: `${member.color}bb` }}>
                    @{member.instagram}
                  </span>
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Contact Form */}
        <div className="max-w-lg mx-auto">
          <Card className="glass border-white/5 neon-border-cyan">
            <CardContent className="p-6 sm:p-8">
              <form onSubmit={handleSubmit} className="space-y-5">
                {/* Name */}
                <div className="space-y-2">
                  <Label htmlFor="name" className="text-white/70">Name</Label>
                  <Input
                    id="name"
                    placeholder="Your full name"
                    value={form.name}
                    onChange={(e) => handleChange('name', e.target.value)}
                    className="bg-white/5 border-white/10 text-white placeholder:text-white/30 focus-visible:border-[#00f0ff] focus-visible:ring-[#00f0ff]/20"
                  />
                </div>

                {/* Phone */}
                <div className="space-y-2">
                  <Label htmlFor="phone" className="text-white/70">Phone</Label>
                  <Input
                    id="phone"
                    type="tel"
                    placeholder="+91 XXXXX XXXXX"
                    value={form.phone}
                    onChange={(e) => handleChange('phone', e.target.value)}
                    className="bg-white/5 border-white/10 text-white placeholder:text-white/30 focus-visible:border-[#00f0ff] focus-visible:ring-[#00f0ff]/20"
                  />
                </div>

                {/* Category */}
                <div className="space-y-2">
                  <Label className="text-white/70">Category</Label>
                  <Select value={form.category} onValueChange={(v) => handleChange('category', v)}>
                    <SelectTrigger className="w-full bg-white/5 border-white/10 text-white/70">
                      <SelectValue placeholder="Select a service category" />
                    </SelectTrigger>
                    <SelectContent>
                      {categories.map((cat) => (
                        <SelectItem key={cat} value={cat} className="text-white/80">{cat}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Service Needed */}
                <div className="space-y-2">
                  <Label htmlFor="service" className="text-white/70">Service Needed</Label>
                  <Textarea
                    id="service"
                    placeholder="Describe the service you need..."
                    value={form.service}
                    onChange={(e) => handleChange('service', e.target.value)}
                    className="bg-white/5 border-white/10 text-white placeholder:text-white/30 focus-visible:border-[#00f0ff] focus-visible:ring-[#00f0ff]/20 min-h-[100px]"
                  />
                </div>

                {/* Submit */}
                <Button
                  type="submit"
                  disabled={loading}
                  className="neon-btn-cyan w-full rounded-full py-6 text-base"
                  size="lg"
                >
                  {loading ? (
                    <><Loader2 className="size-4 animate-spin" /> Submitting...</>
                  ) : (
                    <><Send className="size-4" /> Submit Inquiry</>
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}

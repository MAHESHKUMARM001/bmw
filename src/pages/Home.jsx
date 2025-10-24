import React from 'react'
import HeroSection from '../components/HeroSection'
import CarSlider from '../components/CarSlider'
import ParallaxCard from '../components/ParallaxCard'
import FeatureCard from '../components/FeatureCard'
import TestimonialCard from '../components/TestimonialCard'
import TestimonialsSlider from '../components/TestimonialsSlider'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'

export default function Home() {
  return (
    <div>
      <HeroSection />

      <CarSlider />

      <section className="container py-16">
        <motion.h2 initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-3xl font-semibold">Our Masterpieces</motion.h2>
        <p className="text-white/70 mt-2">Every BMW is a symbol of precision and power.</p>
        <div className="mt-8 grid md:grid-cols-3 gap-6">
          <ParallaxCard image="https://images.unsplash.com/photo-1619767886558-efdc259cde1e?q=80&w=1600&auto=format&fit=crop" title="BMW i8" text="Hybrid power meets futuristic design." />
          <ParallaxCard image="https://images.unsplash.com/photo-1617814077454-9f5c52498370?q=80&w=1600&auto=format&fit=crop" title="BMW M4" text="Race-bred performance for the streets." />
          <ParallaxCard image="https://images.unsplash.com/photo-1675253209897-7b5e3bc0df95?q=80&w=1600&auto=format&fit=crop" title="BMW X7" text="Redefining luxury in motion." />
        </div>
      </section>

      <section className="py-16 bg-gradient-to-r from-[#0C0C0C] to-[#0A0A0A]">
        <div className="container grid md:grid-cols-2 gap-10 items-center">
          <div className="relative rounded-xl overflow-hidden">
            <img src="https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?q=80&w=1600&auto=format&fit=crop" alt="Dashboard" className="w-full h-full object-cover" />
            <video className="absolute bottom-2 right-2 w-40 rounded-md border border-white/10" muted autoPlay loop playsInline src="https://cdn.coverr.co/videos/coverr-gps-navigation-system-6590/1080p.mp4" />
          </div>
          <div className="space-y-4">
            <FeatureCard type="assistant" title="Connected Drive System" />
            <FeatureCard type="bolt" title="AI Voice Assistant" />
            <FeatureCard type="light" title="Laser Headlights" />
            <FeatureCard type="gesture" title="Gesture Control" />
          </div>
        </div>
      </section>

      <section className="container py-16">
        <motion.h2 initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-3xl font-semibold">Innovation at Its Core</motion.h2>
        <p className="text-white/70 mt-2 max-w-3xl">From electric powertrains to AI-assisted driving, BMW leads the future of intelligent mobility.</p>
        <div className="mt-8 grid md:grid-cols-3 gap-6">
          {[
            { title: 'Electric Mobility', icon: '⚡', text: 'Efficient, powerful, and sustainable.' },
            { title: 'Autonomous Driving', icon: '🛰️', text: 'Next-gen driving assistance.' },
            { title: 'Sustainability Vision', icon: '🌿', text: 'Responsibility in every detail.' }
          ].map((card, i) => (
            <motion.div key={i} whileHover={{ scale: 1.03 }} className="p-6 bg-white/5 border border-white/10 rounded-xl">
              <div className="text-3xl">{card.icon}</div>
              <div className="mt-3 text-xl font-semibold">{card.title}</div>
              <p className="text-white/70 mt-1">{card.text}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="py-16 bg-gradient-to-r from-[#0C0C0C] to-[#0A0A0A]">
        <div className="container">
          <motion.h2 initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-3xl font-semibold">Hear from BMW Owners</motion.h2>
          <TestimonialsSlider />
        </div>
      </section>

      <section className="relative">
        <img src="https://images.unsplash.com/photo-1675253209897-7b5e3bc0df95?q=80&w=1600&auto=format&fit=crop" alt="BMW X7" className="w-full h-[60vh] object-cover" />
        <div className="absolute inset-0 bg-black/50" />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-semibold">Your BMW Journey Begins Here.</div>
            <div className="mt-6 flex items-center justify-center gap-4">
              <Link to="/models" className="px-6 py-3 bg-bmw-blue rounded-md hover:shadow-glow transition">Explore Models</Link>
              <Link to="/contact" className="px-6 py-3 border border-white/20 rounded-md hover:border-bmw-blue hover:text-bmw-blue transition">Contact Us</Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

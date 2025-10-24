import React from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'

export default function HeroSection() {
  return (
    <section className="relative min-h-[92vh] flex items-center">
      <div className="absolute inset-0 -z-10">
        <video
          className="w-full h-full object-cover opacity-70"
          autoPlay
          muted
          loop
          playsInline
          src="https://cdn.coverr.co/videos/coverr-driving-on-highway-2945/1080p.mp4"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-black/60" />
      </div>

      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl"
        >
          <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.8 }} className="mb-6">
            <div className="w-20 h-20 rounded-full border-2 border-bmw-blue flex items-center justify-center shadow-glow">
              <div className="w-9 h-9 rounded-full bg-bmw-blue" />
            </div>
          </motion.div>
          <h1 className="text-4xl md:text-6xl font-oswald tracking-tight leading-tight">Experience the Power of BMW.</h1>
          <p className="mt-4 text-lg text-white/80">Luxury. Performance. Innovation.</p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link to="/models" className="px-6 py-3 bg-bmw-blue rounded-md hover:shadow-glow transition">Explore Models</Link>
            <Link to="/contact" className="px-6 py-3 border border-white/20 rounded-md hover:border-bmw-blue hover:text-bmw-blue transition">Contact Us</Link>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

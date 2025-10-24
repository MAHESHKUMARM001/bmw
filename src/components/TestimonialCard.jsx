import React from 'react'
import { motion } from 'framer-motion'

export default function TestimonialCard({ name, country, quote, image }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="bg-white/5 border border-white/10 rounded-xl p-6 backdrop-blur-md"
    >
      <div className="flex items-center gap-4">
        <img src={image} alt={name} className="w-14 h-14 rounded-full object-cover" />
        <div>
          <div className="font-semibold">{name}</div>
          <div className="text-white/60 text-sm">{country}</div>
        </div>
      </div>
      <p className="mt-4 text-white/80">“{quote}”</p>
      <div className="mt-3 text-bmw-blue">★★★★★</div>
    </motion.div>
  )
}

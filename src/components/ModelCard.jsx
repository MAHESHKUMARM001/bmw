import React from 'react'
import { motion } from 'framer-motion'

export default function ModelCard({ model, onDetails }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="bg-white/5 border border-white/10 rounded-xl overflow-hidden hover:shadow-glow transition"
    >
      <div className="relative h-48 light-sweep">
        <img src={model.image} alt={model.name} className="w-full h-full object-cover" />
      </div>
      <div className="p-4">
        <div className="flex items-center justify-between">
          <h4 className="text-lg font-semibold">{model.name}</h4>
          <span className="text-xs text-white/60">{model.tagline}</span>
        </div>
        <div className="mt-3 grid grid-cols-2 gap-2 text-sm text-white/80">
          <div>Engine: <span className="text-white/60">{model.engine}</span></div>
          <div>0–100: <span className="text-white/60">{model.zeroToHundred}</span></div>
          <div>Top Speed: <span className="text-white/60">{model.topSpeed}</span></div>
          <div>Power: <span className="text-white/60">{model.power || '—'}</span></div>
        </div>
        <button onClick={() => onDetails(model)} className="mt-4 w-full px-4 py-2 border border-white/20 rounded-md hover:border-bmw-blue hover:text-bmw-blue transition">View Details</button>
      </div>
    </motion.div>
  )
}

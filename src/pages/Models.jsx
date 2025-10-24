import React, { useState } from 'react'
import { motion } from 'framer-motion'
import models from '../shared/modelsData'
import ModelCard from '../components/ModelCard'
import Modal from '../components/Modal'

export default function Models() {
  const [open, setOpen] = useState(false)
  const [selected, setSelected] = useState(null)

  const onDetails = (m) => { setSelected(m); setOpen(true) }

  return (
    <div className="container py-10">
      <motion.h1 initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="text-3xl font-semibold">Explore Our BMW Collection</motion.h1>
      <p className="text-white/70 mt-2">Select your dream machine.</p>
      <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {models.map((m) => (
          <ModelCard key={m.name} model={m} onDetails={onDetails} />
        ))}
      </div>

      <Modal open={open} onClose={() => setOpen(false)}>
        {selected && (
          <div>
            <div className="relative h-64 rounded-xl overflow-hidden">
              <img src={selected.image} alt={selected.name} className="w-full h-full object-cover" />
            </div>
            <div className="mt-4">
              <div className="text-2xl font-semibold">{selected.name}</div>
              <div className="text-white/70">{selected.tagline}</div>
              <div className="mt-4 grid grid-cols-2 md:grid-cols-3 gap-4 text-sm">
                <div className="bg-white/5 border border-white/10 rounded-lg p-3">Powertrain: <span className="text-white/70">{selected.engine}</span></div>
                <div className="bg-white/5 border border-white/10 rounded-lg p-3">Top Speed: <span className="text-white/70">{selected.topSpeed}</span></div>
                <div className="bg-white/5 border border-white/10 rounded-lg p-3">0–100: <span className="text-white/70">{selected.zeroToHundred}</span></div>
                <div className="bg-white/5 border border-white/10 rounded-lg p-3">Torque: <span className="text-white/70">{selected.torque || '—'}</span></div>
                <div className="bg-white/5 border border-white/10 rounded-lg p-3">Price: <span className="text-white/70">{selected.price || '—'}</span></div>
              </div>
              <a href="/contact" className="mt-6 inline-block px-6 py-3 bg-bmw-blue rounded-md hover:shadow-glow transition">Book Test Drive</a>
            </div>
          </div>
        )}
      </Modal>
    </div>
  )
}

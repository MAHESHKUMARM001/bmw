import React from 'react'
import ContactForm from '../components/ContactForm'
import { motion } from 'framer-motion'

export default function Contact() {
  return (
    <div className="container py-10">
      <motion.h1 initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="text-3xl font-semibold">Get in Touch with BMW</motion.h1>
      <p className="text-white/70 mt-2">Have a question or ready to book your test drive?</p>

      <div className="mt-8 grid md:grid-cols-2 gap-8 items-start">
        <ContactForm />
        <div className="rounded-xl overflow-hidden">
          <img src="https://images.unsplash.com/photo-1511192336575-5a79af67a629?q=80&w=1600&auto=format&fit=crop" alt="BMW Showroom" className="w-full h-full object-cover" />
        </div>
      </div>

      <div className="mt-12 grid md:grid-cols-3 gap-6">
        {[
          { name: 'BMW Chennai', img: 'https://images.unsplash.com/photo-1514933651103-005eec06c04b?q=80&w=1400&auto=format&fit=crop', map: 'https://maps.google.com/?q=BMW+Chennai' },
          { name: 'BMW Mumbai', img: 'https://images.unsplash.com/photo-1502877338535-766e1452684a?q=80&w=1400&auto=format&fit=crop', map: 'https://maps.google.com/?q=BMW+Mumbai' },
          { name: 'BMW Delhi', img: 'https://images.unsplash.com/photo-1538947151057-dfe933d68879?q=80&w=1400&auto=format&fit=crop', map: 'https://maps.google.com/?q=BMW+Delhi' },
        ].map((d) => (
          <motion.a key={d.name} href={d.map} target="_blank" rel="noreferrer" whileHover={{ scale: 1.02 }} className="block bg-white/5 border border-white/10 rounded-xl overflow-hidden">
            <img src={d.img} alt={d.name} className="w-full h-40 object-cover" />
            <div className="p-4">
              <div className="text-lg font-semibold">{d.name}</div>
              <div className="text-white/70 text-sm">Get Directions</div>
            </div>
          </motion.a>
        ))}
      </div>
    </div>
  )
}

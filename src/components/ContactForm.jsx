import React, { useState } from 'react'
import { motion } from 'framer-motion'

export default function ContactForm() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' })

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })
  const handleSubmit = (e) => {
    e.preventDefault()
    alert('Message Sent Successfully')
    setForm({ name: '', email: '', phone: '', message: '' })
  }

  const field = (id, type, label) => (
    <div className="relative">
      <input
        id={id}
        name={id}
        type={type}
        value={form[id]}
        onChange={handleChange}
        className="w-full bg-white/5 border border-white/10 rounded-md px-4 pt-6 pb-2 outline-none focus:border-bmw-blue transition"
        placeholder=" "
      />
      <label htmlFor={id} className="absolute left-4 top-2 text-white/60 text-sm transition-all peer-focus:text-bmw-blue">
        {label}
      </label>
    </div>
  )

  return (
    <motion.form
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      onSubmit={handleSubmit}
      className="space-y-4"
    >
      {field('name', 'text', 'Name')}
      {field('email', 'email', 'Email')}
      {field('phone', 'tel', 'Phone')}
      <div>
        <textarea
          id="message"
          name="message"
          value={form.message}
          onChange={handleChange}
          placeholder=" "
          rows={5}
          className="w-full bg-white/5 border border-white/10 rounded-md px-4 pt-6 pb-2 outline-none focus:border-bmw-blue transition"
        />
        <label htmlFor="message" className="block mt-1 ml-1 text-white/60 text-sm">Message</label>
      </div>
      <button type="submit" className="px-6 py-3 bg-bmw-blue rounded-md hover:shadow-glow transition w-full md:w-auto">Send Message</button>
    </motion.form>
  )
}

import React from 'react'
import { motion } from 'framer-motion'
import { MdBolt, MdAssistant, MdLightMode, MdPanTool } from 'react-icons/md'

const iconMap = {
  bolt: MdBolt,
  assistant: MdAssistant,
  light: MdLightMode,
  gesture: MdPanTool,
}

export default function FeatureCard({ type = 'bolt', title }) {
  const Icon = iconMap[type] || MdBolt
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6 }}
      className="flex items-center gap-4 p-4 rounded-lg bg-white/5 border border-white/10"
    >
      <div className="text-bmw-blue text-3xl"><Icon /></div>
      <div className="text-white/90 font-medium">{title}</div>
    </motion.div>
  )
}

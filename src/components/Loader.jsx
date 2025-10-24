import React, { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function Loader() {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(p => Math.min(100, p + 4))
    }, 80)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="fixed inset-0 bg-black flex items-center justify-center z-[9998]">
      <AnimatePresence>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col items-center gap-6"
        >
          <div className="relative w-40 h-40">
            <img src="https://i.imgur.com/NVqJg4Y.gif" alt="BMW Lights" className="w-full h-full object-contain" />
            <div className="absolute inset-0 rounded-full ring-2 ring-bmw-blue/40 animate-pulse" />
          </div>
          <div className="text-center">
            <div className="text-2xl font-semibold tracking-wide">Loading your BMW experience...</div>
            <div className="text-bmw-blue mt-2 font-mono">{progress}%</div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  )
}

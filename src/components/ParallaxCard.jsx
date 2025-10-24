import React, { useRef } from 'react'
import { motion, useMotionValue, useTransform, useSpring } from 'framer-motion'

export default function ParallaxCard({ image, title, text }) {
  const ref = useRef(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const rx = useSpring(useTransform(y, [-50, 50], [8, -8]), { stiffness: 200, damping: 20 })
  const ry = useSpring(useTransform(x, [-50, 50], [-8, 8]), { stiffness: 200, damping: 20 })

  const onMouseMove = (e) => {
    const rect = ref.current.getBoundingClientRect()
    x.set(e.clientX - rect.left - rect.width / 2)
    y.set(e.clientY - rect.top - rect.height / 2)
  }

  const onLeave = () => { x.set(0); y.set(0) }

  return (
    <motion.div
      ref={ref}
      onMouseMove={onMouseMove}
      onMouseLeave={onLeave}
      style={{ rotateX: rx, rotateY: ry }}
      className="group bg-white/5 border border-white/10 rounded-xl p-4 backdrop-blur-md overflow-hidden"
    >
      <div className="relative rounded-lg overflow-hidden light-sweep">
        <img src={image} alt={title} className="w-full h-56 object-cover group-hover:scale-105 transition duration-500" />
      </div>
      <div className="pt-4">
        <h4 className="text-xl font-semibold">{title}</h4>
        <p className="text-white/70 mt-1">{text}</p>
      </div>
    </motion.div>
  )
}

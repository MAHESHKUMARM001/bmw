import React, { useEffect, useState } from 'react'
import { Outlet, useLocation, Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import Loader from '../components/Loader'
import { FiMenu, FiX } from 'react-icons/fi'

function CustomCursor() {
  const [pos, setPos] = useState({ x: 0, y: 0 })
  useEffect(() => {
    const onMove = (e) => setPos({ x: e.clientX, y: e.clientY })
    window.addEventListener('mousemove', onMove)
    return () => window.removeEventListener('mousemove', onMove)
  }, [])
  return (
    <>
      <div className="cursor-ring" style={{ left: pos.x, top: pos.y }} />
      <div className="cursor-dot" style={{ left: pos.x, top: pos.y }} />
    </>
  )
}

function Navbar() {
  const [open, setOpen] = useState(false)
  const location = useLocation()
  useEffect(() => { setOpen(false) }, [location.pathname])

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-black/40 backdrop-blur-md border-b border-white/10">
      <div className="container flex items-center justify-between py-4">
        <Link to="/" className="flex items-center gap-2">
          <div className="w-9 h-9 rounded-full border-2 border-bmw-blue flex items-center justify-center">
            <div className="w-4 h-4 rounded-full bg-bmw-blue" />
          </div>
          <span className="font-oswald tracking-widest text-xl">BMW</span>
        </Link>
        <nav className="hidden md:flex items-center gap-8">
          <Link className="hover:text-bmw-blue transition" to="/">Home</Link>
          <Link className="hover:text-bmw-blue transition" to="/models">Models</Link>
          <Link className="hover:text-bmw-blue transition" to="/contact">Contact</Link>
        </nav>
        <button onClick={() => setOpen(v => !v)} className="md:hidden text-2xl">
          {open ? <FiX /> : <FiMenu />}
        </button>
      </div>
      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden bg-black/80 backdrop-blur-md border-t border-white/10"
          >
            <div className="container py-4 flex flex-col gap-4">
              <Link to="/" className="hover:text-bmw-blue">Home</Link>
              <Link to="/models" className="hover:text-bmw-blue">Models</Link>
              <Link to="/contact" className="hover:text-bmw-blue">Contact</Link>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}

function Footer() {
  return (
    <footer className="border-t border-white/10 mt-16">
      <div className="container py-10 flex flex-col md:flex-row items-center justify-between gap-6 text-sm text-white/70">
        <p>© {new Date().getFullYear()} BMW Showcase (Demo). All rights reserved.</p>
        <div className="flex items-center gap-6">
          <a className="hover:text-bmw-blue" href="#">Privacy</a>
          <a className="hover:text-bmw-blue" href="#">Terms</a>
          <a className="hover:text-bmw-blue" href="#">Careers</a>
        </div>
      </div>
    </footer>
  )
}

export default function RootLayout() {
  const location = useLocation()
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setLoaded(true), 2000) // simulate 100% load
    return () => clearTimeout(timer)
  }, [])

  return (
    <div className="min-h-screen font-poppins bg-bmw-bg text-bmw-text">
      <CustomCursor />
      {!loaded ? (
        <Loader />
      ) : (
        <>
          <Navbar />
          <AnimatePresence mode="wait">
            <motion.main key={location.pathname} className="pt-20"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.5 }}
            >
              <Outlet />
              <Footer />
            </motion.main>
          </AnimatePresence>
        </>
      )}
    </div>
  )
}

import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const links = ['About','Doctors','Services','Gallery','Contact']

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', fn)
    return () => window.removeEventListener('scroll', fn)
  }, [])

  return (
    <>
      <motion.nav
        style={{
          position: 'fixed', top: 0, left: 0, right: 0, zIndex: 1000,
          padding: scrolled ? '10px 0' : '18px 0',
          background: scrolled ? 'rgba(255,255,255,.96)' : 'transparent',
          backdropFilter: scrolled ? 'blur(20px)' : 'none',
          boxShadow: scrolled ? '0 2px 30px rgba(12,122,106,.1)' : 'none',
          transition: 'all .35s ease',
        }}
      >
        <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          {/* Logo */}
          <a href="#hero" style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <motion.div
              whileHover={{ scale: 1.05 }}
              style={{
                width: 40, height: 40,
                background: 'linear-gradient(135deg,#12a38e,#085a4d)',
                borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}
            >
              <svg viewBox="0 0 24 28" width="22" height="22" fill="white">
                <path d="M12 2C8.5 2 5 4.5 4 8.5C3 12.5 3.5 15.5 5 19C6.5 22.5 7 26 9 27C10 27.5 10.5 26 11 24C11.5 22.5 12 21 12 21C12 21 12.5 22.5 13 24C13.5 26 14 27.5 15 27C17 26 17.5 22.5 19 19C20.5 15.5 21 12.5 20 8.5C19 4.5 15.5 2 12 2Z"/>
              </svg>
            </motion.div>
            <div>
              <div style={{ fontWeight: 800, fontSize: '1rem', color: scrolled ? '#085a4d' : '#fff', lineHeight: 1 }}>
                Bright Dental Care
              </div>
              <div style={{ fontSize: '.72rem', color: scrolled ? '#5e7d78' : 'rgba(255,255,255,.6)' }}>
                Balussery
              </div>
            </div>
          </a>

          {/* Desktop links */}
          <ul style={{ display: 'flex', gap: 32, listStyle: 'none', alignItems: 'center' }}
              className="nav-desktop">
            {links.map(l => (
              <li key={l}>
                <a href={`#${l.toLowerCase()}`} style={{
                  fontSize: '.9rem', fontWeight: 500,
                  color: scrolled ? '#1a2e2b' : 'rgba(255,255,255,.85)',
                  transition: 'color .2s',
                }}
                  onMouseEnter={e => e.target.style.color = scrolled ? '#0c7a6a' : '#a8ffe8'}
                  onMouseLeave={e => e.target.style.color = scrolled ? '#1a2e2b' : 'rgba(255,255,255,.85)'}
                >{l}</a>
              </li>
            ))}
          </ul>

          <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
            <motion.a href="#booking" className="btn btn-primary"
              style={{ padding: '10px 22px', fontSize: '.88rem' }}
              whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}>
              Book Now
            </motion.a>
            {/* Hamburger */}
            <button
              onClick={() => setOpen(o => !o)}
              className="hamburger-btn"
              style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 4, display: 'none' }}
            >
              <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
                {[0,1,2].map(i => (
                  <motion.span key={i}
                    style={{ width: 24, height: 2, background: scrolled ? '#1a2e2b' : '#fff', borderRadius: 99, display: 'block' }}
                    animate={open
                      ? i === 1 ? { opacity: 0 } : { rotate: i === 0 ? 45 : -45, y: i === 0 ? 7 : -7 }
                      : { rotate: 0, y: 0, opacity: 1 }
                    }
                  />
                ))}
              </div>
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile nav */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            style={{
              position: 'fixed', top: 0, right: 0, bottom: 0, width: '75vw',
              background: '#fff', zIndex: 999, padding: '90px 32px 40px',
              boxShadow: '-8px 0 40px rgba(12,122,106,.15)',
              display: 'flex', flexDirection: 'column', gap: 24,
            }}
          >
            {links.map((l, i) => (
              <motion.a key={l} href={`#${l.toLowerCase()}`}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.06 }}
                onClick={() => setOpen(false)}
                style={{ fontSize: '1.4rem', fontWeight: 600, color: '#1a2e2b' }}
              >{l}</motion.a>
            ))}
            <motion.a href="#booking" className="btn btn-primary"
              style={{ textAlign: 'center', justifyContent: 'center', marginTop: 8 }}
              onClick={() => setOpen(false)}>
              Book Appointment
            </motion.a>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        @media (max-width: 768px) {
          .nav-desktop { display: none !important; }
          .hamburger-btn { display: flex !important; }
        }
      `}</style>
    </>
  )
}

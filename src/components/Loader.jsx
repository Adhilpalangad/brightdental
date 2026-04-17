import React, { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function Loader() {
  const [progress, setProgress] = useState(0)
  const [done, setDone] = useState(false)

  useEffect(() => {
    const steps = [15, 35, 55, 72, 88, 100]
    let i = 0
    const iv = setInterval(() => {
      if (i < steps.length) { setProgress(steps[i]); i++ }
      else { clearInterval(iv); setTimeout(() => setDone(true), 300) }
    }, 280)
    return () => clearInterval(iv)
  }, [])

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          key="loader"
          exit={{ opacity: 0, scale: 1.04 }}
          transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
          style={{
            position: 'fixed', inset: 0, zIndex: 9999,
            background: 'linear-gradient(135deg, #061e1a 0%, #0b3d35 60%, #0c4d42 100%)',
            display: 'flex', flexDirection: 'column',
            alignItems: 'center', justifyContent: 'center',
          }}
        >
          {/* Outer glow ring */}
          <div style={{ position: 'relative', marginBottom: 40 }}>
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
              style={{
                width: 120, height: 120,
                border: '2px solid transparent',
                borderTop: '2px solid #12a38e',
                borderRight: '2px solid rgba(18,163,142,.3)',
                borderRadius: '50%',
                position: 'absolute', inset: -8,
              }}
            />
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 5, repeat: Infinity, ease: 'linear' }}
              style={{
                width: 100, height: 100,
                border: '1.5px solid transparent',
                borderBottom: '1.5px solid #a8ffe8',
                borderLeft: '1.5px solid rgba(168,255,232,.2)',
                borderRadius: '50%',
                position: 'absolute', inset: -0,
              }}
            />

            {/* Central tooth icon */}
            <motion.div
              animate={{ scale: [1, 1.08, 1] }}
              transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
              style={{
                width: 100, height: 100,
                background: 'rgba(12,122,106,.15)',
                borderRadius: '50%',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                boxShadow: '0 0 40px rgba(12,163,142,.3)',
              }}
            >
              <svg viewBox="0 0 24 28" width="44" height="44" fill="#a8ffe8">
                <path d="M12 2C8.5 2 5 4.5 4 8.5C3 12.5 3.5 15.5 5 19C6.5 22.5 7 26 9 27C10 27.5 10.5 26 11 24C11.5 22.5 12 21 12 21C12 21 12.5 22.5 13 24C13.5 26 14 27.5 15 27C17 26 17.5 22.5 19 19C20.5 15.5 21 12.5 20 8.5C19 4.5 15.5 2 12 2Z" />
              </svg>
            </motion.div>
          </div>

          {/* Brand name */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            style={{ textAlign: 'center', marginBottom: 32 }}
          >
            <div style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: '1.5rem', fontWeight: 700, color: '#fff',
              letterSpacing: '.02em', lineHeight: 1.2,
            }}>
              Bright Dental Care
            </div>
            <div style={{ fontSize: '.78rem', color: 'rgba(255,255,255,.4)', marginTop: 4, letterSpacing: '.12em', textTransform: 'uppercase' }}>
              Loading experience…
            </div>
          </motion.div>

          {/* Progress bar */}
          <div style={{ width: 200, height: 3, background: 'rgba(255,255,255,.1)', borderRadius: 99, overflow: 'hidden' }}>
            <motion.div
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.4, ease: 'easeOut' }}
              style={{ height: '100%', background: 'linear-gradient(90deg, #12a38e, #a8ffe8)', borderRadius: 99 }}
            />
          </div>
          <div style={{ fontSize: '.72rem', color: 'rgba(255,255,255,.35)', marginTop: 10 }}>{progress}%</div>

          {/* Floating particles */}
          {[...Array(6)].map((_, i) => (
            <motion.div
              key={i}
              animate={{
                y: [0, -30, 0],
                opacity: [0.2, 0.8, 0.2],
                scale: [0.8, 1.2, 0.8],
              }}
              transition={{ duration: 2 + i * 0.4, repeat: Infinity, delay: i * 0.3 }}
              style={{
                position: 'absolute',
                width: 4 + (i % 3) * 2, height: 4 + (i % 3) * 2,
                borderRadius: '50%',
                background: i % 2 === 0 ? '#12a38e' : '#a8ffe8',
                opacity: 0.4,
                left: `${15 + i * 14}%`,
                bottom: `${20 + (i % 3) * 10}%`,
              }}
            />
          ))}
        </motion.div>
      )}
    </AnimatePresence>
  )
}

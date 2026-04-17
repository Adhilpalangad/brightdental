import React from 'react'
import { motion } from 'framer-motion'
import HeroScene from '../three/HeroScene'

const STATS = [
  { num: '10+',   label: 'Years Experience' },
  { num: '5000+', label: 'Happy Patients'   },
  { num: '4+',    label: 'Expert Doctors'   },
  { num: '98%',   label: 'Satisfaction'     },
]

const fadeUp = (delay = 0) => ({
  initial:    { opacity: 0, y: 32 },
  animate:    { opacity: 1, y: 0  },
  transition: { duration: 0.75, delay, ease: [0.4, 0, 0.2, 1] },
})

export default function Hero() {
  return (
    <section
      id="hero"
      style={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #061e1a 0%, #0b3d35 35%, #0c7a6a 72%, #12a38e 100%)',
        position: 'relative',
        overflow: 'hidden',
        display: 'flex',
        alignItems: 'center',
      }}
    >
      {/* ── Noise texture ────────────────────────────────────── */}
      <div style={{
        position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 0,
        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.04'/%3E%3C/svg%3E")`,
        opacity: 0.5,
      }} />

      {/* ── Animated gradient orbs ───────────────────────────── */}
      {[
        { w: 700, top: -250, right: -250, delay: 0,   color: 'rgba(12,163,142,.12)' },
        { w: 500, bottom: -150, left: -150, delay: 2, color: 'rgba(168,255,232,.06)' },
        { w: 350, top: '35%', right: '28%', delay: 4, color: 'rgba(255,255,255,.03)' },
        { w: 280, top: '15%', left: '10%', delay: 1.5, color: 'rgba(12,90,77,.15)' },
      ].map(({ w, top, right, bottom, left, delay, color }, i) => (
        <motion.div key={i}
          animate={{ y: [0, -20, 0], scale: [1, 1.06, 1] }}
          transition={{ duration: 9 + i, delay, repeat: Infinity, ease: 'easeInOut' }}
          style={{
            position: 'absolute', width: w, height: w, borderRadius: '50%',
            background: `radial-gradient(circle, ${color}, transparent 70%)`,
            top, right, bottom, left, pointerEvents: 'none',
          }}
        />
      ))}

      {/* ── Subtle grid ──────────────────────────────────────── */}
      <div style={{
        position: 'absolute', inset: 0, opacity: .03, pointerEvents: 'none',
        backgroundImage:
          'repeating-linear-gradient(0deg,rgba(168,255,232,1) 0,rgba(168,255,232,1) 1px,transparent 1px,transparent 80px),' +
          'repeating-linear-gradient(90deg,rgba(168,255,232,1) 0,rgba(168,255,232,1) 1px,transparent 1px,transparent 80px)',
      }} />

      {/* ── 3D Canvas — full-bleed, absolutely positioned ────── */}
      {/* Sits behind text column on desktop, above on mobile */}
      <div style={{
        position: 'absolute',
        inset: 0,
        zIndex: 1,
        pointerEvents: 'none',          // clicks pass through to text
      }}>
        <HeroScene />
      </div>

      {/* ── Content ──────────────────────────────────────────── */}
      <div
        className="container"
        style={{ width: '100%', position: 'relative', zIndex: 2 }}
      >
        <div
          className="hero-content"
          style={{
            display: 'flex',
            alignItems: 'center',
            minHeight: '100vh',
            paddingTop: 100,
            paddingBottom: 80,
          }}
        >
          {/* Left text — max half-width on desktop, full on mobile */}
          <div className="hero-text" style={{ position: 'relative', zIndex: 3 }}>

            {/* Live badge */}
            <motion.div {...fadeUp(0.2)} style={{
              display: 'inline-flex', alignItems: 'center', gap: 8,
              background: 'rgba(255,255,255,.10)', backdropFilter: 'blur(14px)',
              border: '1px solid rgba(255,255,255,.18)',
              color: 'rgba(255,255,255,.90)', fontSize: '.78rem', fontWeight: 600,
              padding: '7px 16px', borderRadius: 99, marginBottom: 24, letterSpacing: '.08em',
            }}>
              <motion.div
                animate={{ opacity: [1, 0.2, 1], scale: [1, 1.3, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                style={{ width: 7, height: 7, background: '#4fffdc', borderRadius: '50%', boxShadow: '0 0 8px #4fffdc' }}
              />
              Now Accepting New Patients · Balussery
            </motion.div>

            {/* Headline */}
            <motion.h1 {...fadeUp(0.35)} style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: 'clamp(2.4rem, 5vw, 4.2rem)',
              color: '#fff', lineHeight: 1.13, marginBottom: 22, fontWeight: 700,
            }}>
              Your{' '}
              <em style={{
                fontStyle: 'italic', color: 'transparent',
                backgroundImage: 'linear-gradient(90deg, #a8ffe8, #4fffdc)',
                WebkitBackgroundClip: 'text', backgroundClip: 'text',
              }}>
                Perfect Smile
              </em>
              <br />Starts Here
            </motion.h1>

            {/* Sub-text */}
            <motion.p {...fadeUp(0.50)} style={{
              fontSize: '1.04rem', color: 'rgba(255,255,255,.68)',
              maxWidth: 460, marginBottom: 36, lineHeight: 1.80,
            }}>
              Experience world-class dental care in a calming, modern environment.
              From routine check-ups to full smile makeovers — all under one roof.
            </motion.p>

            {/* CTA buttons */}
            <motion.div {...fadeUp(0.65)}
              style={{ display: 'flex', gap: 14, flexWrap: 'wrap', marginBottom: 52 }}
              className="hero-ctas"
            >
              <motion.a href="#booking" className="btn btn-white"
                whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.97 }}>
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="3" y="4" width="18" height="18" rx="2" />
                  <line x1="16" y1="2" x2="16" y2="6" />
                  <line x1="8"  y1="2" x2="8"  y2="6" />
                  <line x1="3"  y1="10" x2="21" y2="10" />
                </svg>
                Book Appointment
              </motion.a>
              <motion.a href="#services" className="btn btn-ghost"
                whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.97 }}>
                View Services
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </motion.a>
            </motion.div>

            {/* Stats row */}
            <motion.div
              {...fadeUp(0.80)}
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(4, 1fr)',
                background: 'rgba(255,255,255,.07)',
                backdropFilter: 'blur(16px)',
                border: '1px solid rgba(255,255,255,.14)',
                borderRadius: 18,
                overflow: 'hidden',
              }}
              className="hero-stats"
            >
              {STATS.map(({ num, label }, i) => (
                <motion.div key={i}
                  whileHover={{ background: 'rgba(255,255,255,.12)' }}
                  style={{
                    color: '#fff', textAlign: 'center', padding: '18px 10px',
                    borderRight: i < STATS.length - 1 ? '1px solid rgba(255,255,255,.1)' : 'none',
                    transition: 'background .2s',
                  }}
                >
                  <div style={{ fontSize: '1.75rem', fontWeight: 900, lineHeight: 1, color: '#a8ffe8' }}>
                    {num}
                  </div>
                  <div style={{ fontSize: '.67rem', color: 'rgba(255,255,255,.5)', marginTop: 4 }}>
                    {label}
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
          {/* Right side intentionally empty — 3D canvas fills the full section */}
        </div>
      </div>

      {/* ── Scroll indicator ─────────────────────────────────── */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2.2, repeat: Infinity }}
        style={{
          position: 'absolute', bottom: 30, left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 7,
          color: 'rgba(255,255,255,.40)', fontSize: '.7rem',
          letterSpacing: '.1em', textTransform: 'uppercase', zIndex: 5,
        }}
      >
        <div style={{
          width: 24, height: 38,
          border: '1.5px solid rgba(255,255,255,.30)',
          borderRadius: 12,
          display: 'flex', alignItems: 'flex-start', justifyContent: 'center',
          padding: '5px 0',
        }}>
          <motion.div
            animate={{ y: [0, 14, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            style={{ width: 3, height: 8, background: '#a8ffe8', borderRadius: 99 }}
          />
        </div>
        Scroll
      </motion.div>

      {/* ── Responsive styles ────────────────────────────────── */}
      <style>{`
        /* Desktop: text takes left ~48%, canvas bleeds over entire section */
        .hero-text {
          width: 48%;
          max-width: 560px;
        }

        /* Tablet */
        @media (max-width: 900px) {
          .hero-text {
            width: 100%;
            max-width: 100%;
            text-align: center;
          }
          .hero-ctas { justify-content: center; }
          .hero-stats {
            grid-template-columns: repeat(2, 1fr) !important;
          }
          .hero-stats > div:nth-child(2) { border-right: none !important; }
          .hero-stats > div:nth-child(1),
          .hero-stats > div:nth-child(2) {
            border-bottom: 1px solid rgba(255,255,255,.1);
          }
        }

        /* Mobile */
        @media (max-width: 560px) {
          .hero-text { padding: 0 4px; }
          .hero-text h1 { font-size: clamp(2rem, 8vw, 2.8rem) !important; }
          .hero-stats {
            grid-template-columns: repeat(2, 1fr) !important;
          }
          .hero-ctas { flex-direction: column; align-items: center; }
          .hero-ctas a { width: 100%; justify-content: center; }
        }
      `}</style>
    </section>
  )
}

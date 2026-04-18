import React from 'react'
import { motion } from 'framer-motion'
import { HeroIllustration } from '../components/Illustrations'

const STATS = [
  { num: '10+',   label: 'Years Experience' },
  { num: '5000+', label: 'Happy Patients'   },
  { num: '4+',    label: 'Expert Doctors'   },
  { num: '98%',   label: 'Satisfaction'     },
]

const fadeUp = (delay = 0) => ({
  initial:    { opacity: 0, y: 28 },
  animate:    { opacity: 1, y: 0  },
  transition: { duration: 0.72, delay, ease: [0.4, 0, 0.2, 1] },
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
        { w: 650, top: -220, right: -200, delay: 0,   color: 'rgba(12,163,142,.14)' },
        { w: 460, bottom: -120, left: -120, delay: 2, color: 'rgba(168,255,232,.07)' },
        { w: 300, top: '38%', right: '20%', delay: 4, color: 'rgba(255,255,255,.04)' },
        { w: 260, top: '12%', left: '8%',  delay: 1.5, color: 'rgba(12,90,77,.18)' },
      ].map(({ w, top, right, bottom, left, delay, color }, i) => (
        <motion.div key={i}
          animate={{ y: [0, -18, 0], scale: [1, 1.05, 1] }}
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

      {/* ── Content ──────────────────────────────────────────── */}
      <div className="container" style={{ width: '100%', position: 'relative', zIndex: 2 }}>
        <div className="hero-inner">

          {/* ── Left: text ─────────────────────────────────── */}
          <div className="hero-text">

            {/* Live badge */}
            <motion.div {...fadeUp(0.20)} style={{
              display: 'inline-flex', alignItems: 'center', gap: 8,
              background: 'rgba(255,255,255,.10)', backdropFilter: 'blur(14px)',
              border: '1px solid rgba(255,255,255,.18)',
              color: 'rgba(255,255,255,.90)', fontSize: '.78rem', fontWeight: 600,
              padding: '7px 16px', borderRadius: 99, marginBottom: 22, letterSpacing: '.08em',
            }}>
              <motion.div
                animate={{ opacity: [1, 0.2, 1], scale: [1, 1.3, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                style={{ width: 7, height: 7, background: '#4fffdc', borderRadius: '50%', boxShadow: '0 0 8px #4fffdc' }}
              />
              Now Accepting New Patients · Balussery
            </motion.div>

            {/* Headline */}
            <motion.h1 {...fadeUp(0.34)} style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: 'clamp(2.3rem, 4.8vw, 4.0rem)',
              color: '#fff', lineHeight: 1.14, marginBottom: 20, fontWeight: 700,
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
            <motion.p {...fadeUp(0.48)} style={{
              fontSize: '1.02rem', color: 'rgba(255,255,255,.68)',
              maxWidth: 440, marginBottom: 34, lineHeight: 1.80,
            }}>
              Experience world-class dental care in a calming, modern environment.
              From routine check-ups to full smile makeovers — all under one roof.
            </motion.p>

            {/* CTA buttons */}
            <motion.div {...fadeUp(0.62)}
              style={{ display: 'flex', gap: 14, flexWrap: 'wrap', marginBottom: 48 }}
              className="hero-ctas"
            >
              <motion.a href="#booking" className="btn btn-white"
                whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.97 }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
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
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </motion.a>
            </motion.div>

            {/* Stats row */}
            <motion.div
              {...fadeUp(0.78)}
              className="hero-stats"
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(4, 1fr)',
                background: 'rgba(255,255,255,.07)',
                backdropFilter: 'blur(16px)',
                border: '1px solid rgba(255,255,255,.14)',
                borderRadius: 16,
                overflow: 'hidden',
                maxWidth: 440,
              }}
            >
              {STATS.map(({ num, label }, i) => (
                <motion.div key={i}
                  whileHover={{ background: 'rgba(255,255,255,.12)' }}
                  style={{
                    color: '#fff', textAlign: 'center', padding: '16px 8px',
                    borderRight: i < STATS.length - 1 ? '1px solid rgba(255,255,255,.10)' : 'none',
                    transition: 'background .2s',
                  }}
                >
                  <div style={{ fontSize: '1.65rem', fontWeight: 900, lineHeight: 1, color: '#a8ffe8' }}>{num}</div>
                  <div style={{ fontSize: '.63rem', color: 'rgba(255,255,255,.50)', marginTop: 4 }}>{label}</div>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* ── Right: image ────────────────────────────────── */}
          <motion.div
            className="hero-image-col"
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, delay: 0.3, ease: [0.4, 0, 0.2, 1] }}
          >
            {/* Floating badge — rating */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              style={{
                position: 'absolute', top: 24, left: -24, zIndex: 5,
                background: '#fff', padding: '12px 16px', borderRadius: 16,
                boxShadow: '0 8px 32px rgba(0,0,0,.18)',
                display: 'flex', alignItems: 'center', gap: 10,
              }}
            >
              <div style={{
                width: 38, height: 38, background: 'rgba(12,122,106,.10)',
                borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="#0c7a6a" stroke="none">
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                </svg>
              </div>
              <div>
                <div style={{ fontWeight: 800, fontSize: '.9rem', color: '#1a2e2b' }}>4.9 / 5 Rating</div>
                <div style={{ fontSize: '.7rem', color: '#5e7d78' }}>Google Reviews</div>
              </div>
            </motion.div>

            {/* Main illustration card */}
            <div style={{
              width: '100%', aspectRatio: '3/4',
              borderRadius: 28, overflow: 'hidden',
              position: 'relative',
              boxShadow: '0 32px 80px rgba(0,0,0,.38)',
              background: 'linear-gradient(160deg, #0b3d35 0%, #0c7a6a 55%, #12a38e 100%)',
            }}>
              {/* Doctor + molar illustration */}
              <div style={{ position: 'absolute', inset: 0 }}>
                <HeroIllustration />
              </div>

              {/* Gradient overlay at bottom */}
              <div style={{
                position: 'absolute', bottom: 0, left: 0, right: 0, height: '30%',
                background: 'linear-gradient(to top, rgba(6,30,26,.65), transparent)',
                pointerEvents: 'none',
              }} />

              {/* Clinic name tag */}
              <div style={{
                position: 'absolute', bottom: 20, left: 20, right: 20, zIndex: 3,
                display: 'flex', alignItems: 'center', gap: 10,
              }}>
                <div style={{
                  width: 8, height: 8, borderRadius: '50%',
                  background: '#4fffdc', boxShadow: '0 0 8px #4fffdc',
                }} />
                <span style={{ color: 'rgba(255,255,255,.85)', fontSize: '.78rem', fontWeight: 600 }}>
                  Bright Dental Care, Balussery
                </span>
              </div>
            </div>

            {/* Floating badge — experience */}
            <motion.div
              animate={{ y: [0, -7, 0] }}
              transition={{ duration: 3.8, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
              style={{
                position: 'absolute', bottom: 28, right: -20, zIndex: 5,
                background: 'var(--brand)', color: '#fff',
                padding: '16px 20px', borderRadius: 18,
                boxShadow: '0 10px 35px rgba(12,122,106,.45)',
                textAlign: 'center',
              }}
            >
              <div style={{ fontSize: '2.2rem', fontWeight: 900, lineHeight: 1 }}>10+</div>
              <div style={{ fontSize: '.7rem', opacity: .85, marginTop: 3 }}>Years of<br />Excellence</div>
            </motion.div>
          </motion.div>

        </div>
      </div>

      {/* ── Scroll indicator ─────────────────────────────────── */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2.2, repeat: Infinity }}
        style={{
          position: 'absolute', bottom: 28, left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6,
          color: 'rgba(255,255,255,.38)', fontSize: '.68rem',
          letterSpacing: '.1em', textTransform: 'uppercase', zIndex: 5,
        }}
      >
        <div style={{
          width: 22, height: 36,
          border: '1.5px solid rgba(255,255,255,.28)',
          borderRadius: 11,
          display: 'flex', alignItems: 'flex-start', justifyContent: 'center',
          padding: '5px 0',
        }}>
          <motion.div
            animate={{ y: [0, 13, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            style={{ width: 3, height: 7, background: '#a8ffe8', borderRadius: 99 }}
          />
        </div>
        Scroll
      </motion.div>

      <style>{`
        .hero-inner {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 60px;
          align-items: center;
          min-height: 100vh;
          padding-top: 96px;
          padding-bottom: 72px;
        }
        .hero-text { position: relative; z-index: 3; }
        .hero-image-col {
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .hero-img-placeholder { display: flex; }
        img[src="/images/hero-doctor.jpg"]:not([style*="display: none"]) ~ .hero-img-placeholder {
          display: none;
        }

        /* Tablet */
        @media (max-width: 900px) {
          .hero-inner {
            grid-template-columns: 1fr;
            text-align: center;
            gap: 40px;
          }
          .hero-image-col { order: -1; max-width: 320px; margin: 0 auto; }
          .hero-ctas { justify-content: center; }
          .hero-stats {
            grid-template-columns: repeat(2, 1fr) !important;
            max-width: 320px !important;
            margin: 0 auto;
          }
          .hero-stats > div:nth-child(2) { border-right: none !important; }
          .hero-stats > div:nth-child(1),
          .hero-stats > div:nth-child(2) { border-bottom: 1px solid rgba(255,255,255,.1); }
        }

        /* Mobile */
        @media (max-width: 560px) {
          .hero-inner { padding-top: 80px; }
          .hero-text h1 { font-size: clamp(1.9rem, 7.5vw, 2.6rem) !important; }
          .hero-ctas { flex-direction: column; align-items: center; }
          .hero-ctas a { width: 100%; justify-content: center; }
          .hero-image-col { max-width: 260px; }
        }
      `}</style>
    </section>
  )
}

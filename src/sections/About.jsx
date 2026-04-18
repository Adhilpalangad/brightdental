import React from 'react'
import { motion } from 'framer-motion'
import { ToothAnatomyIllustration } from '../components/Illustrations'

const inView = {
  initial: { opacity: 0, y: 36 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
  transition: { duration: 0.7, ease: [0.4, 0, 0.2, 1] },
}

const FEATS = [
  { icon: 'M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z', title: 'Sterile Environment', sub: 'Clinic-grade hygiene protocols' },
  { icon: 'M13 10V3L4 14h7v7l9-11h-7z', title: 'Painless Treatment', sub: 'Gentle, modern techniques' },
  { icon: 'M9 3H5a2 2 0 00-2 2v4m6-6h10a2 2 0 012 2v4M9 3v11M5 14l4-4 4 4M3 7h18', title: 'Digital Diagnostics', sub: 'Latest imaging equipment' },
  { icon: 'M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z', title: 'Patient-Centred', sub: 'Comfort & care always first' },
]

const ANATOMY_LABELS = [
  { y: '14%', label: 'Enamel',   color: '#a8ffe8', desc: 'Hardest tissue in the body' },
  { y: '32%', label: 'Dentin',   color: '#ffe066', desc: 'Warm ivory layer beneath enamel' },
  { y: '52%', label: 'Pulp',     color: '#ff8a65', desc: 'Vital nerve & blood supply' },
  { y: '72%', label: 'Cementum', color: '#c8b89a', desc: 'Root protective coating' },
]

export default function About() {
  return (
    <section id="about" className="section" style={{ background: '#fff', overflow: 'hidden' }}>
      <div className="container">
        <div style={{
          display: 'grid', gridTemplateColumns: '1fr 1fr',
          gap: 80, alignItems: 'center',
        }} className="about-grid">

          {/* ── Left: image panel ──────────────────────────── */}
          <motion.div {...{ ...inView, transition: { ...inView.transition, delay: 0 } }}
            style={{ position: 'relative' }}
          >
            <div style={{
              width: '100%', aspectRatio: '4/5',
              background: 'linear-gradient(160deg, #0b3d35 0%, #0c7a6a 60%, #12a38e 100%)',
              borderRadius: 28, overflow: 'hidden',
              position: 'relative',
              boxShadow: '0 24px 70px rgba(12,122,106,.35)',
            }}>
              {/* Grid overlay */}
              <div style={{
                position: 'absolute', inset: 0, opacity: .05, zIndex: 1, pointerEvents: 'none',
                backgroundImage: 'repeating-linear-gradient(0deg,rgba(255,255,255,.5) 0,rgba(255,255,255,.5) 1px,transparent 1px,transparent 44px),repeating-linear-gradient(90deg,rgba(255,255,255,.5) 0,rgba(255,255,255,.5) 1px,transparent 1px,transparent 44px)',
              }} />

              {/* Tooth anatomy illustration */}
              <div style={{ position: 'absolute', inset: 0, zIndex: 2 }}>
                <ToothAnatomyIllustration />
              </div>

              {/* Anatomy labels */}
              {ANATOMY_LABELS.map(({ y, label, color, desc }) => (
                <motion.div
                  key={label}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4 }}
                  style={{
                    position: 'absolute', right: 14, top: y, zIndex: 10,
                    display: 'flex', alignItems: 'center', gap: 8,
                  }}
                >
                  <div style={{
                    background: 'rgba(0,0,0,.35)', backdropFilter: 'blur(10px)',
                    border: `1px solid ${color}50`, borderRadius: 8,
                    padding: '4px 10px',
                  }}>
                    <div style={{ fontSize: '.68rem', fontWeight: 700, color, lineHeight: 1 }}>{label}</div>
                    <div style={{ fontSize: '.58rem', color: 'rgba(255,255,255,.55)', marginTop: 2 }}>{desc}</div>
                  </div>
                  <div style={{ width: 18, height: 1.5, background: color, opacity: 0.6 }} />
                </motion.div>
              ))}

              {/* Title badge */}
              <div style={{
                position: 'absolute', top: 16, left: 16, zIndex: 10,
                background: 'rgba(0,0,0,.38)', backdropFilter: 'blur(12px)',
                border: '1px solid rgba(168,255,232,.22)', borderRadius: 10,
                padding: '7px 14px', color: '#a8ffe8',
                fontSize: '.7rem', fontWeight: 700, letterSpacing: '.1em', textTransform: 'uppercase',
              }}>
                Tooth Anatomy
              </div>
            </div>

            {/* Floating badge — experience */}
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
              style={{
                position: 'absolute', bottom: -20, right: -20,
                background: 'var(--brand)', color: '#fff',
                padding: '18px 22px', borderRadius: 20,
                boxShadow: '0 10px 35px rgba(12,122,106,.45)',
                textAlign: 'center', zIndex: 10,
              }}
            >
              <div style={{ fontSize: '2.4rem', fontWeight: 900, lineHeight: 1 }}>10+</div>
              <div style={{ fontSize: '.7rem', opacity: .85, marginTop: 2 }}>Years of<br />Excellence</div>
            </motion.div>

            {/* Floating stat pill — smiles */}
            <motion.div
              animate={{ y: [0, -5, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
              style={{
                position: 'absolute', top: -16, left: -16, zIndex: 10,
                background: '#fff', padding: '14px 18px', borderRadius: 16,
                boxShadow: 'var(--shadow)',
                display: 'flex', alignItems: 'center', gap: 10,
              }}
            >
              <div style={{
                width: 40, height: 40, background: 'rgba(12,122,106,.10)',
                borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--brand)" strokeWidth="2">
                  <path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z" />
                </svg>
              </div>
              <div>
                <div style={{ fontWeight: 700, fontSize: '.88rem' }}>5,000+ Smiles</div>
                <div style={{ fontSize: '.73rem', color: 'var(--muted)' }}>Transformed with care</div>
              </div>
            </motion.div>
          </motion.div>

          {/* ── Right: content ─────────────────────────────── */}
          <motion.div {...{ ...inView, transition: { ...inView.transition, delay: 0.15 } }}>
            <div className="section-tag">
              <div className="section-tag-dot" />&nbsp;About Our Clinic
            </div>
            <h2 className="section-title">A Tradition of Trust &amp; Excellence in Dental Care</h2>
            <p className="section-sub">
              Located in the heart of Balussery, near the police station, Bright Dental Care has been a beacon of quality oral health for over a decade. We combine the warmth of a neighbourhood clinic with the precision of modern dentistry.
            </p>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14, margin: '28px 0' }}>
              {FEATS.map(({ icon, title, sub }, i) => (
                <motion.div key={i}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 + i * 0.08 }}
                  whileHover={{ y: -4, background: 'rgba(12,122,106,.07)' }}
                  style={{
                    display: 'flex', gap: 10, padding: '14px 16px',
                    background: 'var(--bg)', borderRadius: 14,
                    border: '1px solid var(--border)',
                    transition: 'background .2s, border-color .2s',
                    cursor: 'default',
                  }}
                >
                  <div style={{
                    width: 34, height: 34, background: '#fff', borderRadius: 9,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    boxShadow: '0 2px 10px rgba(12,122,106,.14)', flexShrink: 0,
                  }}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--brand)" strokeWidth="2">
                      <path d={icon} />
                    </svg>
                  </div>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: '.86rem' }}>{title}</div>
                    <div style={{ fontSize: '.76rem', color: 'var(--muted)' }}>{sub}</div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Stat row */}
            <div style={{ display: 'flex', gap: 24, margin: '24px 0', flexWrap: 'wrap' }}>
              {[['10+', 'Years'], ['5000+', 'Patients'], ['4', 'Specialists'], ['98%', 'Satisfaction']].map(([n, l], i) => (
                <motion.div key={i}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + i * 0.1 }}
                  style={{ textAlign: 'center' }}
                >
                  <div style={{ fontSize: '1.8rem', fontWeight: 900, color: 'var(--brand)', lineHeight: 1 }}>{n}</div>
                  <div style={{ fontSize: '.72rem', color: 'var(--muted)', marginTop: 2 }}>{l}</div>
                </motion.div>
              ))}
            </div>

            <motion.a href="#booking" className="btn btn-primary"
              whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
              Schedule a Consultation
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </motion.a>
          </motion.div>
        </div>
      </div>

      {/* Trust bar */}
      <div style={{ background: 'var(--bg)', marginTop: 80, padding: '28px 0', borderTop: '1px solid var(--border)' }}>
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-around', flexWrap: 'wrap', gap: 20 }}>
            {[
              { icon: 'M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z', title: 'ISO Certified', sub: 'Highest hygiene standards' },
              { icon: 'M13 10V3L4 14h7v7l9-11h-7z', title: 'Painless Procedures', sub: 'Advanced numbing techniques' },
              { icon: 'M9 3H5a2 2 0 00-2 2v4m6-6h10a2 2 0 012 2v4M9 3v11M5 14l4-4 4 4M3 7h18', title: 'Digital X-Ray', sub: 'Modern imaging technology' },
              { icon: 'M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2M9 7a4 4 0 100 8 4 4 0 000-8z', title: 'Expert Team', sub: '4 MDS Specialists' },
            ].map(({ icon, title, sub }, i) => (
              <motion.div key={i}
                initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                style={{ display: 'flex', alignItems: 'center', gap: 12 }}
              >
                <div style={{
                  width: 48, height: 48, background: 'rgba(12,122,106,.08)',
                  borderRadius: 14, display: 'flex', alignItems: 'center', justifyContent: 'center',
                  boxShadow: '0 2px 12px rgba(12,122,106,.1)',
                }}>
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="var(--brand)" strokeWidth="2">
                    <path d={icon} />
                  </svg>
                </div>
                <div>
                  <div style={{ fontWeight: 700, fontSize: '.94rem' }}>{title}</div>
                  <div style={{ fontSize: '.78rem', color: 'var(--muted)' }}>{sub}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .about-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  )
}

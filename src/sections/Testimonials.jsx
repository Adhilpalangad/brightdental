import React, { useState, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const REVIEWS = [
  { name: 'Ayesha R.',    init: 'A', color: '#0c7a6a', svc: 'Root Canal Patient',          text: 'The team at Bright Dental made my root canal experience completely painless. Dr. Nizamudheen was incredible — professional, gentle, and explained every step clearly.', stars: 5 },
  { name: 'Fathima N.',   init: 'F', color: '#2563eb', svc: 'Parent of Paediatric Patient', text: 'My daughter was terrified of dentists until we came here. Dr. Athul has such a warm approach with children — she actually looks forward to appointments now!', stars: 5 },
  { name: 'Salman K.',    init: 'S', color: '#ea580c', svc: 'Orthodontic Patient',          text: 'Got my braces done by Dr. Sajal. The whole orthodontic journey was smooth and the results are beyond what I expected. My smile has completely transformed.', stars: 5 },
  { name: 'Mohammed I.',  init: 'M', color: '#7c3aed', svc: 'Implant Patient',              text: 'Bright Dental Care is simply the best in Balussery. The clinic is spotlessly clean, the staff are kind, and Dr. Farha is truly exceptional at her work.', stars: 5 },
  { name: 'Riya Thomas',  init: 'R', color: '#db2777', svc: 'Whitening Patient',            text: 'I got professional teeth whitening done here and the results are amazing. Three shades lighter after one session! Very friendly staff and clean environment.', stars: 5 },
]

function Stars({ count }) {
  return (
    <div style={{ display: 'flex', gap: 2, marginBottom: 14 }}>
      {[...Array(count)].map((_, i) => (
        <motion.span key={i}
          initial={{ scale: 0 }} animate={{ scale: 1 }}
          transition={{ delay: i * 0.08, type: 'spring', stiffness: 260, damping: 20 }}
          style={{ color: '#f59e0b', fontSize: '1.05rem' }}
        >★</motion.span>
      ))}
    </div>
  )
}

export default function Testimonials() {
  const sliderRef = useRef()
  const [hoveredIdx, setHoveredIdx] = useState(null)

  return (
    <section id="testimonials" className="section" style={{
      background: 'linear-gradient(180deg, var(--bg) 0%, #ffffff 100%)',
      overflow: 'hidden',
    }}>
      <div className="container">
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 48, flexWrap: 'wrap', gap: 20 }}>
          <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <div className="section-tag"><div className="section-tag-dot" />&nbsp;Patient Stories</div>
            <h2 className="section-title">What Our Patients Say</h2>
          </motion.div>

          {/* Rating badge */}
          <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <motion.div
              whileHover={{ scale: 1.05 }}
              style={{
                display: 'flex', alignItems: 'center', gap: 12,
                background: '#fff', padding: '14px 20px', borderRadius: 99,
                boxShadow: '0 4px 22px rgba(12,122,106,.12)',
                border: '1px solid var(--border)',
              }}
            >
              <div style={{ color: '#f59e0b', fontSize: '1.2rem', letterSpacing: 1 }}>★★★★★</div>
              <div>
                <div style={{ fontWeight: 800, fontSize: '1.1rem', lineHeight: 1 }}>4.9 / 5</div>
                <div style={{ fontSize: '.72rem', color: 'var(--muted)', marginTop: 2 }}>Google · Patient Reviews</div>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Review slider */}
        <div ref={sliderRef} style={{
          display: 'flex', gap: 22, overflowX: 'auto', paddingBottom: 16,
          scrollSnapType: 'x mandatory', WebkitOverflowScrolling: 'touch',
          scrollbarWidth: 'thin', scrollbarColor: 'var(--brand) transparent',
          cursor: 'grab',
        }}>
          {REVIEWS.map(({ name, init, svc, text, stars, color }, i) => (
            <motion.div key={i}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.09 }}
              whileHover={{ y: -6 }}
              onHoverStart={() => setHoveredIdx(i)}
              onHoverEnd={() => setHoveredIdx(null)}
              style={{
                minWidth: 340, maxWidth: 340, background: '#fff',
                borderRadius: 'var(--radius)', padding: '28px',
                border: `1.5px solid ${hoveredIdx === i ? color : 'var(--border)'}`,
                boxShadow: hoveredIdx === i ? `0 16px 48px ${color}20` : '0 4px 20px rgba(12,122,106,.07)',
                scrollSnapAlign: 'start', flexShrink: 0,
                transition: 'border-color .3s, box-shadow .3s',
                position: 'relative', overflow: 'hidden',
              }}
            >
              {/* Colored top accent */}
              <div style={{
                position: 'absolute', top: 0, left: 0, right: 0, height: 3,
                background: `linear-gradient(90deg, ${color}, ${color}55)`,
              }} />

              <Stars count={stars} />

              {/* Quote mark */}
              <span style={{
                fontSize: '3rem', lineHeight: 0, verticalAlign: '-0.5em',
                color, opacity: 0.2, fontFamily: 'Georgia, serif', marginRight: 2, float: 'left',
              }}>"</span>
              <p style={{
                fontSize: '.88rem', color: 'var(--text)', lineHeight: 1.80,
                marginBottom: 20, fontStyle: 'italic',
              }}>
                {text}
              </p>

              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <div style={{
                  width: 44, height: 44, borderRadius: '50%',
                  background: `linear-gradient(135deg, ${color}cc, ${color})`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  color: '#fff', fontWeight: 700, fontSize: '1.0rem', flexShrink: 0,
                  boxShadow: `0 4px 14px ${color}44`,
                }}>{init}</div>
                <div>
                  <div style={{ fontWeight: 700, fontSize: '.9rem' }}>{name}</div>
                  <div style={{ fontSize: '.74rem', color: 'var(--muted)' }}>{svc}</div>
                </div>
                {/* Verified checkmark */}
                <div style={{ marginLeft: 'auto' }}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" style={{ opacity: 0.6 }}>
                    <path d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </div>
              </div>
            </motion.div>
          ))}

          {/* Leave review card */}
          <motion.a href="#booking"
            whileHover={{ y: -6, scale: 1.02 }}
            style={{
              minWidth: 280, background: 'rgba(12,122,106,.04)',
              border: '2px dashed var(--border)', borderRadius: 'var(--radius)',
              padding: '28px', display: 'flex', flexDirection: 'column',
              alignItems: 'center', justifyContent: 'center', gap: 12,
              flexShrink: 0, cursor: 'pointer', textDecoration: 'none',
              scrollSnapAlign: 'start',
              transition: 'border-color .3s, background .3s',
            }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--brand)'; e.currentTarget.style.background = 'rgba(12,122,106,.07)' }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.background = 'rgba(12,122,106,.04)' }}
          >
            <motion.div
              animate={{ y: [0, -4, 0] }} transition={{ duration: 2, repeat: Infinity }}
            >
              <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="var(--brand)" strokeWidth="1.5">
                <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" />
              </svg>
            </motion.div>
            <div style={{ fontWeight: 700, fontSize: '.9rem', color: 'var(--brand)', textAlign: 'center' }}>
              Visit Us & Share<br />Your Experience
            </div>
            <div style={{ fontSize: '.76rem', color: 'var(--muted)', textAlign: 'center' }}>
              Your story inspires others to smile
            </div>
          </motion.a>
        </div>

        {/* Scroll hint */}
        <motion.div
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
          style={{ textAlign: 'center', marginTop: 18, color: 'var(--muted)', fontSize: '.74rem' }}
        >
          ← Swipe or scroll to see more reviews →
        </motion.div>
      </div>
    </section>
  )
}

import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const ITEMS = [
  { label: 'Smile Makeover',  span: 2, color: '#c9ece7' },
  { label: 'Teeth Whitening', span: 1, color: '#d5e8f5' },
  { label: 'Orthodontics',    span: 1, color: '#ece9c9' },
  { label: 'Dental Implant',  span: 1, color: '#e9c9d5' },
  { label: 'Root Canal',      span: 1, color: '#c9d5e9' },
  { label: 'Clinic Interior', span: 2, color: '#d5ece9' },
]

// SVG icons for each gallery item type
const ICONS = {
  'Smile Makeover':  'M12 22c0 0 8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z M8 12l3 3 5-5',
  'Teeth Whitening': 'M12 2C8.5 2 5 4.5 4 8.5C3 12.5 3.5 15.5 5 19C6.5 22.5 7 26 9 27C10 27.5 10.5 26 11 24C11.5 22.5 12 21 12 21C12 21 12.5 22.5 13 24C13.5 26 14 27.5 15 27C17 26 17.5 22.5 19 19C20.5 15.5 21 12.5 20 8.5C19 4.5 15.5 2 12 2Z',
  'Orthodontics':    'M5 3l14 0M5 21l14 0M12 3C12 3 6 8 6 12C6 16 12 21 12 21C12 21 18 16 18 12C18 8 12 3 12 3z',
  'Dental Implant':  'M12 2v20M4 12l16 0M4 7l16 0M4 17l16 0',
  'Root Canal':      'M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z',
  'Clinic Interior': 'M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z M9 22V12h6v10',
}

export default function Gallery() {
  const [hovered, setHovered] = useState(null)

  return (
    <section id="gallery" className="section" style={{ background: '#fff', overflow: 'hidden' }}>
      <div className="container">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} style={{ textAlign: 'center', marginBottom: 52 }}
        >
          <div className="section-tag" style={{ display: 'inline-flex' }}>
            <div className="section-tag-dot" />&nbsp;Our Work
          </div>
          <h2 className="section-title">Results &amp; Gallery</h2>
          <p className="section-sub" style={{ maxWidth: 500, margin: '0 auto' }}>
            Before &amp; after images and clinic photos — real case images can be added here by our clinic team.
          </p>
        </motion.div>

        {/* Mosaic grid */}
        <div style={{
          display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)',
          gridAutoRows: '210px', gap: 16,
        }}>
          {ITEMS.map(({ label, span, color }, i) => {
            const isHovered = hovered === i
            return (
              <motion.div key={i}
                initial={{ opacity: 0, scale: 0.94 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                onHoverStart={() => setHovered(i)}
                onHoverEnd={() => setHovered(null)}
                whileHover={{ scale: 1.02 }}
                style={{
                  gridColumn: `span ${span}`,
                  borderRadius: 18, overflow: 'hidden', cursor: 'pointer',
                  position: 'relative',
                  boxShadow: isHovered ? '0 16px 48px rgba(0,0,0,.12)' : '0 2px 14px rgba(0,0,0,.06)',
                  transition: 'box-shadow .35s',
                }}
              >
                {/* Background gradient */}
                <div style={{
                  position: 'absolute', inset: 0,
                  background: `linear-gradient(135deg, ${color} 0%, #f5faf9 100%)`,
                }} />

                {/* Dot pattern */}
                <div style={{
                  position: 'absolute', inset: 0,
                  backgroundImage: 'radial-gradient(circle, rgba(12,122,106,.07) 1px, transparent 1px)',
                  backgroundSize: '22px 22px',
                }} />

                {/* Diagonal stripes on hover */}
                <motion.div
                  animate={{ opacity: isHovered ? 0.04 : 0 }}
                  style={{
                    position: 'absolute', inset: 0,
                    backgroundImage: 'repeating-linear-gradient(45deg, #0c7a6a 0, #0c7a6a 1px, transparent 1px, transparent 12px)',
                    transition: 'opacity .3s',
                  }}
                />

                {/* Center content */}
                <div style={{
                  position: 'absolute', inset: 0,
                  display: 'flex', flexDirection: 'column',
                  alignItems: 'center', justifyContent: 'center', gap: 8,
                }}>
                  <motion.div
                    animate={{ y: isHovered ? -4 : 0, scale: isHovered ? 1.1 : 1 }}
                    style={{ opacity: isHovered ? 0.55 : 0.3, transition: 'opacity .3s' }}
                  >
                    <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="var(--brand)" strokeWidth="1.4">
                      <path d={ICONS[label] || 'M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z'} />
                    </svg>
                  </motion.div>
                  <div style={{
                    fontSize: '.72rem', color: 'var(--muted)', fontWeight: 500,
                    opacity: isHovered ? 0.8 : 0.5, transition: 'opacity .3s',
                  }}>
                    {label} — Photo coming soon
                  </div>
                </div>

                {/* Hover label pill */}
                <AnimatePresence>
                  {isHovered && (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 8 }}
                      style={{
                        position: 'absolute', bottom: 14, left: 14,
                        background: 'rgba(255,255,255,.95)', backdropFilter: 'blur(10px)',
                        padding: '5px 14px', borderRadius: 99,
                        fontSize: '.73rem', fontWeight: 700, color: 'var(--brand)',
                        boxShadow: '0 4px 16px rgba(12,122,106,.15)',
                      }}
                    >{label}</motion.div>
                  )}
                </AnimatePresence>

                {/* Top-right tag */}
                <div style={{
                  position: 'absolute', top: 12, right: 12,
                  background: 'rgba(255,255,255,.75)', backdropFilter: 'blur(8px)',
                  padding: '3px 10px', borderRadius: 99,
                  fontSize: '.64rem', fontWeight: 600, color: 'var(--muted)',
                }}>
                  {label}
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* Info note */}
        <motion.div
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
          style={{
            marginTop: 24, textAlign: 'center',
            background: 'rgba(12,122,106,.04)', border: '1px dashed var(--border)',
            borderRadius: 12, padding: '14px 20px',
            fontSize: '.82rem', color: 'var(--muted)',
          }}
        >
          <strong style={{ color: 'var(--brand)' }}>For clinic team:</strong> Replace placeholder tiles with actual before/after images using standard{' '}
          <code style={{ background: 'rgba(12,122,106,.08)', padding: '1px 6px', borderRadius: 4 }}>&lt;img&gt;</code> tags.
        </motion.div>
      </div>

      <style>{`
        @media (max-width: 700px) {
          #gallery .container > div:nth-child(2) { grid-template-columns: 1fr 1fr !important; grid-auto-rows: 160px !important; }
          #gallery .container > div:nth-child(2) > div { grid-column: span 1 !important; }
        }
        @media (max-width: 480px) {
          #gallery .container > div:nth-child(2) { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  )
}

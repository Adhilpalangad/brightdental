import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import ServiceIcon from '../three/ServiceIcon'

const SERVICES = [
  { id: 'whitening', num: '01', title: 'Teeth Whitening',        desc: 'Professional laser & bleaching treatments that brighten your smile by several shades safely and quickly — in a single session.', tag: '60 min session',         type: 'whitening', color: '#ffe066' },
  { id: 'braces',    num: '02', title: 'Braces & Orthodontics',  desc: 'Metal braces, clear aligners and retainers — supervised by MDS Orthodontist Dr. Sajal K K for a perfectly aligned smile.',    tag: 'Specialist: Dr. Sajal', type: 'braces',    color: '#a8ffe8' },
  { id: 'implant',   num: '03', title: 'Dental Implants',        desc: 'Permanent, natural-looking tooth replacements using titanium implants — restoring full function and aesthetics for life.',          tag: 'Lifetime result',       type: 'implant',   color: '#c8b8ff' },
  { id: 'rootcanal', num: '04', title: 'Root Canal Treatment',   desc: 'Virtually painless endodontic therapy to save infected teeth — eliminating pain and preventing further damage with precision.',    tag: 'Pain-free procedure',   type: 'rootcanal', color: '#ff8a65' },
  { id: 'smile',     num: '05', title: 'Smile Makeover',         desc: 'A complete transformation combining veneers, whitening, contouring and implants — curated to your unique smile goals.',           tag: 'Full transformation',   type: 'smile',     color: '#12a38e' },
  { id: 'paedo',     num: '06', title: 'Paediatric Dentistry',   desc: 'Gentle, child-friendly care for infants to teens by specialist Dr. Athul S Nath. Every visit is comfortable and stress-free.',  tag: 'Specialist: Dr. Athul', type: 'paedo',     color: '#ffb3c6' },
]

export default function Services() {
  const [active, setActive] = useState(null)

  return (
    <section id="services" className="section" style={{ background: '#fff', overflow: 'hidden' }}>
      {/* Background blobs */}
      <div style={{
        position: 'absolute', top: -200, right: -200, width: 600, height: 600,
        borderRadius: '50%', background: 'radial-gradient(circle, rgba(12,122,106,.04), transparent 70%)',
        pointerEvents: 'none',
      }} />

      <div className="container" style={{ position: 'relative' }}>
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: 40, marginBottom: 60, flexWrap: 'wrap' }}>
          <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <div className="section-tag"><div className="section-tag-dot" />&nbsp;What We Offer</div>
            <h2 className="section-title">Comprehensive Dental Services</h2>
          </motion.div>
          <motion.p initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
            className="section-sub" style={{ maxWidth: 340, margin: 0 }}>
            Every treatment under one roof, delivered by specialists with years of experience.
          </motion.p>
        </div>

        {/* Service cards grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 26 }} className="services-grid">
          {SERVICES.map(({ id, num, title, desc, tag, type, color }, i) => (
            <motion.div key={id}
              initial={{ opacity: 0, y: 44 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.09, duration: 0.58 }}
              whileHover={{ y: -8 }}
              onHoverStart={() => setActive(id)}
              onHoverEnd={() => setActive(null)}
              style={{
                background: active === id ? '#fff' : 'var(--bg)',
                border: `1.5px solid ${active === id ? color : 'var(--border)'}`,
                borderRadius: 'var(--radius)',
                overflow: 'hidden', cursor: 'pointer',
                boxShadow: active === id ? `0 20px 60px ${color}28` : 'none',
                transition: 'background .3s, border-color .3s, box-shadow .35s, transform .35s',
                position: 'relative',
              }}
            >
              {/* Color accent bar */}
              <motion.div
                animate={{ scaleX: active === id ? 1 : 0, height: active === id ? 3 : 3 }}
                initial={{ scaleX: 0 }}
                style={{
                  position: 'absolute', top: 0, left: 0, right: 0, height: 3,
                  background: `linear-gradient(90deg, ${color}, ${color}88)`,
                  transformOrigin: 'left',
                }}
                transition={{ duration: 0.32 }}
              />

              {/* Number watermark */}
              <div style={{
                position: 'absolute', top: 8, right: 16,
                fontSize: '3.5rem', fontWeight: 900, lineHeight: 1,
                color: active === id ? color : 'var(--brand)',
                opacity: active === id ? 0.12 : 0.06,
                transition: 'opacity .3s, color .3s',
                fontFamily: "'Playfair Display', serif",
              }}>{num}</div>

              {/* 3D Icon Canvas */}
              <div style={{
                background: active === id
                  ? `linear-gradient(160deg, ${color}18, ${color}08)`
                  : 'linear-gradient(160deg,rgba(12,122,106,.04),rgba(12,122,106,.01))',
                transition: 'background .3s',
              }}>
                <ServiceIcon type={type} height={170} />
              </div>

              <div style={{ padding: '18px 24px 26px' }}>
                {/* Tag pill */}
                <div style={{
                  display: 'inline-block',
                  background: active === id ? `${color}1a` : 'rgba(12,122,106,.08)',
                  color: active === id ? color : 'var(--brand)',
                  fontSize: '.66rem', fontWeight: 700,
                  padding: '3px 10px', borderRadius: 99, marginBottom: 10,
                  transition: 'background .3s, color .3s',
                }}>{tag}</div>

                <h3 style={{ fontSize: '1.06rem', fontWeight: 700, marginBottom: 8, lineHeight: 1.3 }}>{title}</h3>
                <p style={{ fontSize: '.82rem', color: 'var(--muted)', lineHeight: 1.74 }}>{desc}</p>

                <motion.div
                  animate={{ opacity: active === id ? 1 : 0, x: active === id ? 0 : -10 }}
                  transition={{ duration: 0.22 }}
                  style={{
                    display: 'flex', alignItems: 'center', gap: 6, marginTop: 14,
                    fontSize: '.8rem', fontWeight: 700,
                    color: active === id ? color : 'var(--brand)',
                  }}
                >
                  Learn more
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          style={{ textAlign: 'center', marginTop: 52 }}
        >
          <motion.a href="#booking" className="btn btn-primary"
            whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}>
            Book Any Service
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </motion.a>
        </motion.div>
      </div>

      <style>{`
        #services { position: relative; }
        @media (max-width: 1024px) {
          .services-grid { grid-template-columns: repeat(2, 1fr) !important; }
        }
        @media (max-width: 600px) {
          .services-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  )
}

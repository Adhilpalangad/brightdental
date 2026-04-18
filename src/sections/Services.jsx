import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  WhiteningIllustration,
  BracesIllustration,
  ImplantIllustration,
  RootCanalIllustration,
  SmileIllustration,
  PaedoIllustration,
} from '../components/Illustrations'

/* ── Dental SVG icons (inline, no Three.js) ─────────────────── */
function ToothWhiteningIcon({ color }) {
  return (
    <svg width="64" height="64" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M32 8C24 8 19 13 19 21C19 27 21 32 23 38C24.5 43 26 47 32 47C38 47 39.5 43 41 38C43 32 45 27 45 21C45 13 40 8 32 8Z"
        fill={`${color}22`} stroke={color} strokeWidth="2.5" strokeLinejoin="round"/>
      <line x1="32" y1="4" x2="32" y2="1" stroke={color} strokeWidth="2" strokeLinecap="round"/>
      <line x1="22" y1="6" x2="20" y2="4" stroke={color} strokeWidth="2" strokeLinecap="round"/>
      <line x1="42" y1="6" x2="44" y2="4" stroke={color} strokeWidth="2" strokeLinecap="round"/>
      <line x1="16" y1="14" x2="14" y2="12" stroke={color} strokeWidth="2" strokeLinecap="round"/>
      <line x1="48" y1="14" x2="50" y2="12" stroke={color} strokeWidth="2" strokeLinecap="round"/>
      <circle cx="32" cy="26" r="4" fill={color} opacity="0.35"/>
    </svg>
  )
}

function BracesIcon({ color }) {
  return (
    <svg width="64" height="64" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M32 8C24 8 19 13 19 21C19 27 21 32 23 38C24.5 43 26 47 32 47C38 47 39.5 43 41 38C43 32 45 27 45 21C45 13 40 8 32 8Z"
        fill={`${color}20`} stroke={color} strokeWidth="2.5" strokeLinejoin="round"/>
      {/* Wire */}
      <path d="M20 28 Q32 24 44 28" stroke={color} strokeWidth="2" fill="none" strokeLinecap="round"/>
      {/* Brackets */}
      <rect x="21" y="25" width="6" height="6" rx="1" fill={`${color}55`} stroke={color} strokeWidth="1.5"/>
      <rect x="29" y="24" width="6" height="6" rx="1" fill={`${color}55`} stroke={color} strokeWidth="1.5"/>
      <rect x="37" y="25" width="6" height="6" rx="1" fill={`${color}55`} stroke={color} strokeWidth="1.5"/>
    </svg>
  )
}

function ImplantIcon({ color }) {
  return (
    <svg width="64" height="64" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Crown */}
      <path d="M22 22C22 15 26.5 10 32 10C37.5 10 42 15 42 22C42 28 39 32 37 36H27C25 32 22 28 22 22Z"
        fill={`${color}22`} stroke={color} strokeWidth="2.5" strokeLinejoin="round"/>
      {/* Abutment */}
      <rect x="29" y="36" width="6" height="5" rx="1" fill={`${color}50`} stroke={color} strokeWidth="1.5"/>
      {/* Implant screw */}
      <rect x="30" y="41" width="4" height="14" rx="2" fill={`${color}30`} stroke={color} strokeWidth="1.5"/>
      {[44, 47, 50, 53].map(y => (
        <line key={y} x1="30" y1={y} x2="34" y2={y} stroke={color} strokeWidth="1.2" opacity="0.7"/>
      ))}
    </svg>
  )
}

function RootCanalIcon({ color }) {
  return (
    <svg width="64" height="64" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Tooth outline (translucent) */}
      <path d="M32 8C24 8 19 13 19 21C19 27 21 32 23 38C24.5 43 26 47 32 47C38 47 39.5 43 41 38C43 32 45 27 45 21C45 13 40 8 32 8Z"
        fill={`${color}18`} stroke={color} strokeWidth="2.5" strokeLinejoin="round" strokeDasharray="4 2"/>
      {/* Nerve canal */}
      <line x1="32" y1="12" x2="32" y2="44" stroke={color} strokeWidth="3" strokeLinecap="round"/>
      {/* Apex */}
      <circle cx="32" cy="44" r="3.5" fill={color} opacity="0.7"/>
      {/* Nerve top */}
      <circle cx="32" cy="14" r="3" fill={color}/>
      {/* Pain lines */}
      <line x1="38" y1="18" x2="42" y2="15" stroke={color} strokeWidth="1.5" strokeLinecap="round" opacity="0.6"/>
      <line x1="38" y1="24" x2="43" y2="23" stroke={color} strokeWidth="1.5" strokeLinecap="round" opacity="0.5"/>
    </svg>
  )
}

function SmileMakeoverIcon({ color }) {
  return (
    <svg width="64" height="64" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Smile arc of teeth */}
      {[
        { x: 14, y: 28, w: 7, h: 11, rx: 2, rot: -20 },
        { x: 22, y: 22, w: 7, h: 13, rx: 2, rot: -10 },
        { x: 30, y: 20, w: 8, h: 14, rx: 2, rot: 0 },
        { x: 38, y: 22, w: 7, h: 13, rx: 2, rot: 10 },
        { x: 46, y: 28, w: 7, h: 11, rx: 2, rot: 20 },
      ].map(({ x, y, w, h, rx, rot }, i) => (
        <rect key={i}
          x={x} y={y} width={w} height={h} rx={rx}
          fill={`${color}30`} stroke={color} strokeWidth="2"
          style={{ transformOrigin: `${x + w / 2}px ${y + h}px`, transform: `rotate(${rot}deg)` }}
        />
      ))}
      {/* Smile gum line */}
      <path d="M13 36 Q32 48 51 36" stroke={color} strokeWidth="2.5" fill="none" strokeLinecap="round"/>
      {/* Sparkles */}
      <path d="M8 12 L9 9 L10 12 L13 13 L10 14 L9 17 L8 14 L5 13 Z" fill={color} opacity="0.8"/>
      <path d="M54 10 L55 8 L56 10 L58 11 L56 12 L55 14 L54 12 L52 11 Z" fill={color} opacity="0.7"/>
    </svg>
  )
}

function PaedoIcon({ color }) {
  return (
    <svg width="64" height="64" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Baby tooth — rounder, cuter */}
      <path d="M32 10C25 10 20 15 20 22C20 27.5 22 31.5 23.5 36C25 40.5 26.5 44 32 44C37.5 44 39 40.5 40.5 36C42 31.5 44 27.5 44 22C44 15 39 10 32 10Z"
        fill={`${color}25`} stroke={color} strokeWidth="2.5" strokeLinejoin="round"/>
      {/* Blush cheeks */}
      <circle cx="24" cy="30" r="4" fill="#ffb3c6" opacity="0.65"/>
      <circle cx="40" cy="30" r="4" fill="#ffb3c6" opacity="0.65"/>
      {/* Smile */}
      <path d="M27 36 Q32 40 37 36" stroke={color} strokeWidth="2" fill="none" strokeLinecap="round"/>
      {/* Star decoration */}
      <path d="M50 8 L51 5 L52 8 L55 9 L52 10 L51 13 L50 10 L47 9 Z" fill={color} opacity="0.85"/>
      {/* Small heart */}
      <path d="M32 18 C32 18 29 15 27 17 C25 19 27 22 32 25 C37 22 39 19 37 17 C35 15 32 18 32 18 Z"
        fill={color} opacity="0.5"/>
    </svg>
  )
}

const SERVICE_ICONS = {
  whitening: ToothWhiteningIcon,
  braces:    BracesIcon,
  implant:   ImplantIcon,
  rootcanal: RootCanalIcon,
  smile:     SmileMakeoverIcon,
  paedo:     PaedoIcon,
}

const SERVICE_ILLUSTRATIONS = {
  whitening: WhiteningIllustration,
  braces:    BracesIllustration,
  implant:   ImplantIllustration,
  rootcanal: RootCanalIllustration,
  smile:     SmileIllustration,
  paedo:     PaedoIllustration,
}

const SERVICES = [
  { id: 'whitening', num: '01', title: 'Teeth Whitening',       desc: 'Professional laser & bleaching treatments that brighten your smile by several shades safely and quickly — in a single session.', tag: '60 min session',         type: 'whitening', color: '#d4a017' },
  { id: 'braces',    num: '02', title: 'Braces & Orthodontics', desc: 'Metal braces, clear aligners and retainers — supervised by MDS Orthodontist Dr. Sajal K K for a perfectly aligned smile.',    tag: 'Specialist: Dr. Sajal', type: 'braces',    color: '#0c7a6a' },
  { id: 'implant',   num: '03', title: 'Dental Implants',       desc: 'Permanent, natural-looking tooth replacements using titanium implants — restoring full function and aesthetics for life.',          tag: 'Lifetime result',       type: 'implant',   color: '#7c5abf' },
  { id: 'rootcanal', num: '04', title: 'Root Canal Treatment',  desc: 'Virtually painless endodontic therapy to save infected teeth — eliminating pain and preventing further damage with precision.',    tag: 'Pain-free procedure',   type: 'rootcanal', color: '#c85a2a' },
  { id: 'smile',     num: '05', title: 'Smile Makeover',        desc: 'A complete transformation combining veneers, whitening, contouring and implants — curated to your unique smile goals.',           tag: 'Full transformation',   type: 'smile',     color: '#0c7a6a' },
  { id: 'paedo',     num: '06', title: 'Paediatric Dentistry',  desc: 'Gentle, child-friendly care for infants to teens by specialist Dr. Athul S Nath. Every visit is comfortable and stress-free.',  tag: 'Specialist: Dr. Athul', type: 'paedo',     color: '#b5366e' },
]

export default function Services() {
  const [active, setActive] = useState(null)

  return (
    <section id="services" className="section" style={{ background: '#fff', overflow: 'hidden' }}>
      {/* Background blob */}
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

        {/* Cards grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 26 }} className="services-grid">
          {SERVICES.map(({ id, num, title, desc, tag, type, color }, i) => {
            const Icon = SERVICE_ICONS[type] || ToothWhiteningIcon
            const Illustration = SERVICE_ILLUSTRATIONS[type] || WhiteningIllustration
            const isActive = active === id
            return (
              <motion.div key={id}
                initial={{ opacity: 0, y: 44 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.09, duration: 0.58 }}
                whileHover={{ y: -8 }}
                onHoverStart={() => setActive(id)}
                onHoverEnd={() => setActive(null)}
                style={{
                  background: isActive ? '#fff' : 'var(--bg)',
                  border: `1.5px solid ${isActive ? color : 'var(--border)'}`,
                  borderRadius: 'var(--radius)',
                  overflow: 'hidden', cursor: 'pointer',
                  boxShadow: isActive ? `0 20px 60px ${color}28` : 'none',
                  transition: 'background .3s, border-color .3s, box-shadow .35s, transform .35s',
                  position: 'relative',
                }}
              >
                {/* Color accent bar */}
                <motion.div
                  animate={{ scaleX: isActive ? 1 : 0 }}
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
                  color: isActive ? color : 'var(--brand)',
                  opacity: isActive ? 0.12 : 0.06,
                  transition: 'opacity .3s, color .3s',
                  fontFamily: "'Playfair Display', serif",
                }}>{num}</div>

                {/* Illustration area */}
                <motion.div
                  animate={{ scale: isActive ? 1.03 : 1 }}
                  transition={{ duration: 0.3 }}
                  style={{
                    background: isActive
                      ? `linear-gradient(160deg, ${color}14, ${color}06)`
                      : 'linear-gradient(160deg,rgba(12,122,106,.03),rgba(12,122,106,.01))',
                    transition: 'background .3s',
                    overflow: 'hidden',
                    borderRadius: '0 0 0 0',
                    height: 180,
                    display: 'flex', alignItems: 'center',
                  }}
                >
                  <Illustration />
                </motion.div>

                <div style={{ padding: '18px 24px 26px' }}>
                  {/* Tag pill */}
                  <div style={{
                    display: 'inline-block',
                    background: isActive ? `${color}1a` : 'rgba(12,122,106,.08)',
                    color: isActive ? color : 'var(--brand)',
                    fontSize: '.66rem', fontWeight: 700,
                    padding: '3px 10px', borderRadius: 99, marginBottom: 10,
                    transition: 'background .3s, color .3s',
                  }}>{tag}</div>

                  <h3 style={{ fontSize: '1.06rem', fontWeight: 700, marginBottom: 8, lineHeight: 1.3 }}>{title}</h3>
                  <p style={{ fontSize: '.82rem', color: 'var(--muted)', lineHeight: 1.74 }}>{desc}</p>

                  <motion.div
                    animate={{ opacity: isActive ? 1 : 0, x: isActive ? 0 : -10 }}
                    transition={{ duration: 0.22 }}
                    style={{
                      display: 'flex', alignItems: 'center', gap: 6, marginTop: 14,
                      fontSize: '.8rem', fontWeight: 700,
                      color: isActive ? color : 'var(--brand)',
                    }}
                  >
                    Learn more
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M5 12h14M12 5l7 7-7 7" />
                    </svg>
                  </motion.div>
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* When image loads, hide the SVG fallback for that card */}
        <style>{`
          img[src^="/images/services/"]:not([style*="display: none"]) + div { display: none !important; }
        `}</style>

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

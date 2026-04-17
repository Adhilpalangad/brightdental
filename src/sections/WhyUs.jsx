import React from 'react'
import { motion } from 'framer-motion'

const CARDS = [
  {
    icon: 'M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z',
    title: 'Sterile & Safe', desc: 'Strict sterilisation protocols and single-use instruments ensure zero cross-contamination risk every single visit.',
    color: '#a8ffe8',
  },
  {
    icon: 'M9 3H5a2 2 0 00-2 2v4m6-6h10a2 2 0 012 2v4M9 3v11M5 14l4-4 4 4M3 7h18',
    title: 'Advanced Technology', desc: 'Digital X-rays, intraoral cameras, and CAD/CAM systems for accurate diagnosis and faster, better treatments.',
    color: '#60a5fa',
  },
  {
    icon: 'M13 10V3L4 14h7v7l9-11h-7z',
    title: 'Virtually Painless', desc: 'Latest numbing techniques and sedation options so you feel comfortable and relaxed throughout every procedure.',
    color: '#ffe066',
  },
  {
    icon: 'M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z',
    title: 'Certified Specialists', desc: 'Every doctor holds MDS qualifications from recognised institutions, with ongoing continuing education.',
    color: '#f9a8d4',
  },
]

const STATS = [['98%', 'Patient Satisfaction'], ['5000+', 'Treatments Done'], ['10+', 'Years in Balussery'], ['4', 'MDS Specialists']]

export default function WhyUs() {
  return (
    <section id="why" className="section" style={{
      background: 'linear-gradient(135deg, #061e1a 0%, #0b3d35 55%, #0c7a6a 100%)',
      position: 'relative', overflow: 'hidden',
    }}>
      {/* Background decorations */}
      <div style={{
        position: 'absolute', inset: 0, pointerEvents: 'none',
        backgroundImage: 'radial-gradient(circle at 12% 50%, rgba(168,255,232,.06), transparent 45%), radial-gradient(circle at 88% 15%, rgba(255,255,255,.03), transparent 38%)',
      }} />
      {/* Grid */}
      <div style={{
        position: 'absolute', inset: 0, opacity: .03, pointerEvents: 'none',
        backgroundImage: 'repeating-linear-gradient(0deg,rgba(168,255,232,.8) 0,rgba(168,255,232,.8) 1px,transparent 1px,transparent 60px),repeating-linear-gradient(90deg,rgba(168,255,232,.8) 0,rgba(168,255,232,.8) 1px,transparent 1px,transparent 60px)',
      }} />

      {/* Floating decorative circles */}
      {[{top:'5%',left:'5%',s:200},{bottom:'10%',right:'8%',s:280},{top:'50%',left:'55%',s:150}].map(({top,left,bottom,right,s},i)=>(
        <motion.div key={i}
          animate={{ scale:[1,1.1,1], opacity:[0.04,0.08,0.04] }}
          transition={{ duration: 6+i*2, repeat:Infinity, ease:'easeInOut' }}
          style={{
            position:'absolute', width:s, height:s, borderRadius:'50%',
            border:'1px solid rgba(168,255,232,.15)',
            top, left, bottom, right, pointerEvents:'none',
          }}
        />
      ))}

      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} style={{ textAlign: 'center', marginBottom: 68 }}
        >
          <div className="section-tag" style={{ background: 'rgba(255,255,255,.09)', color: 'rgba(255,255,255,.85)', borderColor: 'rgba(255,255,255,.12)' }}>
            <div className="section-tag-dot" style={{ background: '#a8ffe8', boxShadow: '0 0 6px #a8ffe8' }} />
            &nbsp;Why Choose Us
          </div>
          <h2 className="section-title" style={{ color: '#fff' }}>The Bright Dental Difference</h2>
          <p className="section-sub" style={{ color: 'rgba(255,255,255,.52)', maxWidth: 500, margin: '0 auto' }}>
            We don't just treat teeth — we create experiences that make you want to come back.
          </p>
        </motion.div>

        {/* Cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 22 }} className="why-grid">
          {CARDS.map(({ icon, title, desc, color }, i) => (
            <motion.div key={i}
              initial={{ opacity: 0, y: 44 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.10, duration: 0.62 }}
              whileHover={{ y: -8, background: 'rgba(255,255,255,.12)' }}
              style={{
                background: 'rgba(255,255,255,.06)', backdropFilter: 'blur(12px)',
                border: '1px solid rgba(255,255,255,.10)',
                borderRadius: 'var(--radius)', padding: '34px 24px',
                textAlign: 'center', transition: 'background .3s, transform .3s',
                position: 'relative', overflow: 'hidden',
              }}
            >
              {/* Colored corner accent */}
              <div style={{
                position: 'absolute', top: 0, left: 0, right: 0, height: 3,
                background: `linear-gradient(90deg, ${color}, transparent)`,
                opacity: 0.6,
              }} />

              <motion.div
                whileHover={{ scale: 1.12 }}
                animate={{ boxShadow: [`0 0 0px ${color}00`, `0 0 20px ${color}44`, `0 0 0px ${color}00`] }}
                transition={{ duration: 3, repeat: Infinity, delay: i * 0.5 }}
                style={{
                  width: 66, height: 66, background: 'rgba(255,255,255,.08)',
                  borderRadius: 20, margin: '0 auto 20px',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  border: `1px solid ${color}30`,
                  transition: 'background .3s',
                }}
              >
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8">
                  <path d={icon} />
                </svg>
              </motion.div>

              <h3 style={{ color: '#fff', fontSize: '1.01rem', fontWeight: 700, marginBottom: 11 }}>{title}</h3>
              <p style={{ color: 'rgba(255,255,255,.52)', fontSize: '.82rem', lineHeight: 1.76 }}>{desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Stats bar */}
        <motion.div
          initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ delay: 0.5 }}
          style={{
            display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)',
            gap: 0, marginTop: 64,
            background: 'rgba(255,255,255,.06)', backdropFilter: 'blur(12px)',
            border: '1px solid rgba(255,255,255,.10)', borderRadius: 20,
            overflow: 'hidden',
          }}
          className="why-stats"
        >
          {STATS.map(([n, l], i) => (
            <motion.div key={i}
              whileHover={{ background: 'rgba(255,255,255,.09)' }}
              style={{
                textAlign: 'center', padding: '28px 16px',
                borderRight: i < STATS.length - 1 ? '1px solid rgba(255,255,255,.08)' : 'none',
                transition: 'background .2s',
              }}>
              <div style={{ fontSize: '2.8rem', fontWeight: 900, color: '#a8ffe8', lineHeight: 1 }}>{n}</div>
              <div style={{ fontSize: '.76rem', color: 'rgba(255,255,255,.45)', marginTop: 6, letterSpacing: '.04em' }}>{l}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      <style>{`
        @media (max-width: 1024px) {
          .why-grid { grid-template-columns: repeat(2, 1fr) !important; }
          .why-stats { grid-template-columns: repeat(2, 1fr) !important; }
        }
        @media (max-width: 560px) {
          .why-grid { grid-template-columns: 1fr !important; }
          .why-stats { grid-template-columns: repeat(2, 1fr) !important; }
        }
      `}</style>
    </section>
  )
}

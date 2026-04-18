import React from 'react'
import { motion } from 'framer-motion'

// ── To add a doctor photo: set photo to the image path, e.g. '/photos/dr-farha.jpg'
// ── Place the image file inside the public/photos/ folder.
const DOCTORS = [
  {
    name: 'Dr. Zaharathul Farha',
    role: 'Chief Dental Surgeon',
    tag: 'BDS · MDS',
    gradient: 'linear-gradient(160deg, #c9ece7 0%, #e8f5f3 100%)',
    accentColor: '#0c7a6a',
    desc: 'Leading the clinic with a decade of expertise in general and cosmetic dentistry. Known for compassionate, personalised care.',
    specialties: ['Cosmetic Dentistry', 'Smile Makeovers', 'General Care'],
    initials: 'ZF',
    photo: null,  // set to '/photos/dr-farha.jpg' when available
  },
  {
    name: 'Dr. Nizamudheen',
    role: 'Chief Dental Surgeon',
    tag: 'BDS · MDS',
    gradient: 'linear-gradient(160deg, #dce8fd 0%, #e6f0fd 100%)',
    accentColor: '#2563eb',
    desc: 'Accomplished surgeon specialising in restorative and surgical procedures, bringing precision and confidence to every treatment.',
    specialties: ['Restorative', 'Oral Surgery', 'Implants'],
    initials: 'NZ',
    photo: null,  // set to '/photos/dr-nizam.jpg' when available
  },
  {
    name: 'Dr. Sajal K K',
    role: 'Orthodontist',
    tag: 'MDS – Orthodontics',
    gradient: 'linear-gradient(160deg, #fde8d8 0%, #fdf0e8 100%)',
    accentColor: '#ea580c',
    desc: 'Specialist in braces, clear aligners, and jaw alignment. Trusted by hundreds for a confident, lasting smile.',
    specialties: ['Braces', 'Clear Aligners', 'Jaw Alignment'],
    initials: 'SK',
    photo: null,  // set to '/photos/dr-sajal.jpg' when available
  },
  {
    name: 'Dr. Athul S Nath',
    role: 'Pedodontist',
    tag: 'MDS – Paediatric Dentistry',
    gradient: 'linear-gradient(160deg, #e6f7da 0%, #f0f8e8 100%)',
    accentColor: '#16a34a',
    desc: 'Gentle, child-friendly dental specialist. Makes every visit comfortable and stress-free for infants to teenagers.',
    specialties: ['Child Dentistry', 'Preventive Care', 'Habit Counselling'],
    initials: 'AN',
    photo: null,  // set to '/photos/dr-athul.jpg' when available
  },
]

export default function Doctors() {
  return (
    <section id="doctors" className="section" style={{ background: 'var(--bg)' }}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} style={{ textAlign: 'center', marginBottom: 64 }}
        >
          <div className="section-tag" style={{ display: 'inline-flex' }}>
            <div className="section-tag-dot" />&nbsp;Our Expert Team
          </div>
          <h2 className="section-title">Meet Our Specialist Doctors</h2>
          <p className="section-sub" style={{ maxWidth: 520, margin: '0 auto' }}>
            Highly qualified dental professionals dedicated to giving you the best possible care with warmth and expertise.
          </p>
        </motion.div>

        <div style={{
          display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 24,
        }} className="doctors-grid">
          {DOCTORS.map(({ name, role, tag, gradient, accentColor, desc, specialties, initials, photo }, i) => (
            <motion.div key={i}
              initial={{ opacity: 0, y: 44 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.65 }}
              whileHover={{ y: -10 }}
              style={{
                background: '#fff',
                borderRadius: 'var(--radius)',
                overflow: 'hidden',
                boxShadow: '0 4px 24px rgba(12,122,106,.08)',
                transition: 'box-shadow .35s, transform .35s',
                position: 'relative',
              }}
              onMouseEnter={e => e.currentTarget.style.boxShadow = '0 24px 60px rgba(12,122,106,.18)'}
              onMouseLeave={e => e.currentTarget.style.boxShadow = '0 4px 24px rgba(12,122,106,.08)'}
            >
              {/* Photo / Avatar area */}
              <div style={{
                width: '100%', aspectRatio: '4/3',
                background: gradient,
                display: 'flex', flexDirection: 'column',
                alignItems: 'center', justifyContent: 'center',
                position: 'relative', overflow: 'hidden',
              }}>
                {/* Top accent strip */}
                <div style={{
                  position: 'absolute', top: 0, left: 0, right: 0, height: 4, zIndex: 3,
                  background: `linear-gradient(90deg, ${accentColor}, ${accentColor}88)`,
                }} />

                {photo ? (
                  /* Real doctor photo */
                  <img
                    src={photo}
                    alt={name}
                    style={{
                      position: 'absolute', inset: 0,
                      width: '100%', height: '100%',
                      objectFit: 'cover', objectPosition: 'top',
                    }}
                  />
                ) : (
                  /* Placeholder avatar */
                  <>
                    {/* Dot pattern */}
                    <div style={{
                      position: 'absolute', inset: 0, opacity: .06,
                      backgroundImage: `radial-gradient(circle, ${accentColor} 1px, transparent 1px)`,
                      backgroundSize: '18px 18px',
                    }} />
                    {/* Concentric circles */}
                    {[110, 80, 55].map((s, ci) => (
                      <div key={ci} style={{
                        position: 'absolute',
                        width: s, height: s, borderRadius: '50%',
                        border: `1px solid ${accentColor}`,
                        opacity: 0.08 + ci * 0.04,
                      }} />
                    ))}
                    {/* Initials circle */}
                    <motion.div
                      animate={{ y: [0, -6, 0] }}
                      transition={{ duration: 3.5 + i * 0.4, repeat: Infinity, ease: 'easeInOut' }}
                      style={{
                        width: 82, height: 82, borderRadius: '50%',
                        background: `linear-gradient(135deg, ${accentColor}22, ${accentColor}44)`,
                        border: `2.5px solid ${accentColor}55`,
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        position: 'relative', zIndex: 2,
                        boxShadow: `0 8px 28px ${accentColor}30`,
                      }}
                    >
                      <span style={{
                        fontFamily: "'Playfair Display', serif",
                        fontSize: '1.6rem', fontWeight: 700, color: accentColor,
                      }}>{initials}</span>
                    </motion.div>
                    {/* "Add photo" hint */}
                    <div style={{
                      position: 'absolute', bottom: 10, left: '50%', transform: 'translateX(-50%)',
                      fontSize: '.60rem', color: accentColor, opacity: .38, fontWeight: 600,
                      whiteSpace: 'nowrap',
                    }}>
                      Photo coming soon
                    </div>
                  </>
                )}

                {/* Hover overlay */}
                <motion.div
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 1 }}
                  style={{
                    position: 'absolute', inset: 0, zIndex: 2,
                    background: `linear-gradient(to top, ${accentColor}BB 0%, transparent 60%)`,
                  }}
                />
              </div>

              {/* Info */}
              <div style={{ padding: '20px 22px 24px', position: 'relative' }}>
                {/* Role badge */}
                <div style={{
                  display: 'inline-block',
                  background: `${accentColor}12`,
                  color: accentColor,
                  fontSize: '.65rem', fontWeight: 700,
                  padding: '3px 10px', borderRadius: 99, marginBottom: 8,
                  letterSpacing: '.06em', textTransform: 'uppercase',
                }}>{tag}</div>

                <div style={{
                  fontFamily: "'Playfair Display', serif",
                  fontSize: '1.0rem', fontWeight: 700, lineHeight: 1.25, marginBottom: 4,
                }}>
                  {name}
                </div>
                <div style={{
                  fontSize: '.72rem', color: accentColor, fontWeight: 700,
                  textTransform: 'uppercase', letterSpacing: '.06em', marginBottom: 10,
                }}>
                  {role}
                </div>

                <p style={{ fontSize: '.78rem', color: 'var(--muted)', lineHeight: 1.68, marginBottom: 14 }}>
                  {desc}
                </p>

                {/* Specialty pills */}
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5 }}>
                  {specialties.map(s => (
                    <span key={s} style={{
                      fontSize: '.62rem', fontWeight: 600,
                      background: `${accentColor}0d`, color: accentColor,
                      border: `1px solid ${accentColor}22`,
                      padding: '2px 8px', borderRadius: 6,
                    }}>{s}</span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ delay: 0.5 }}
          style={{ textAlign: 'center', marginTop: 52 }}
        >
          <p style={{ color: 'var(--muted)', fontSize: '.92rem', marginBottom: 18 }}>
            Ready to meet your specialist? Book a free consultation today.
          </p>
          <motion.a href="#booking" className="btn btn-primary"
            whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}>
            Book a Consultation
          </motion.a>
        </motion.div>
      </div>

      <style>{`
        @media (max-width: 1024px) {
          .doctors-grid { grid-template-columns: repeat(2, 1fr) !important; }
        }
        @media (max-width: 560px) {
          .doctors-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  )
}

import React from 'react'
import { motion } from 'framer-motion'

const LINKS = {
  'Services': ['Teeth Whitening', 'Braces & Orthodontics', 'Dental Implants', 'Root Canal', 'Smile Makeover', 'Paediatric Dentistry'],
  'Quick Links': ['About Us', 'Meet the Doctors', 'Gallery', 'Patient Reviews', 'Book Appointment'],
}

const SOCIALS = [
  { label: 'Facebook', icon: 'M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z' },
  { label: 'Instagram', icon: 'M16 2H8a6 6 0 00-6 6v8a6 6 0 006 6h8a6 6 0 006-6V8a6 6 0 00-6-6zM12 16a4 4 0 110-8 4 4 0 010 8zm4.5-9a1 1 0 100-2 1 1 0 000 2z' },
  { label: 'WhatsApp', icon: 'M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z M12 2a10 10 0 100 20A10 10 0 0012 2z' },
]

export default function Footer() {
  return (
    <footer style={{
      background: 'linear-gradient(160deg, #061e1a 0%, #0b3d35 50%, #0c4d42 100%)',
      color: '#fff', position: 'relative', overflow: 'hidden',
    }}>
      {/* Ambient glow */}
      <div style={{
        position: 'absolute', top: -200, right: -200, width: 600, height: 600,
        borderRadius: '50%', background: 'radial-gradient(circle, rgba(12,163,142,.08), transparent 70%)',
        pointerEvents: 'none',
      }} />
      <div style={{
        position: 'absolute', bottom: -150, left: -100, width: 400, height: 400,
        borderRadius: '50%', background: 'radial-gradient(circle, rgba(168,255,232,.04), transparent 70%)',
        pointerEvents: 'none',
      }} />

      {/* Top CTA bar */}
      <div style={{
        borderBottom: '1px solid rgba(255,255,255,.07)',
        padding: '36px 0',
      }}>
        <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 20 }}>
          <motion.div
            initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div style={{ fontSize: 'clamp(1.3rem, 2.5vw, 1.9rem)', fontWeight: 700, fontFamily: "'Playfair Display', serif" }}>
              Ready for your{' '}
              <em style={{ color: '#a8ffe8', fontStyle: 'italic' }}>perfect smile?</em>
            </div>
            <div style={{ fontSize: '.9rem', color: 'rgba(255,255,255,.5)', marginTop: 4 }}>
              Book a free consultation — no commitment needed.
            </div>
          </motion.div>
          <motion.div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}
            initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
          >
            <motion.a href="#booking" whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}
              style={{
                display: 'inline-flex', alignItems: 'center', gap: 8,
                background: 'linear-gradient(135deg, #12a38e, #0c7a6a)',
                color: '#fff', padding: '12px 28px', borderRadius: 99,
                fontWeight: 700, fontSize: '.9rem',
                boxShadow: '0 4px 20px rgba(12,163,142,.35)',
              }}>
              Book Appointment
            </motion.a>
            <motion.a href="tel:9846984114" whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}
              style={{
                display: 'inline-flex', alignItems: 'center', gap: 8,
                background: 'rgba(255,255,255,.08)', backdropFilter: 'blur(10px)',
                border: '1px solid rgba(255,255,255,.15)',
                color: '#fff', padding: '12px 28px', borderRadius: 99, fontWeight: 600, fontSize: '.9rem',
              }}>
              <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
                <path d="M6.62 10.79a15.05 15.05 0 006.59 6.59l2.2-2.2a1 1 0 011.01-.24 11.5 11.5 0 003.6.57 1 1 0 011 1V20a1 1 0 01-1 1A17 17 0 013 4a1 1 0 011-1h3.5a1 1 0 011 1 11.5 11.5 0 00.57 3.6 1 1 0 01-.25 1.01l-2.2 2.18z" />
              </svg>
              9846 984 114
            </motion.a>
          </motion.div>
        </div>
      </div>

      {/* Main grid */}
      <div className="container" style={{ padding: '60px 24px 40px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr 1fr 1fr', gap: 48 }}
          className="footer-grid">
          {/* Brand column */}
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 18 }}>
              <div style={{
                width: 44, height: 44, background: 'linear-gradient(135deg, #12a38e, #085a4d)',
                borderRadius: 13, display: 'flex', alignItems: 'center', justifyContent: 'center',
                boxShadow: '0 4px 16px rgba(12,163,142,.3)',
              }}>
                <svg viewBox="0 0 24 28" width="24" height="24" fill="white">
                  <path d="M12 2C8.5 2 5 4.5 4 8.5C3 12.5 3.5 15.5 5 19C6.5 22.5 7 26 9 27C10 27.5 10.5 26 11 24C11.5 22.5 12 21 12 21C12 21 12.5 22.5 13 24C13.5 26 14 27.5 15 27C17 26 17.5 22.5 19 19C20.5 15.5 21 12.5 20 8.5C19 4.5 15.5 2 12 2Z" />
                </svg>
              </div>
              <div>
                <div style={{ fontWeight: 800, fontSize: '1.05rem', lineHeight: 1 }}>Bright Dental Care</div>
                <div style={{ fontSize: '.72rem', color: 'rgba(255,255,255,.45)', marginTop: 2 }}>Balussery, Kerala</div>
              </div>
            </div>
            <p style={{ fontSize: '.85rem', color: 'rgba(255,255,255,.5)', lineHeight: 1.8, marginBottom: 22, maxWidth: 280 }}>
              A decade of trusted, compassionate dental care in the heart of Balussery. World-class treatment, neighbourhood warmth.
            </p>

            {/* Contact info */}
            {[
              { icon: 'M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z M15 11a3 3 0 11-6 0 3 3 0 016 0z', text: 'Near Police Station, Balussery, Kozhikode' },
              { icon: 'M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z', text: '9846 984 114' },
              { icon: 'M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z', text: 'Mon–Sat: 9am – 7pm  |  Sun: 10am – 2pm' },
            ].map(({ icon, text }, i) => (
              <div key={i} style={{ display: 'flex', gap: 10, alignItems: 'flex-start', marginBottom: 12 }}>
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#a8ffe8" strokeWidth="2" style={{ marginTop: 2, flexShrink: 0 }}>
                  <path d={icon} />
                </svg>
                <span style={{ fontSize: '.8rem', color: 'rgba(255,255,255,.5)', lineHeight: 1.6 }}>{text}</span>
              </div>
            ))}

            {/* Socials */}
            <div style={{ display: 'flex', gap: 10, marginTop: 22 }}>
              {SOCIALS.map(({ label, icon }) => (
                <motion.a key={label} href="#" aria-label={label}
                  whileHover={{ scale: 1.15, background: 'rgba(168,255,232,.15)' }}
                  style={{
                    width: 36, height: 36, borderRadius: 10,
                    background: 'rgba(255,255,255,.07)', border: '1px solid rgba(255,255,255,.1)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    transition: 'background .2s',
                  }}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,.7)" strokeWidth="1.8">
                    <path d={icon} />
                  </svg>
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Link columns */}
          {Object.entries(LINKS).map(([col, items], ci) => (
            <motion.div key={col}
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ delay: 0.1 + ci * 0.08 }}
            >
              <div style={{ fontWeight: 700, fontSize: '.82rem', letterSpacing: '.12em', textTransform: 'uppercase', color: '#a8ffe8', marginBottom: 20 }}>
                {col}
              </div>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 10 }}>
                {items.map(item => (
                  <li key={item}>
                    <a href="#"
                      style={{ fontSize: '.84rem', color: 'rgba(255,255,255,.45)', transition: 'color .2s' }}
                      onMouseEnter={e => e.target.style.color = '#a8ffe8'}
                      onMouseLeave={e => e.target.style.color = 'rgba(255,255,255,.45)'}
                    >{item}</a>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}

          {/* Map / Location card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ delay: 0.25 }}
          >
            <div style={{ fontWeight: 700, fontSize: '.82rem', letterSpacing: '.12em', textTransform: 'uppercase', color: '#a8ffe8', marginBottom: 20 }}>
              Find Us
            </div>
            <motion.a
              href="https://maps.google.com/?q=Bright+Dental+Care+Balussery"
              target="_blank" rel="noreferrer"
              whileHover={{ scale: 1.02 }}
              style={{
                display: 'block', background: 'rgba(255,255,255,.05)',
                border: '1px solid rgba(255,255,255,.1)', borderRadius: 14,
                overflow: 'hidden', textDecoration: 'none',
              }}
            >
              {/* Stylized map placeholder */}
              <div style={{
                height: 120, background: 'linear-gradient(135deg, rgba(12,122,106,.3), rgba(8,90,77,.5))',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                position: 'relative', overflow: 'hidden',
              }}>
                {/* Grid lines */}
                <div style={{
                  position: 'absolute', inset: 0, opacity: .2,
                  backgroundImage: 'repeating-linear-gradient(0deg, rgba(168,255,232,.3) 0, rgba(168,255,232,.3) 1px, transparent 1px, transparent 30px), repeating-linear-gradient(90deg, rgba(168,255,232,.3) 0, rgba(168,255,232,.3) 1px, transparent 1px, transparent 30px)',
                }} />
                {/* Pin */}
                <div style={{ textAlign: 'center', position: 'relative' }}>
                  <motion.div animate={{ y: [0, -4, 0] }} transition={{ duration: 2, repeat: Infinity }}>
                    <svg width="32" height="32" viewBox="0 0 24 24" fill="#a8ffe8">
                      <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
                    </svg>
                  </motion.div>
                  <div style={{ fontSize: '.7rem', color: 'rgba(255,255,255,.6)', marginTop: 4 }}>Balussery</div>
                </div>
              </div>
              <div style={{ padding: '12px 14px' }}>
                <div style={{ fontSize: '.78rem', fontWeight: 600, color: 'rgba(255,255,255,.7)', marginBottom: 2 }}>
                  Near Police Station, Balussery
                </div>
                <div style={{ fontSize: '.72rem', color: '#a8ffe8' }}>Open in Google Maps →</div>
              </div>
            </motion.a>

            {/* Google review badge */}
            <div style={{
              marginTop: 14, padding: '12px 14px', borderRadius: 12,
              background: 'rgba(255,255,255,.05)', border: '1px solid rgba(255,255,255,.08)',
              display: 'flex', alignItems: 'center', gap: 10,
            }}>
              <div style={{ color: '#f59e0b', fontSize: '1rem', flexShrink: 0 }}>★★★★★</div>
              <div>
                <div style={{ fontSize: '.8rem', fontWeight: 700 }}>4.9 / 5</div>
                <div style={{ fontSize: '.68rem', color: 'rgba(255,255,255,.4)' }}>Google Reviews</div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom bar */}
      <div style={{ borderTop: '1px solid rgba(255,255,255,.07)', padding: '20px 0' }}>
        <div className="container" style={{
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          flexWrap: 'wrap', gap: 12,
        }}>
          <div style={{ fontSize: '.78rem', color: 'rgba(255,255,255,.3)' }}>
            © {new Date().getFullYear()} Bright Dental Care, Balussery. All rights reserved.
          </div>
          <div style={{ display: 'flex', gap: 20 }}>
            {['Privacy Policy', 'Terms of Use'].map(l => (
              <a key={l} href="#" style={{ fontSize: '.78rem', color: 'rgba(255,255,255,.3)', transition: 'color .2s' }}
                onMouseEnter={e => e.target.style.color = '#a8ffe8'}
                onMouseLeave={e => e.target.style.color = 'rgba(255,255,255,.3)'}
              >{l}</a>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 1024px) {
          .footer-grid { grid-template-columns: 1fr 1fr !important; }
        }
        @media (max-width: 560px) {
          .footer-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </footer>
  )
}

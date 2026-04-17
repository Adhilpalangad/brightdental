import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const SERVICES = [
  'Teeth Whitening', 'Braces / Orthodontics', 'Dental Implants',
  'Root Canal Treatment', 'Smile Makeover', 'Paediatric Dentistry',
  'Routine Check-up & Cleaning', 'Other',
]

const PERKS = [
  { icon: 'M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z M8 12l3 3 5-5', text: 'Free first consultation for new patients' },
  { icon: 'M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z',                 text: 'Flexible morning & evening slots' },
  { icon: 'M13 10V3L4 14h7v7l9-11h-7z',                                   text: 'Same-day emergency appointments' },
  { icon: 'M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z', text: 'Cash, UPI & card accepted' },
]

export default function Booking() {
  const [sent, setSent] = useState(false)
  const [form, setForm] = useState({ fname: '', lname: '', phone: '', date: '', service: '', msg: '' })

  const handle = e => {
    e.preventDefault()
    setSent(true)
    setTimeout(() => { setSent(false); setForm({ fname: '', lname: '', phone: '', date: '', service: '', msg: '' }) }, 4500)
  }

  return (
    <section id="booking" className="section" style={{
      background: 'linear-gradient(135deg, var(--bg) 0%, #d4ebe7 60%, #c9e7e3 100%)',
      position: 'relative', overflow: 'hidden',
    }}>
      {/* Background decoration */}
      <div style={{
        position: 'absolute', top: -160, right: -160, width: 500, height: 500,
        borderRadius: '50%', background: 'radial-gradient(circle, rgba(12,122,106,.08), transparent 70%)',
        pointerEvents: 'none',
      }} />
      <div style={{
        position: 'absolute', bottom: -100, left: -80, width: 350, height: 350,
        borderRadius: '50%', background: 'radial-gradient(circle, rgba(12,122,106,.05), transparent 70%)',
        pointerEvents: 'none',
      }} />

      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.25fr', gap: 72, alignItems: 'center' }} className="booking-grid">

          {/* Info side */}
          <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <div className="section-tag"><div className="section-tag-dot" />&nbsp;Appointments</div>
            <h2 className="section-title">Book Your Visit Today</h2>
            <p className="section-sub" style={{ marginBottom: 28 }}>
              Getting the dental care you need is just a few clicks away. Fill in the form and our team will confirm your slot within the hour.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 14, marginBottom: 32 }}>
              {PERKS.map(({ icon, text }, i) => (
                <motion.div key={i}
                  initial={{ opacity: 0, x: -16 }} whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }} transition={{ delay: 0.1 + i * 0.09 }}
                  whileHover={{ x: 4 }}
                  style={{ display: 'flex', alignItems: 'center', gap: 14, fontSize: '.9rem', fontWeight: 500 }}
                >
                  <div style={{
                    width: 38, height: 38, background: 'rgba(12,122,106,.1)',
                    borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center',
                    flexShrink: 0, border: '1px solid rgba(12,122,106,.12)',
                  }}>
                    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="var(--brand)" strokeWidth="2">
                      <path d={icon} />
                    </svg>
                  </div>
                  {text}
                </motion.div>
              ))}
            </div>

            {/* Call CTA */}
            <motion.a href="tel:9846984114"
              whileHover={{ scale: 1.03, boxShadow: '0 12px 36px rgba(8,90,77,.35)' }}
              whileTap={{ scale: 0.97 }}
              style={{
                display: 'inline-flex', alignItems: 'center', gap: 10,
                background: 'linear-gradient(135deg, var(--brand-dark), #0b4a40)',
                color: '#fff', padding: '13px 26px', borderRadius: 99,
                fontWeight: 600, fontSize: '.9rem',
                boxShadow: '0 6px 24px rgba(8,90,77,.28)',
                marginBottom: 18,
              }}
            >
              <motion.div animate={{ scale: [1, 1.2, 1] }} transition={{ duration: 1.5, repeat: Infinity }}>
                <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M6.62 10.79a15.05 15.05 0 006.59 6.59l2.2-2.2a1 1 0 011.01-.24 11.5 11.5 0 003.6.57 1 1 0 011 1V20a1 1 0 01-1 1A17 17 0 013 4a1 1 0 011-1h3.5a1 1 0 011 1 11.5 11.5 0 00.57 3.6 1 1 0 01-.25 1.01l-2.2 2.18z" />
                </svg>
              </motion.div>
              Call us: 9846 984 114
            </motion.a>

            {/* Hours card */}
            <div style={{
              background: '#fff', borderRadius: 16, padding: '18px 20px',
              boxShadow: '0 4px 22px rgba(12,122,106,.1)',
              border: '1px solid var(--border)',
            }}>
              <div style={{ fontWeight: 700, fontSize: '.86rem', marginBottom: 10, display: 'flex', alignItems: 'center', gap: 8 }}>
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="var(--brand)" strokeWidth="2">
                  <path d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                Opening Hours
              </div>
              {[['Mon – Sat', '9:00 AM – 7:00 PM'], ['Sunday', '10:00 AM – 2:00 PM']].map(([d, h]) => (
                <div key={d} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '.82rem', marginBottom: 6 }}>
                  <span style={{ color: 'var(--muted)' }}>{d}</span>
                  <span style={{ fontWeight: 600, color: 'var(--brand)' }}>{h}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Form side */}
          <motion.div
            initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
            style={{
              background: '#fff', borderRadius: 24, padding: '40px 38px',
              boxShadow: '0 24px 70px rgba(12,122,106,.15)',
              border: '1px solid rgba(12,122,106,.08)',
            }}
          >
            <h3 style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: '1.5rem', fontWeight: 700, marginBottom: 6,
            }}>
              Request an Appointment
            </h3>
            <p style={{ fontSize: '.83rem', color: 'var(--muted)', marginBottom: 28 }}>
              We'll call to confirm. Real-time booking coming soon.
            </p>

            <AnimatePresence mode="wait">
              {sent ? (
                <motion.div key="success"
                  initial={{ opacity: 0, scale: 0.88 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }}
                  style={{
                    textAlign: 'center', padding: '48px 24px',
                    background: 'rgba(12,122,106,.04)', borderRadius: 16,
                  }}
                >
                  <motion.div
                    animate={{ scale: [0, 1.2, 1] }} transition={{ duration: 0.5 }}
                    style={{
                      width: 64, height: 64,
                      background: 'linear-gradient(135deg, var(--brand-light), var(--brand-dark))',
                      borderRadius: '50%', margin: '0 auto 18px',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      boxShadow: '0 8px 28px rgba(12,122,106,.4)',
                    }}
                  >
                    <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5">
                      <path d="M20 6L9 17l-5-5" />
                    </svg>
                  </motion.div>
                  <div style={{ fontWeight: 800, fontSize: '1.15rem', marginBottom: 8 }}>Request Sent! 🎉</div>
                  <div style={{ color: 'var(--muted)', fontSize: '.9rem' }}>
                    We'll call you shortly to confirm your appointment.
                  </div>
                </motion.div>
              ) : (
                <motion.form key="form" onSubmit={handle}
                  style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 15 }}
                >
                  {[
                    { id: 'fname', label: 'First Name',     type: 'text',  placeholder: 'Your first name',    required: true,  full: false },
                    { id: 'lname', label: 'Last Name',      type: 'text',  placeholder: 'Your last name',     required: false, full: false },
                    { id: 'phone', label: 'Phone Number',   type: 'tel',   placeholder: 'Your phone number',  required: true,  full: false },
                    { id: 'date',  label: 'Preferred Date', type: 'date',  placeholder: '',                   required: false, full: false },
                  ].map(({ id, label, type, placeholder, required, full }) => (
                    <div key={id} className="form-group" style={{ gridColumn: full ? 'span 2' : 'span 1' }}>
                      <label htmlFor={id}>{label} {required && <span style={{ color: 'var(--brand)' }}>*</span>}</label>
                      <input id={id} type={type} placeholder={placeholder} required={required}
                        value={form[id]} onChange={e => setForm(f => ({ ...f, [id]: e.target.value }))} />
                    </div>
                  ))}

                  <div className="form-group" style={{ gridColumn: 'span 2' }}>
                    <label htmlFor="service">Service Required</label>
                    <select id="service" value={form.service}
                      onChange={e => setForm(f => ({ ...f, service: e.target.value }))}>
                      <option value="">Select a service…</option>
                      {SERVICES.map(s => <option key={s}>{s}</option>)}
                    </select>
                  </div>

                  <div className="form-group" style={{ gridColumn: 'span 2' }}>
                    <label htmlFor="msg">Notes (optional)</label>
                    <textarea id="msg" placeholder="Any specific concerns or questions…"
                      value={form.msg} onChange={e => setForm(f => ({ ...f, msg: e.target.value }))} />
                  </div>

                  <div style={{ gridColumn: 'span 2' }}>
                    <motion.button type="submit" className="btn btn-primary"
                      whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}
                      style={{ width: '100%', justifyContent: 'center' }}>
                      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <rect x="3" y="4" width="18" height="18" rx="2" /><line x1="16" y1="2" x2="16" y2="6" />
                        <line x1="8" y1="2" x2="8" y2="6" /><line x1="3" y1="10" x2="21" y2="10" />
                      </svg>
                      Confirm Appointment Request
                    </motion.button>
                    <p style={{ textAlign: 'center', fontSize: '.73rem', color: 'var(--muted)', marginTop: 10 }}>
                      🔒 We never share your data. Expect a call within 1 hour.
                    </p>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .booking-grid { grid-template-columns: 1fr !important; }
        }
        @media (max-width: 480px) {
          .booking-grid > div:last-child form { grid-template-columns: 1fr !important; }
          .booking-grid > div:last-child form > * { grid-column: span 1 !important; }
        }
      `}</style>
    </section>
  )
}

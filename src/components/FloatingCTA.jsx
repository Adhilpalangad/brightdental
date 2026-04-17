import React, { useState } from 'react'
import { motion } from 'framer-motion'

export default function FloatingCTA() {
  const [showTip, setShowTip] = useState(false)

  return (
    <div style={{ position: 'fixed', bottom: 28, right: 28, zIndex: 900, display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 10 }}>
      {/* Tooltip */}
      {showTip && (
        <motion.div
          initial={{ opacity: 0, x: 12, y: 4 }}
          animate={{ opacity: 1, x: 0, y: 0 }}
          exit={{ opacity: 0 }}
          style={{
            background: '#fff', borderRadius: 12, padding: '10px 16px',
            boxShadow: '0 6px 28px rgba(12,122,106,.18)',
            border: '1px solid var(--border)',
            fontSize: '.8rem', fontWeight: 600, color: 'var(--brand-dark)',
            whiteSpace: 'nowrap', pointerEvents: 'none',
          }}
        >
          📅 Book a free consultation
        </motion.div>
      )}

      {/* WhatsApp button */}
      <motion.a
        href="https://wa.me/919846984114"
        target="_blank" rel="noreferrer"
        aria-label="WhatsApp"
        whileHover={{ scale: 1.12 }}
        whileTap={{ scale: 0.95 }}
        style={{
          width: 48, height: 48, borderRadius: '50%',
          background: '#25d366', color: '#fff',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          boxShadow: '0 6px 24px rgba(37,211,102,.4)',
        }}
      >
        <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z M12 2a10 10 0 100 20A10 10 0 0012 2z" />
        </svg>
      </motion.a>

      {/* Main CTA button */}
      <motion.a
        href="#booking"
        aria-label="Book Appointment"
        whileHover={{ scale: 1.07 }}
        whileTap={{ scale: 0.95 }}
        onMouseEnter={() => setShowTip(true)}
        onMouseLeave={() => setShowTip(false)}
        animate={{ y: [0, -4, 0] }}
        transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
        style={{
          width: 58, height: 58, borderRadius: '50%',
          background: 'linear-gradient(135deg, #12a38e, #0c7a6a)',
          color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center',
          boxShadow: '0 8px 32px rgba(12,122,106,.55)',
          position: 'relative',
        }}
      >
        {/* Ping ring */}
        <motion.div
          animate={{ scale: [1, 1.5], opacity: [0.4, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          style={{
            position: 'absolute', inset: -4, borderRadius: '50%',
            border: '2px solid rgba(12,163,142,.6)',
          }}
        />
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
          <rect x="3" y="4" width="18" height="18" rx="2" />
          <line x1="16" y1="2" x2="16" y2="6" />
          <line x1="8" y1="2" x2="8" y2="6" />
          <line x1="3" y1="10" x2="21" y2="10" />
        </svg>
      </motion.a>
    </div>
  )
}

import React from 'react'
import { motion } from 'framer-motion'

/* =============================================================
   HERO — Doctor + Molar scene (renders on dark teal card bg)
   ============================================================= */
export function HeroIllustration() {
  return (
    <svg viewBox="0 0 380 490" fill="none" xmlns="http://www.w3.org/2000/svg"
      style={{ width: '100%', height: '100%', display: 'block' }}>
      <defs>
        <radialGradient id="hToothGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#a8ffe8" stopOpacity="0.18"/>
          <stop offset="100%" stopColor="#a8ffe8" stopOpacity="0"/>
        </radialGradient>
        <linearGradient id="hCoat" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#e8f6f4"/>
          <stop offset="100%" stopColor="#cce6e4"/>
        </linearGradient>
        <linearGradient id="hScrub" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#2d7e8e"/>
          <stop offset="100%" stopColor="#1f5c6e"/>
        </linearGradient>
        <linearGradient id="hTooth" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#e8dfc8"/>
          <stop offset="100%" stopColor="#cfc399"/>
        </linearGradient>
      </defs>

      {/* ── DOCTOR ─────────────────────────────────────── */}

      {/* Head */}
      <circle cx="170" cy="92" r="54" fill="#f5c08a"/>

      {/* Hair */}
      <ellipse cx="170" cy="60" rx="58" ry="40" fill="#2a150e"/>
      <rect x="112" y="52" width="16" height="55" rx="8" fill="#2a150e"/>
      <rect x="242" y="52" width="16" height="55" rx="8" fill="#2a150e"/>
      <rect x="112" y="98" width="10" height="28" rx="5" fill="#2a150e"/>
      <rect x="248" y="98" width="10" height="28" rx="5" fill="#2a150e"/>

      {/* Ears */}
      <ellipse cx="114" cy="100" rx="9" ry="14" fill="#eaaa70"/>
      <ellipse cx="226" cy="100" rx="9" ry="14" fill="#eaaa70"/>

      {/* Eyes */}
      <ellipse cx="154" cy="93" rx="8" ry="8.5" fill="white"/>
      <ellipse cx="186" cy="93" rx="8" ry="8.5" fill="white"/>
      <circle cx="156" cy="95" r="5" fill="#243040"/>
      <circle cx="188" cy="95" r="5" fill="#243040"/>
      <circle cx="157.5" cy="93" r="2" fill="white"/>
      <circle cx="189.5" cy="93" r="2" fill="white"/>

      {/* Eyebrows */}
      <path d="M147 81 Q156 77 164 81" stroke="#2a150e" strokeWidth="2.5" strokeLinecap="round" fill="none"/>
      <path d="M177 81 Q186 77 194 81" stroke="#2a150e" strokeWidth="2.5" strokeLinecap="round" fill="none"/>

      {/* Surgical mask */}
      <rect x="130" y="108" width="80" height="46" rx="11" fill="#b2d4e8" opacity="0.92"/>
      <path d="M130 126 Q170 138 210 126" stroke="rgba(255,255,255,0.45)" strokeWidth="1.5" fill="none"/>
      <line x1="132" y1="148" x2="130" y2="118" stroke="#8ebace" strokeWidth="2.2" strokeLinecap="round"/>
      <line x1="208" y1="148" x2="210" y2="118" stroke="#8ebace" strokeWidth="2.2" strokeLinecap="round"/>

      {/* White coat body */}
      <path d="M100 158 L112 150 L170 150 L228 150 L240 158 L252 318 Q252 328 242 330 L98 330 Q88 328 88 318 Z"
        fill="url(#hCoat)"/>

      {/* Lapels */}
      <path d="M170 150 L148 182 L105 166 L112 150 Z" fill="#c0dce0"/>
      <path d="M170 150 L192 182 L235 166 L228 150 Z" fill="#c0dce0"/>

      {/* Shirt collar */}
      <path d="M155 150 L170 168 L185 150" fill="#82c4cc" stroke="#68acb4" strokeWidth="1.5"/>

      {/* Stethoscope */}
      <path d="M152 158 Q132 196 126 236 Q120 266 136 275 Q152 283 158 273 Q166 285 170 273 Q174 285 182 273 Q188 283 204 275 Q220 266 214 236 Q208 196 188 158"
        stroke="#909090" strokeWidth="3.5" fill="none" strokeLinecap="round"/>
      <circle cx="170" cy="280" r="11" fill="#b0b0b0" stroke="#888" strokeWidth="2.5"/>
      <circle cx="170" cy="280" r="5.5" fill="#888"/>

      {/* Chest pocket */}
      <rect x="104" y="208" width="36" height="26" rx="5" stroke="#9abec2" strokeWidth="1.5" fill="rgba(255,255,255,0.18)"/>
      <rect x="113" y="198" width="3" height="14" rx="1.5" fill="#0c7a6a"/>
      <circle cx="114.5" cy="197" r="2.5" fill="#a8ffe8"/>
      <rect x="120" y="200" width="3" height="12" rx="1.5" fill="#2d7080"/>

      {/* Name badge */}
      <rect x="182" y="202" width="50" height="32" rx="6" fill="white" opacity="0.88"/>
      <rect x="186" y="208" width="32" height="3" rx="1.5" fill="#0c7a6a"/>
      <rect x="186" y="215" width="24" height="2.5" rx="1" fill="#aaa"/>
      <rect x="186" y="221" width="28" height="2.5" rx="1" fill="#aaa"/>

      {/* Left arm — relaxed */}
      <path d="M102 176 Q95 225 93 278 Q91 296 95 306"
        stroke="url(#hCoat)" strokeWidth="28" strokeLinecap="round" fill="none"/>
      <ellipse cx="96" cy="310" rx="15" ry="12" fill="#f5c08a"/>

      {/* Right arm — extended toward tooth */}
      <path d="M238 176 Q255 222 267 262 Q274 283 272 298"
        stroke="url(#hCoat)" strokeWidth="28" strokeLinecap="round" fill="none"/>
      <ellipse cx="274" cy="303" rx="14" ry="12" fill="#f5c08a" transform="rotate(20 274 303)"/>

      {/* Dental probe */}
      <rect x="271" y="288" width="5" height="72" rx="2.5" fill="#c0c8d4" transform="rotate(-34 271 288)"/>
      <rect x="297" y="249" width="3.5" height="30" rx="1.5" fill="#9098a4" transform="rotate(-34 297 249)"/>
      <circle cx="309" cy="232" r="4.5" fill="#a8ffe8"/>
      <circle cx="309" cy="232" r="2" fill="white" opacity="0.7"/>

      {/* Scrubs / trousers */}
      <rect x="113" y="330" width="52" height="152" rx="10" fill="url(#hScrub)"/>
      <rect x="176" y="330" width="52" height="152" rx="10" fill="#1e5868"/>
      <line x1="139" y1="330" x2="139" y2="480" stroke="rgba(255,255,255,0.1)" strokeWidth="1.5"/>
      <line x1="202" y1="330" x2="202" y2="480" stroke="rgba(255,255,255,0.1)" strokeWidth="1.5"/>

      {/* Shoes */}
      <ellipse cx="139" cy="477" rx="34" ry="13" fill="#1a2e38"/>
      <ellipse cx="202" cy="477" rx="34" ry="13" fill="#152535"/>

      {/* ── LARGE MOLAR TOOTH ────────────────────────── */}

      {/* Aura glow */}
      <ellipse cx="318" cy="245" rx="68" ry="90" fill="url(#hToothGlow)"/>

      {/* Roots */}
      <path d="M298 352 Q288 388 284 425" stroke="#d8cba8" strokeWidth="13" strokeLinecap="round" fill="none"/>
      <path d="M318 358 Q318 396 316 428" stroke="#d8cba8" strokeWidth="13" strokeLinecap="round" fill="none"/>
      <path d="M338 352 Q348 388 352 425" stroke="#d8cba8" strokeWidth="13" strokeLinecap="round" fill="none"/>

      {/* Root tip glows */}
      <circle cx="284" cy="427" r="7" fill="#a8ffe8" opacity="0.8"/>
      <circle cx="316" cy="430" r="7" fill="#a8ffe8" opacity="0.8"/>
      <circle cx="352" cy="427" r="7" fill="#a8ffe8" opacity="0.8"/>

      {/* Gum */}
      <ellipse cx="318" cy="354" rx="54" ry="13" fill="#d97090" opacity="0.75"/>

      {/* Crown body */}
      <path d="M270 228 C266 205 274 178 290 162 C300 152 309 147 318 147 C327 147 336 152 346 162 C362 178 370 205 366 228 C362 243 354 256 345 267 C334 281 326 288 318 288 C310 288 302 281 291 267 C282 256 274 243 270 228 Z"
        fill="url(#hTooth)"/>

      {/* Crown shine */}
      <ellipse cx="300" cy="196" rx="15" ry="28" fill="rgba(255,255,255,0.32)" transform="rotate(-18 300 196)"/>
      <ellipse cx="296" cy="202" rx="6" ry="13" fill="rgba(255,255,255,0.18)" transform="rotate(-18 296 202)"/>

      {/* Cusps */}
      <ellipse cx="292" cy="162" rx="18" ry="24" fill="#d4c69a"/>
      <ellipse cx="318" cy="150" rx="21" ry="26" fill="#d8ca9e"/>
      <ellipse cx="344" cy="162" rx="18" ry="24" fill="#d4c69a"/>
      <ellipse cx="292" cy="160" rx="8" ry="12" fill="rgba(255,255,255,0.22)" transform="rotate(-15 292 160)"/>

      {/* Crown outline */}
      <path d="M270 228 C266 205 274 178 290 162 C300 152 309 147 318 147 C327 147 336 152 346 162 C362 178 370 205 366 228 C362 243 354 256 345 267 C334 281 326 288 318 288 C310 288 302 281 291 267 C282 256 274 243 270 228 Z"
        stroke="#c4b280" strokeWidth="2" fill="none"/>

      {/* Cervical ring glow */}
      <ellipse cx="318" cy="288" rx="52" ry="9" stroke="#a8ffe8" strokeWidth="1.5" fill="none" opacity="0.55"/>

      {/* ── DECORATIVE ───────────────────────────────── */}

      {/* Medical cross — top left */}
      <rect x="44" y="58" width="10" height="36" rx="5" fill="#a8ffe8" opacity="0.62"/>
      <rect x="31" y="71" width="36" height="10" rx="5" fill="#a8ffe8" opacity="0.62"/>

      {/* Medical cross — bottom right */}
      <rect x="354" y="385" width="8" height="28" rx="4" fill="#a8ffe8" opacity="0.42"/>
      <rect x="344" y="395" width="28" height="8" rx="4" fill="#a8ffe8" opacity="0.42"/>

      {/* Sparkle gold */}
      <path d="M360 95 L362 88 L364 95 L371 97 L364 99 L362 106 L360 99 L353 97 Z" fill="#ffe066" opacity="0.85"/>

      {/* Sparkle teal */}
      <path d="M58 375 L60 368 L62 375 L69 377 L62 379 L60 386 L58 379 L51 377 Z" fill="#a8ffe8" opacity="0.72"/>

      {/* Floating dots */}
      <circle cx="70" cy="162" r="5" fill="#a8ffe8" opacity="0.42"/>
      <circle cx="52" cy="295" r="4" fill="#ffe066" opacity="0.38"/>
      <circle cx="362" cy="278" r="5" fill="#a8ffe8" opacity="0.36"/>
      <circle cx="75" cy="448" r="3.5" fill="#a8ffe8" opacity="0.32"/>
      <circle cx="366" cy="168" r="4" fill="#ffe066" opacity="0.42"/>

      {/* Orbit ring around tooth */}
      <ellipse cx="318" cy="215" rx="80" ry="40" stroke="#a8ffe8" strokeWidth="1.2" fill="none"
        opacity="0.18" transform="rotate(-28 318 215)"/>
    </svg>
  )
}

/* =============================================================
   ABOUT — Tooth anatomy cross-section (dark teal card bg)
   ============================================================= */
export function ToothAnatomyIllustration() {
  return (
    <svg viewBox="0 0 380 490" fill="none" xmlns="http://www.w3.org/2000/svg"
      style={{ width: '100%', height: '100%', display: 'block' }}>
      <defs>
        <radialGradient id="aPulpGlow" cx="50%" cy="45%" r="55%">
          <stop offset="0%" stopColor="#ff8a65" stopOpacity="0.55"/>
          <stop offset="100%" stopColor="#ff8a65" stopOpacity="0"/>
        </radialGradient>
      </defs>

      {/* ── ROOTS ─────────────────────────────────────── */}
      <path d="M150 318 Q136 362 128 415" stroke="#d0c298" strokeWidth="13" strokeLinecap="round" fill="none"/>
      <path d="M190 325 Q188 374 186 420" stroke="#d0c298" strokeWidth="13" strokeLinecap="round" fill="none"/>
      <path d="M230 318 Q244 362 252 415" stroke="#d0c298" strokeWidth="13" strokeLinecap="round" fill="none"/>

      {/* Cementum layer on roots */}
      <path d="M150 318 Q136 362 128 415" stroke="#b8a870" strokeWidth="20" strokeLinecap="round" fill="none" opacity="0.3"/>
      <path d="M190 325 Q188 374 186 420" stroke="#b8a870" strokeWidth="20" strokeLinecap="round" fill="none" opacity="0.3"/>
      <path d="M230 318 Q244 362 252 415" stroke="#b8a870" strokeWidth="20" strokeLinecap="round" fill="none" opacity="0.3"/>

      {/* Root apex glows */}
      <circle cx="128" cy="418" r="10" fill="#a8ffe8" opacity="0.85"/>
      <circle cx="186" cy="422" r="10" fill="#a8ffe8" opacity="0.85"/>
      <circle cx="252" cy="418" r="10" fill="#a8ffe8" opacity="0.85"/>

      {/* ── GUM LINE ──────────────────────────────────── */}
      <ellipse cx="190" cy="326" rx="76" ry="17" fill="#d97090" opacity="0.8"/>
      <ellipse cx="190" cy="323" rx="72" ry="10" fill="#e880a0" opacity="0.35"/>

      {/* ── CEMENTUM (crown base) ─────────────────────── */}
      <path d="M108 296 Q104 310 118 326 L262 326 Q276 310 272 296 Z" fill="#c8b880" opacity="0.58"/>

      {/* ── DENTIN ────────────────────────────────────── */}
      <path d="M104 188 Q94 228 104 272 Q114 300 148 316 L232 316 Q266 300 276 272 Q286 228 276 188 Z"
        fill="#e8c870" opacity="0.42"/>

      {/* ── PULP CHAMBER ──────────────────────────────── */}
      <ellipse cx="190" cy="248" rx="36" ry="68" fill="url(#aPulpGlow)"/>
      <path d="M156 190 Q148 215 150 250 Q152 278 160 296 L220 296 Q228 278 230 250 Q232 215 224 190 Z"
        fill="#ff8a65" opacity="0.6"/>

      {/* Pulp canals into roots */}
      <path d="M182 296 Q179 340 178 380" stroke="#ff7050" strokeWidth="7" strokeLinecap="round" opacity="0.58" fill="none"/>
      <path d="M163 296 Q150 338 145 375" stroke="#ff7050" strokeWidth="5.5" strokeLinecap="round" opacity="0.42" fill="none"/>
      <path d="M217 296 Q230 338 235 375" stroke="#ff7050" strokeWidth="5.5" strokeLinecap="round" opacity="0.42" fill="none"/>

      {/* ── ENAMEL CROWN ──────────────────────────────── */}
      <path d="M100 168 C95 140 106 108 126 91 C142 76 166 68 190 68 C214 68 238 76 254 91 C274 108 285 140 280 168 C276 188 264 204 250 218 C232 236 212 248 190 248 C168 248 148 236 130 218 C116 204 104 188 100 168 Z"
        fill="#ddd8c2" opacity="0.9"/>

      {/* Enamel shine */}
      <ellipse cx="156" cy="132" rx="20" ry="36" fill="rgba(255,255,255,0.35)" transform="rotate(-22 156 132)"/>
      <ellipse cx="152" cy="138" rx="8" ry="17" fill="rgba(255,255,255,0.2)" transform="rotate(-22 152 138)"/>

      {/* Enamel outline — glowing */}
      <path d="M100 168 C95 140 106 108 126 91 C142 76 166 68 190 68 C214 68 238 76 254 91 C274 108 285 140 280 168 C276 188 264 204 250 218 C232 236 212 248 190 248 C168 248 148 236 130 218 C116 204 104 188 100 168 Z"
        stroke="rgba(168,255,232,0.75)" strokeWidth="2.5" fill="none"/>

      {/* ── CUSPS ─────────────────────────────────────── */}
      <ellipse cx="152" cy="97" rx="26" ry="35" fill="#cdc09c" opacity="0.92"/>
      <ellipse cx="190" cy="78" rx="30" ry="38" fill="#d1c4a0" opacity="0.92"/>
      <ellipse cx="228" cy="97" rx="26" ry="35" fill="#cdc09c" opacity="0.92"/>

      {/* Cusp shine */}
      <ellipse cx="144" cy="87" rx="8" ry="14" fill="rgba(255,255,255,0.28)" transform="rotate(-18 144 87)"/>
      <ellipse cx="182" cy="68" rx="9" ry="16" fill="rgba(255,255,255,0.3)" transform="rotate(-12 182 68)"/>

      {/* ── LAYER TICK LINES (pointing to labels placed by About.jsx) ── */}
      <line x1="92" y1="128" x2="100" y2="128" stroke="rgba(168,255,232,0.55)" strokeWidth="2" strokeDasharray="4 3"/>
      <line x1="92" y1="182" x2="104" y2="182" stroke="rgba(255,224,102,0.55)" strokeWidth="2" strokeDasharray="4 3"/>
      <line x1="92" y1="250" x2="104" y2="250" stroke="rgba(255,138,101,0.55)" strokeWidth="2" strokeDasharray="4 3"/>
      <line x1="92" y1="310" x2="108" y2="310" stroke="rgba(200,184,130,0.55)" strokeWidth="2" strokeDasharray="4 3"/>

      {/* Decorative dots */}
      <circle cx="50" cy="185" r="5" fill="#a8ffe8" opacity="0.38"/>
      <circle cx="332" cy="202" r="4" fill="#ffe066" opacity="0.38"/>
      <circle cx="60" cy="385" r="3.5" fill="#a8ffe8" opacity="0.32"/>
      <circle cx="322" cy="362" r="3" fill="#a8ffe8" opacity="0.28"/>

      {/* Medical cross accent */}
      <rect x="46" y="62" width="9" height="32" rx="4.5" fill="#a8ffe8" opacity="0.55"/>
      <rect x="34" y="74" width="32" height="9" rx="4.5" fill="#a8ffe8" opacity="0.55"/>
    </svg>
  )
}

/* =============================================================
   SERVICE ILLUSTRATIONS — on light card backgrounds
   ============================================================= */

/* 01 ── Teeth Whitening */
export function WhiteningIllustration() {
  return (
    <svg viewBox="0 0 280 160" fill="none" xmlns="http://www.w3.org/2000/svg"
      style={{ width: '100%', height: '100%', display: 'block' }}>
      <defs>
        <radialGradient id="wCenter" cx="50%" cy="55%" r="50%">
          <stop offset="0%" stopColor="#ffe066" stopOpacity="0.38"/>
          <stop offset="100%" stopColor="#ffe066" stopOpacity="0"/>
        </radialGradient>
      </defs>

      {/* Warm glow */}
      <ellipse cx="140" cy="88" rx="100" ry="65" fill="url(#wCenter)"/>

      {/* UV lamp at top */}
      <rect x="116" y="12" width="48" height="22" rx="8" fill="#8aaed8" opacity="0.75"/>
      <rect x="112" y="26" width="56" height="10" rx="5" fill="#6890c0" opacity="0.6"/>
      <ellipse cx="140" cy="38" rx="20" ry="8" fill="#a8d4f8" opacity="0.6"/>
      {/* Lamp cord */}
      <line x1="140" y1="12" x2="140" y2="4" stroke="#6890c0" strokeWidth="2.5" strokeLinecap="round"/>

      {/* UV rays from lamp */}
      {[-28,-18,-8,0,8,18,28].map((dx, i) => (
        <line key={i} x1={140 + dx} y1={42} x2={140 + dx * 0.6} y2={66}
          stroke="#ffe066" strokeWidth={i % 2 === 0 ? 2 : 1.2} strokeLinecap="round" opacity="0.55"/>
      ))}

      {/* Lower lip */}
      <path d="M74 110 Q95 132 140 136 Q185 132 206 110 Q195 122 140 125 Q85 122 74 110 Z" fill="#d44868" opacity="0.82"/>
      {/* Upper lip */}
      <path d="M74 110 Q86 92 110 88 Q125 85 140 84 Q155 85 170 88 Q194 92 206 110 Q195 100 140 104 Q85 100 74 110 Z" fill="#e85878" opacity="0.88"/>
      {/* Lip shine */}
      <ellipse cx="123" cy="96" rx="20" ry="5" fill="rgba(255,255,255,0.4)" transform="rotate(-8 123 96)"/>

      {/* Teeth row */}
      {[0,1,2,3,4,5,6].map(i => {
        const x = 80 + i * 17.5
        return (
          <rect key={i} x={x} y={89} width={15} height={32} rx={4}
            fill="#fffef8" stroke="#e8e0c8" strokeWidth={1.2}/>
        )
      })}
      {/* Teeth brightness overlay */}
      <rect x="80" y="89" width="122.5" height="32" rx="4" fill="rgba(255,255,220,0.3)"/>

      {/* Sparkle center */}
      <path d="M140 55 L142 48 L144 55 L151 57 L144 59 L142 66 L140 59 L133 57 Z" fill="#ffe066" opacity="0.95"/>

      {/* Side sparkles */}
      <path d="M82 54 L84 47 L86 54 L93 56 L86 58 L84 65 L82 58 L75 56 Z" fill="#ffe066" opacity="0.75"/>
      <path d="M198 54 L200 47 L202 54 L209 56 L202 58 L200 65 L198 58 L191 56 Z" fill="#ffe066" opacity="0.75"/>

      {/* Small dot accents */}
      <circle cx="62" cy="88" r="4.5" fill="#ffe066" opacity="0.4"/>
      <circle cx="218" cy="88" r="4.5" fill="#ffe066" opacity="0.4"/>
      <circle cx="72" cy="128" r="3" fill="#ffe066" opacity="0.3"/>
      <circle cx="208" cy="128" r="3" fill="#ffe066" opacity="0.3"/>
    </svg>
  )
}

/* 02 ── Braces & Orthodontics */
export function BracesIllustration() {
  const TOOTH_COLOR = '#f4f0e4'
  const BRACKET_COLOR = '#a8ffe8'
  return (
    <svg viewBox="0 0 280 160" fill="none" xmlns="http://www.w3.org/2000/svg"
      style={{ width: '100%', height: '100%', display: 'block' }}>

      {/* Gum top */}
      <path d="M38 44 Q140 26 242 44 L242 72 Q140 54 38 72 Z" fill="#e07090" opacity="0.22"/>
      {/* Gum bottom */}
      <path d="M38 130 Q140 148 242 130 L242 104 Q140 122 38 104 Z" fill="#e07090" opacity="0.2"/>

      {/* Upper teeth — 7 */}
      {[0,1,2,3,4,5,6].map(i => {
        const x = 42 + i * 28.5
        return <rect key={i} x={x} y={46} width={24} height={48} rx={6} fill={TOOTH_COLOR} stroke="#ddd4b8" strokeWidth={1.5}/>
      })}

      {/* Lower teeth — 7 */}
      {[0,1,2,3,4,5,6].map(i => {
        const x = 42 + i * 28.5
        return <rect key={i} x={x} y={104} width={24} height={44} rx={6} fill={TOOTH_COLOR} stroke="#ddd4b8" strokeWidth={1.5}/>
      })}

      {/* Upper archwire */}
      <path d="M42 80 Q140 70 242 80" stroke="#c8d0d8" strokeWidth={4} fill="none" strokeLinecap="round"/>

      {/* Lower archwire */}
      <path d="M42 116 Q140 126 242 116" stroke="#c8d0d8" strokeWidth={4} fill="none" strokeLinecap="round"/>

      {/* Upper brackets */}
      {[0,1,2,3,4,5,6].map(i => {
        const x = 47 + i * 28.5
        return (
          <g key={i}>
            <rect x={x} y={74} width={14} height={13} rx={2.5} fill={BRACKET_COLOR} stroke="#0c7a6a" strokeWidth={1.5}/>
            <rect x={x + 2} y={79} width={10} height={3} rx={1} fill="#0c7a6a" opacity="0.55"/>
            {/* Ligature tie */}
            <rect x={x + 0.5} y={74.5} width={13} height={12} rx={2} stroke="#0c5a50" strokeWidth={0.8} fill="none" opacity="0.4"/>
          </g>
        )
      })}

      {/* Lower brackets */}
      {[0,1,2,3,4,5,6].map(i => {
        const x = 47 + i * 28.5
        return (
          <g key={i}>
            <rect x={x} y={112} width={14} height={13} rx={2.5} fill={BRACKET_COLOR} stroke="#0c7a6a" strokeWidth={1.5}/>
            <rect x={x + 2} y={117} width={10} height={3} rx={1} fill="#0c7a6a" opacity="0.55"/>
          </g>
        )
      })}

      {/* Elastic ligatures (orange) on alternate brackets */}
      {[0,2,4,6].map(i => {
        const x = 47 + i * 28.5
        return (
          <rect key={i} x={x + 0.5} y={74.5} width={13} height={12} rx={2} stroke="#ff8a65" strokeWidth={1.2} fill="none" opacity="0.65}"/>
        )
      })}

      {/* Decorative dots */}
      <circle cx="22" cy="88" r="5" fill="#a8ffe8" opacity="0.4"/>
      <circle cx="258" cy="88" r="5" fill="#a8ffe8" opacity="0.4"/>
    </svg>
  )
}

/* 03 ── Dental Implants */
export function ImplantIllustration() {
  return (
    <svg viewBox="0 0 280 160" fill="none" xmlns="http://www.w3.org/2000/svg"
      style={{ width: '100%', height: '100%', display: 'block' }}>
      <defs>
        <linearGradient id="iTitanium" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#888898"/>
          <stop offset="35%" stopColor="#c8d0dc"/>
          <stop offset="60%" stopColor="#b0b8c4"/>
          <stop offset="100%" stopColor="#888898"/>
        </linearGradient>
        <linearGradient id="iBone" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f4ece0"/>
          <stop offset="100%" stopColor="#e8d8c4"/>
        </linearGradient>
      </defs>

      {/* Jaw bone */}
      <path d="M28 122 Q80 106 140 104 Q200 106 252 122 L254 158 Q200 145 140 144 Q80 145 26 158 Z" fill="url(#iBone)"/>
      <path d="M28 122 Q80 106 140 104 Q200 106 252 122" stroke="#dcc8a8" strokeWidth="3" fill="none"/>
      {/* Bone texture */}
      {[70,100,140,180,210].map(x => (
        <line key={x} x1={x} y1={122} x2={x} y2={150} stroke="#d8c090" strokeWidth="1.5" opacity="0.45"/>
      ))}
      {/* Bone marrow dots */}
      {[[80,138],[120,144],[160,142],[200,138],[90,150],[150,152],[210,150]].map(([x,y],i) => (
        <circle key={i} cx={x} cy={y} r="2.5" fill="#d0b888" opacity="0.5"/>
      ))}

      {/* Implant screw (titanium) */}
      <rect x="128" y="108" width="24" height="52" rx="5" fill="url(#iTitanium)"/>
      {/* Thread lines */}
      {[116,122,128,134,140,146,152].map(y => (
        <line key={y} x1="128" y1={y} x2="152" y2={y} stroke="rgba(0,0,0,0.12)" strokeWidth="1.5"/>
      ))}
      {/* Implant top connector */}
      <rect x="126" y="104" width="28" height="8" rx="4" fill="#a0a8b4"/>

      {/* Abutment */}
      <path d="M124 88 L128 106 L152 106 L156 88 Q148 80 140 80 Q132 80 124 88 Z" fill="#c0c8d4"/>
      <rect x="126" y="85" width="28" height="7" rx="3.5" fill="#a8b0bc"/>

      {/* Crown */}
      <path d="M115 36 C112 22 118 8 132 3 C136 1 138 0 140 0 C142 0 144 1 148 3 C162 8 168 22 165 36 C163 48 157 58 152 66 C146 76 143 82 140 82 C137 82 134 76 128 66 C123 58 117 48 115 36 Z"
        fill="#f0ead8"/>
      <ellipse cx="130" cy="22" rx="12" ry="20" fill="rgba(255,255,255,0.42)" transform="rotate(-18 130 22)"/>
      <path d="M115 36 C112 22 118 8 132 3 C136 1 138 0 140 0 C142 0 144 1 148 3 C162 8 168 22 165 36 C163 48 157 58 152 66 C146 76 143 82 140 82 C137 82 134 76 128 66 C123 58 117 48 115 36 Z"
        stroke="#d4c498" strokeWidth="2" fill="none"/>
      {/* Crown cusps */}
      <ellipse cx="128" cy="9" rx="11" ry="15" fill="#e8e0c0"/>
      <ellipse cx="140" cy="2" rx="13" ry="15" fill="#ece4c4"/>
      <ellipse cx="152" cy="9" rx="11" ry="15" fill="#e8e0c0"/>

      {/* Osseointegration (bone growing around implant) */}
      <path d="M126 120 Q114 138 116 155" stroke="#d4c098" strokeWidth="7" strokeLinecap="round" fill="none" opacity="0.65"/>
      <path d="M154 120 Q166 138 164 155" stroke="#d4c098" strokeWidth="7" strokeLinecap="round" fill="none" opacity="0.65"/>

      {/* Labels */}
      <rect x="178" y="28" width="62" height="20" rx="10" fill="rgba(12,122,106,0.12)"/>
      <text x="209" y="43" fontSize="12" fill="#0c7a6a" fontFamily="system-ui, sans-serif" fontWeight="700" textAnchor="middle">Crown</text>
      <line x1="166" y1="38" x2="178" y2="38" stroke="#0c7a6a" strokeWidth="1.5" opacity="0.55" strokeDasharray="3 2"/>

      <rect x="178" y="108" width="66" height="20" rx="10" fill="rgba(124,90,191,0.12)"/>
      <text x="211" y="123" fontSize="12" fill="#7c5abf" fontFamily="system-ui, sans-serif" fontWeight="700" textAnchor="middle">Implant</text>
      <line x1="152" y1="118" x2="178" y2="118" stroke="#7c5abf" strokeWidth="1.5" opacity="0.55" strokeDasharray="3 2"/>
    </svg>
  )
}

/* 04 ── Root Canal Treatment */
export function RootCanalIllustration() {
  return (
    <svg viewBox="0 0 280 160" fill="none" xmlns="http://www.w3.org/2000/svg"
      style={{ width: '100%', height: '100%', display: 'block' }}>
      <defs>
        <radialGradient id="rPulse" cx="50%" cy="45%" r="55%">
          <stop offset="0%" stopColor="#ff8a65" stopOpacity="0.5"/>
          <stop offset="100%" stopColor="#ff8a65" stopOpacity="0"/>
        </radialGradient>
      </defs>

      {/* Roots (left & right, cross-section visible) */}
      <path d="M118 130 Q108 148 104 165" stroke="#d4cca8" strokeWidth="12" strokeLinecap="round" fill="none"/>
      <path d="M162 132 Q172 150 176 165" stroke="#d4cca8" strokeWidth="12" strokeLinecap="round" fill="none"/>

      {/* Gum */}
      <ellipse cx="140" cy="132" rx="46" ry="11" fill="#e07090" opacity="0.62"/>

      {/* Tooth crown (translucent cross-section) */}
      <path d="M90 78 C87 62 94 46 108 38 C116 33 128 30 140 30 C152 30 164 33 172 38 C186 46 193 62 190 78 C188 90 180 100 172 108 C162 118 152 124 140 124 C128 124 118 118 108 108 C100 100 92 90 90 78 Z"
        fill="rgba(216,206,172,0.52)" stroke="#c8b888" strokeWidth="2.2"/>

      {/* Dentin layer */}
      <path d="M102 78 C98 64 104 50 115 43 C122 39 130 37 140 37 C150 37 158 39 165 43 C176 50 182 64 178 78 C176 88 168 98 160 106 C152 114 146 118 140 118 C134 118 128 114 120 106 C112 98 104 88 102 78 Z"
        fill="rgba(232,200,100,0.3)" stroke="none"/>

      {/* Pulp glow */}
      <ellipse cx="140" cy="82" rx="30" ry="48" fill="url(#rPulse)"/>

      {/* Pulp chamber */}
      <path d="M124 76 Q120 92 122 110 Q123 122 128 130 L152 130 Q157 122 158 110 Q160 92 156 76 Z"
        fill="#ff8a65" opacity="0.52"/>

      {/* Root canals (pulp) */}
      <path d="M132 130 Q128 148 126 163" stroke="#ff7050" strokeWidth="6" strokeLinecap="round" fill="none" opacity="0.6"/>
      <path d="M148 130 Q152 148 154 163" stroke="#ff7050" strokeWidth="6" strokeLinecap="round" fill="none" opacity="0.6"/>

      {/* Dental file in canal */}
      <rect x="137" y="18" width="6" height="130" rx="3" fill="#b0b8c0" opacity="0.88"/>
      {/* File spiral markings */}
      {[40,52,64,76,88,100,112,122].map((y, i) => (
        <line key={y} x1={134} y1={y} x2={143} y2={y + 5}
          stroke="#8890a0" strokeWidth="1.5" strokeLinecap="round" opacity="0.75"/>
      ))}
      {/* File handle */}
      <rect x="131" y="10" width="18" height="14" rx="5" fill="#c0c8d4" stroke="#9098a4" strokeWidth="1.5"/>
      <rect x="134" y="7" width="12" height="7" rx="2.5" fill="#a0a8b4"/>

      {/* Pain lightning bolts (before treatment) — right side */}
      <path d="M198 46 L194 60 L200 60 L196 76" stroke="#ff8a65" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none" opacity="0.7"/>
      <path d="M218 38 L214 50 L220 50 L216 64" stroke="#ff6040" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none" opacity="0.55"/>

      {/* "Pain free" checkmark (right bottom) */}
      <circle cx="228" cy="122" r="22" fill="rgba(12,122,106,0.1)" stroke="#0c7a6a" strokeWidth="2"/>
      <path d="M218 122 L225 129 L238 114" stroke="#0c7a6a" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none"/>

      {/* Gutta-percha fill (sealed right canal — shows completed side) */}
      <path d="M150 100 Q154 118 155 130" stroke="#d08820" strokeWidth="5" strokeLinecap="round" fill="none" opacity="0.55"/>
    </svg>
  )
}

/* 05 ── Smile Makeover */
export function SmileIllustration() {
  return (
    <svg viewBox="0 0 280 160" fill="none" xmlns="http://www.w3.org/2000/svg"
      style={{ width: '100%', height: '100%', display: 'block' }}>

      {/* Divider */}
      <line x1="140" y1="0" x2="140" y2="160" stroke="#ddd" strokeWidth="1.5" strokeDasharray="5 4"/>

      {/* BEFORE label */}
      <rect x="12" y="10" width="58" height="20" rx="10" fill="#f4f0ec"/>
      <text x="41" y="24.5" fontSize="11.5" fill="#888" fontFamily="system-ui,sans-serif" fontWeight="700" textAnchor="middle">Before</text>

      {/* AFTER label */}
      <rect x="210" y="10" width="58" height="20" rx="10" fill="rgba(12,122,106,0.12)"/>
      <text x="239" y="24.5" fontSize="11.5" fill="#0c7a6a" fontFamily="system-ui,sans-serif" fontWeight="700" textAnchor="middle">After</text>

      {/* ── LEFT (BEFORE) ─────────────────────── */}
      {/* Gum */}
      <path d="M14 58 Q72 44 136 52" stroke="#c07080" strokeWidth="4" fill="none" strokeLinecap="round" opacity="0.7"/>
      <path d="M14 58 Q72 44 136 52 L136 115 Q72 118 14 112 Z" fill="#e07090" opacity="0.12"/>

      {/* Before teeth (yellowed, uneven) */}
      {[0,1,2,3,4].map(i => {
        const x = 16 + i * 23.5
        const tilt = (i - 2) * 3.5
        return (
          <rect key={i} x={x} y={54} width={20} height={50} rx={5}
            fill="#cec060" stroke="#b8a840" strokeWidth={1.5}
            transform={`rotate(${tilt} ${x + 10} 104)`}/>
        )
      })}
      {/* Chips / imperfections on before */}
      <path d="M110 54 L122 62 L134 54" stroke="#b0a030" strokeWidth="1.8" fill="none" opacity="0.7"/>
      <path d="M62 54 L65 60" stroke="#b0a030" strokeWidth="2" strokeLinecap="round" opacity="0.5"/>

      {/* Before lower lip */}
      <path d="M14 104 Q72 124 136 112" stroke="#c04060" strokeWidth="4.5" fill="none" strokeLinecap="round" opacity="0.7"/>
      {/* Before upper lip */}
      <path d="M14 58 Q40 48 72 46 Q104 44 136 52" fill="#d44868" opacity="0.55"/>

      {/* ── RIGHT (AFTER) ─────────────────────── */}
      {/* Gum */}
      <path d="M144 50 Q200 38 266 50" stroke="#e07090" strokeWidth="4.5" fill="none" strokeLinecap="round"/>
      <path d="M144 50 Q200 38 266 50 L266 116 Q200 118 144 116 Z" fill="#e07090" opacity="0.12"/>

      {/* After teeth (perfect white) */}
      {[0,1,2,3,4].map(i => {
        const x = 146 + i * 24
        return (
          <rect key={i} x={x} y={52} width={21} height={55} rx={5.5}
            fill="white" stroke="#e8e0d0" strokeWidth={1.5}/>
        )
      })}
      {/* Teeth sheen */}
      <rect x="146" y="52" width="120" height="20" rx="5" fill="rgba(255,255,240,0.65)"/>

      {/* After lower lip */}
      <path d="M144 107 Q200 128 266 116" stroke="#d44868" strokeWidth="5" fill="none" strokeLinecap="round"/>
      {/* After upper lip highlight */}
      <ellipse cx="200" cy="58" rx="38" ry="6" fill="rgba(255,255,255,0.35)"/>

      {/* After-side sparkles */}
      <path d="M258 30 L260 23 L262 30 L269 32 L262 34 L260 41 L258 34 L251 32 Z" fill="#ffe066" opacity="0.88"/>
      <path d="M270 52 L272 46 L274 52 L280 54 L274 56 L272 62 L270 56 L264 54 Z" fill="#ffe066" opacity="0.72"/>
      <circle cx="275" cy="80" r="3.5" fill="#ffe066" opacity="0.6"/>
      <circle cx="268" cy="34" r="2.5" fill="#a8ffe8" opacity="0.7"/>
    </svg>
  )
}

/* 06 ── Paediatric Dentistry */
export function PaedoIllustration() {
  return (
    <svg viewBox="0 0 280 160" fill="none" xmlns="http://www.w3.org/2000/svg"
      style={{ width: '100%', height: '100%', display: 'block' }}>

      {/* ── CHILD FACE (left) ────────────────────────── */}
      <circle cx="90" cy="84" r="58" fill="#f8dfb5"/>

      {/* Hair */}
      <ellipse cx="90" cy="52" rx="62" ry="42" fill="#3a1a0e"/>
      <rect x="28" y="48" width="16" height="52" rx="8" fill="#3a1a0e"/>
      <rect x="146" y="48" width="16" height="52" rx="8" fill="#3a1a0e"/>
      {/* Bangs */}
      <path d="M28 72 Q46 56 66 72" stroke="#3a1a0e" strokeWidth="13" strokeLinecap="round" fill="none"/>
      <path d="M64 68 Q82 55 96 68" stroke="#3a1a0e" strokeWidth="13" strokeLinecap="round" fill="none"/>
      <path d="M96 68 Q110 55 126 68" stroke="#3a1a0e" strokeWidth="13" strokeLinecap="round" fill="none"/>

      {/* Ears */}
      <ellipse cx="30" cy="88" rx="9" ry="14" fill="#f0c080"/>
      <ellipse cx="150" cy="88" rx="9" ry="14" fill="#f0c080"/>

      {/* Eyes — big & friendly */}
      <ellipse cx="72" cy="86" rx="13" ry="14" fill="white"/>
      <ellipse cx="108" cy="86" rx="13" ry="14" fill="white"/>
      <circle cx="74" cy="88" r="8.5" fill="#2a2015"/>
      <circle cx="110" cy="88" r="8.5" fill="#2a2015"/>
      {/* Eye shine */}
      <circle cx="76" cy="85" r="3" fill="white"/>
      <circle cx="112" cy="85" r="3" fill="white"/>
      <circle cx="71" cy="90" r="1.5" fill="white" opacity="0.6"/>

      {/* Nose */}
      <ellipse cx="90" cy="104" rx="7" ry="5" fill="#e8a860" opacity="0.65"/>

      {/* Open mouth showing baby teeth */}
      <path d="M68 118 Q90 142 112 118" fill="#c8384e" opacity="0.9"/>
      <path d="M68 118 Q90 130 112 118" fill="white"/>
      {/* Baby teeth row (4 cute teeth) */}
      {[0,1,2,3].map(i => (
        <rect key={i} x={71 + i * 11.5} y={119} width={10} height={10} rx={3.5}
          fill="white" stroke="#e4d8c0" strokeWidth={1.2}/>
      ))}

      {/* Rosy cheeks */}
      <ellipse cx="55" cy="110" rx="15" ry="10" fill="#ffb3c6" opacity="0.58"/>
      <ellipse cx="125" cy="110" rx="15" ry="10" fill="#ffb3c6" opacity="0.58"/>

      {/* ── DENTIST (right, simplified) ─────────────── */}
      {/* Body/coat */}
      <path d="M198 90 L205 88 L232 88 L259 88 L266 90 L270 155 L194 155 Z" fill="#ddeef0"/>

      {/* Head */}
      <circle cx="232" cy="58" r="36" fill="#f5c08a"/>
      {/* Hair */}
      <ellipse cx="232" cy="36" rx="38" ry="26" fill="#1a0a06"/>

      {/* Dentist eyes */}
      <ellipse cx="221" cy="57" rx="7.5" ry="8" fill="white"/>
      <ellipse cx="243" cy="57" rx="7.5" ry="8" fill="white"/>
      <circle cx="222.5" cy="59" r="5" fill="#2a3020"/>
      <circle cx="244.5" cy="59" r="5" fill="#2a3020"/>
      <circle cx="223.5" cy="57" r="2" fill="white"/>
      <circle cx="245.5" cy="57" r="2" fill="white"/>

      {/* Dental mask */}
      <rect x="208" y="67" width="48" height="30" rx="9" fill="#a8cce0" opacity="0.9"/>
      <path d="M208 80 Q232 90 256 80" stroke="rgba(255,255,255,0.45)" strokeWidth="1.5" fill="none"/>

      {/* Dental mirror tool (pointed at child) */}
      <line x1="215" y1="92" x2="162" y2="115" stroke="#b8c0c8" strokeWidth="4.5" strokeLinecap="round"/>
      <circle cx="158" cy="117" r="10" fill="#ccd4dc" stroke="#9098a4" strokeWidth="2"/>
      <circle cx="158" cy="117" r="6" fill="#dce8f0" opacity="0.75"/>

      {/* Stars / fun elements */}
      <path d="M12 28 L14 21 L16 28 L23 30 L16 32 L14 39 L12 32 L5 30 Z" fill="#ffe066" opacity="0.85"/>
      <path d="M254 20 L256 13 L258 20 L265 22 L258 24 L256 31 L254 24 L247 22 Z" fill="#ffe066" opacity="0.82"/>
      <path d="M10 138 L12 132 L14 138 L20 140 L14 142 L12 148 L10 142 L4 140 Z" fill="#ffb3c6" opacity="0.78"/>
      <path d="M256 140 L258 134 L260 140 L266 142 L260 144 L258 150 L256 144 L250 142 Z" fill="#a8ffe8" opacity="0.75"/>

      {/* Floating tooth icon */}
      <path d="M270 82 C267 75 270 68 276 65 C278 64 280 63.5 282 64 C284 63.5 286 64 288 65 C294 68 297 75 294 82 C292 87 288 91 286 95 Q284 99 282 99 Q280 99 278 95 C276 91 272 87 270 82 Z"
        fill="#fff4e8" stroke="#e4d080" strokeWidth="1.8"/>
    </svg>
  )
}

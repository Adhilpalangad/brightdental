import React, { useRef, useMemo, Suspense } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Environment, Float, Sparkles } from '@react-three/drei'
import { EffectComposer, Bloom } from '@react-three/postprocessing'
import * as THREE from 'three'

/* ── Shared lathe tooth builder ─────────────────────────────── */
function useTooth(pts, segs = 44) {
  return useMemo(() => {
    const geo = new THREE.LatheGeometry(pts.map(([x, y]) => new THREE.Vector2(x, y)), segs)
    geo.computeVertexNormals()
    return geo
  }, [])
}

/* ── 01 Whitening: glowing pearlescent tooth ────────────────── */
function WhiteningIcon() {
  const ref  = useRef()
  const geo  = useTooth([
    [0.005,-1.0],[0.10,-0.8],[0.16,-0.55],[0.18,-0.34],
    [0.14,-0.2],[0.22,0.0],[0.30,0.25],[0.32,0.50],
    [0.28,0.72],[0.18,0.88],[0.06,0.98],[0.005,1.04],
  ])
  const mat  = useRef()
  useFrame(({ clock }) => {
    ref.current.rotation.y += 0.018
    ref.current.position.y = Math.sin(clock.elapsedTime * 1.5) * 0.06
    if (mat.current) mat.current.emissiveIntensity = 0.3 + Math.sin(clock.elapsedTime * 2) * 0.25
  })
  return (
    <group>
      <mesh ref={ref} geometry={geo}>
        <meshPhysicalMaterial ref={mat}
          color="#fffcf5" roughness={0.04} clearcoat={1} clearcoatRoughness={0.03}
          emissive="#ffe066" emissiveIntensity={0.3} envMapIntensity={2.5}
          transmission={0.06} ior={1.5}
        />
      </mesh>
      {/* Glow ring */}
      <mesh ref={ref} position={[0,-0.25,0]}>
        <torusGeometry args={[0.22, 0.03, 8, 60]} />
        <meshStandardMaterial color="#ffe066" emissive="#ffe066" emissiveIntensity={1.2} transparent opacity={0.6} />
      </mesh>
    </group>
  )
}

/* ── 02 Braces: tooth + wire + brackets ─────────────────────── */
function BracesIcon() {
  const ref = useRef()
  const geo = useTooth([
    [0.005,-0.9],[0.09,-0.7],[0.15,-0.45],[0.17,-0.25],
    [0.13,-0.1],[0.20,0.1],[0.28,0.35],[0.30,0.6],
    [0.26,0.8],[0.16,0.95],[0.005,1.02],
  ])
  useFrame(({ clock }) => {
    ref.current.rotation.y += 0.015
    ref.current.position.y = Math.sin(clock.elapsedTime * 1.2) * 0.06
  })
  return (
    <group ref={ref}>
      <mesh geometry={geo}>
        <meshPhysicalMaterial color="#f0ede5" roughness={0.06} clearcoat={0.9} envMapIntensity={1.8} />
      </mesh>
      {/* Archwire */}
      <mesh position={[0, 0.28, 0.19]} rotation={[0, 0, 0]}>
        <torusGeometry args={[0.26, 0.010, 6, 50, Math.PI * 1.15]} />
        <meshStandardMaterial color="#d0d0d0" roughness={0.08} metalness={0.95} />
      </mesh>
      {/* Brackets */}
      {[-0.14, 0, 0.14].map((x, i) => (
        <mesh key={i} position={[x, 0.28, 0.21]}>
          <boxGeometry args={[0.065, 0.055, 0.035]} />
          <meshStandardMaterial color="#e0e0e0" roughness={0.12} metalness={0.92}
            emissive="#a8ffe8" emissiveIntensity={0.05} />
        </mesh>
      ))}
    </group>
  )
}

/* ── 03 Implant: crown + abutment + threaded screw ──────────── */
function ImplantIcon() {
  const ref = useRef()
  const geo = useTooth([
    [0.005, 0.0],[0.09,-0.1],[0.15,-0.2],
    [0.20, 0.1],[0.26,0.35],[0.28,0.60],
    [0.24, 0.80],[0.14,0.95],[0.005,1.02],
  ])
  const screwRef = useRef()
  useFrame(({ clock }) => {
    ref.current.rotation.y += 0.015
    ref.current.position.y = Math.sin(clock.elapsedTime * 1.1) * 0.06
    if (screwRef.current) screwRef.current.material.emissiveIntensity = 0.08 + Math.sin(clock.elapsedTime * 1.8) * 0.06
  })
  return (
    <group ref={ref}>
      <mesh geometry={geo}>
        <meshPhysicalMaterial color="#f0ede5" roughness={0.07} clearcoat={0.95} envMapIntensity={1.8} />
      </mesh>
      <mesh position={[0, -0.22, 0]}>
        <cylinderGeometry args={[0.10, 0.14, 0.26, 14]} />
        <meshStandardMaterial color="#e0e0e0" roughness={0.08} metalness={0.92} />
      </mesh>
      <mesh ref={screwRef} position={[0, -0.74, 0]}>
        <cylinderGeometry args={[0.068, 0.058, 0.84, 12]} />
        <meshStandardMaterial color="#b0b0b0" roughness={0.13} metalness={0.96}
          emissive="#12a38e" emissiveIntensity={0.08} />
      </mesh>
      {[-0.60,-0.44,-0.28,-0.12,0.04].map((y, i) => (
        <mesh key={i} position={[0, y, 0]}>
          <torusGeometry args={[0.085, 0.013, 5, 22]} />
          <meshStandardMaterial color="#999" roughness={0.1} metalness={0.96} />
        </mesh>
      ))}
    </group>
  )
}

/* ── 04 Root canal: translucent tooth with pulsing nerve ────── */
function RootCanalIcon() {
  const ref     = useRef()
  const pulseRef = useRef()
  const geo = useTooth([
    [0.005,-1.0],[0.10,-0.8],[0.16,-0.55],[0.18,-0.34],
    [0.14,-0.2],[0.22,0.0],[0.30,0.3],[0.32,0.55],
    [0.28,0.75],[0.18,0.9],[0.005,1.0],
  ])
  useFrame(({ clock }) => {
    ref.current.rotation.y += 0.017
    ref.current.position.y = Math.sin(clock.elapsedTime * 1.3) * 0.06
    if (pulseRef.current) pulseRef.current.material.emissiveIntensity = 0.4 + Math.sin(clock.elapsedTime * 3.5) * 0.35
  })
  return (
    <group ref={ref}>
      <mesh geometry={geo}>
        <meshPhysicalMaterial color="#f0ede5" roughness={0.07} clearcoat={0.95}
          transparent opacity={0.68} envMapIntensity={1.8} />
      </mesh>
      {/* Nerve canal */}
      <mesh ref={pulseRef} position={[0, 0, 0]}>
        <cylinderGeometry args={[0.038, 0.012, 1.70, 8]} />
        <meshStandardMaterial color="#ff6b4a" emissive="#ff4422" emissiveIntensity={0.6}
          transparent opacity={0.85} />
      </mesh>
      {/* Canal tip glow */}
      <mesh position={[0, -0.95, 0]}>
        <sphereGeometry args={[0.04, 8, 8]} />
        <meshStandardMaterial color="#ff6b4a" emissive="#ff4422" emissiveIntensity={1.5}
          transparent opacity={0.9} />
      </mesh>
    </group>
  )
}

/* ── 05 Smile makeover: arc of gleaming teeth ───────────────── */
function SmileMakeoverIcon() {
  const group = useRef()
  const N = 7
  const geo = useTooth([
    [0.005,-0.5],[0.07,-0.38],[0.12,-0.2],[0.13,-0.0],
    [0.12,0.18],[0.10,0.32],[0.06,0.44],[0.005,0.5],
  ], 24)
  useFrame(({ clock }) => {
    group.current.rotation.y += 0.011
    group.current.position.y = Math.sin(clock.elapsedTime) * 0.06
  })
  return (
    <group ref={group}>
      {Array.from({ length: N }).map((_, i) => {
        const angle = ((i - (N - 1) / 2) / (N - 1)) * Math.PI * 0.62
        const r = 0.95
        return (
          <mesh key={i} geometry={geo}
            position={[Math.sin(angle) * r, 0, -Math.cos(angle) * r * 0.32]}
            rotation={[0, -angle, 0]}
          >
            <meshPhysicalMaterial
              color="#f9f7f0" roughness={0.05} clearcoat={0.95}
              emissive="#0c7a6a" emissiveIntensity={0.04 + i * 0.012}
              envMapIntensity={1.8}
            />
          </mesh>
        )
      })}
      {/* Smile glow arc */}
      <mesh position={[0, -0.5, 0]}>
        <torusGeometry args={[0.95, 0.025, 5, 60, Math.PI * 0.62]} />
        <meshStandardMaterial color="#a8ffe8" emissive="#a8ffe8" emissiveIntensity={0.9} transparent opacity={0.5} />
      </mesh>
    </group>
  )
}

/* ── 06 Paediatric: cute baby tooth with blush & stars ──────── */
function PaedoIcon() {
  const ref  = useRef()
  const star = useRef()
  const geo  = useTooth([
    [0.005,-0.7],[0.12,-0.55],[0.18,-0.35],[0.20,-0.1],
    [0.24,0.12],[0.28,0.36],[0.26,0.58],[0.18,0.72],[0.005,0.8],
  ], 36)
  useFrame(({ clock }) => {
    const t = clock.elapsedTime
    ref.current.rotation.y += 0.020
    ref.current.rotation.z = Math.sin(t * 1.8) * 0.08
    ref.current.position.y = Math.sin(t * 2.0) * 0.07
    if (star.current) star.current.rotation.z += 0.04
  })
  return (
    <group ref={ref}>
      <mesh geometry={geo}>
        <meshPhysicalMaterial color="#fefbe6" roughness={0.04} clearcoat={1}
          clearcoatRoughness={0.03} emissive="#ffe066" emissiveIntensity={0.14}
          envMapIntensity={2.2} />
      </mesh>
      {/* Blush cheeks */}
      {[-0.18, 0.18].map((x, i) => (
        <mesh key={i} position={[x, 0.16, 0.23]}>
          <sphereGeometry args={[0.058, 8, 8]} />
          <meshStandardMaterial color="#ffb3c6" transparent opacity={0.6} />
        </mesh>
      ))}
      {/* Rotating star */}
      <group ref={star} position={[0.24, 0.65, 0.12]}>
        {[0, 1, 2, 3, 4].map(i => (
          <mesh key={i} rotation={[0, 0, (i / 5) * Math.PI * 2]}>
            <boxGeometry args={[0.06, 0.015, 0.015]} />
            <meshStandardMaterial color="#ffe066" emissive="#ffe066" emissiveIntensity={1.5} />
          </mesh>
        ))}
      </group>
    </group>
  )
}

const ICONS = {
  whitening: WhiteningIcon,
  braces:    BracesIcon,
  implant:   ImplantIcon,
  rootcanal: RootCanalIcon,
  smile:     SmileMakeoverIcon,
  paedo:     PaedoIcon,
}

export default function ServiceIcon({ type, height = 180 }) {
  const Icon = ICONS[type] || WhiteningIcon
  return (
    <Canvas
      style={{ width: '100%', height }}
      camera={{ position: [0, 0, 2.9], fov: 37 }}
      gl={{ antialias: true, alpha: true }}
      dpr={[1, 1.6]}
    >
      <ambientLight intensity={0.45} />
      <directionalLight position={[3, 4, 3]} intensity={1.6} />
      <pointLight position={[-2, 1, 2]} intensity={0.6} color="#a8ffe8" />
      <pointLight position={[2, -1, 1]} intensity={0.3} color="#ffe066" />
      <Suspense fallback={null}>
        <Environment preset="studio" />
        <Float speed={2} rotationIntensity={0.05} floatIntensity={0.08}>
          <Icon />
        </Float>
        <Sparkles count={20} scale={3} size={1.5} speed={0.3} color="#a8ffe8" opacity={0.5} />
        <EffectComposer>
          <Bloom intensity={0.8} luminanceThreshold={0.75} luminanceSmoothing={0.9} mipmapBlur />
        </EffectComposer>
      </Suspense>
    </Canvas>
  )
}

import React, { useRef, useMemo, Suspense } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Environment, Float, Html } from '@react-three/drei'
import { EffectComposer, Bloom } from '@react-three/postprocessing'
import * as THREE from 'three'

/* ── Tooth layer geometries ─────────────────────────────────── */
function useLayerGeo(pts, segs = 50) {
  return useMemo(() => {
    const geo = new THREE.LatheGeometry(pts.map(([x, y]) => new THREE.Vector2(x, y)), segs)
    geo.computeVertexNormals()
    return geo
  }, [])
}

/* ── Animated cross-section tooth ──────────────────────────── */
function CrossSectionTooth() {
  const groupRef = useRef()
  const enamelRef = useRef()

  // Enamel (outer, translucent so inner layers show through on cut side)
  const enamelGeo = useLayerGeo([
    [0.006,-1.8],[0.09,-1.5],[0.16,-1.1],[0.22,-0.70],
    [0.25,-0.44],[0.21,-0.25],[0.30,-0.02],[0.44,0.28],
    [0.52,0.65],[0.54,1.00],[0.50,1.30],[0.41,1.56],
    [0.27,1.76],[0.12,1.90],[0.006,1.96],
  ], 60)

  // Dentin (slightly smaller, warm ivory)
  const dentinGeo = useLayerGeo([
    [0.006,-1.70],[0.07,-1.40],[0.12,-1.00],[0.16,-0.62],
    [0.17,-0.38],[0.14,-0.22],[0.22,-0.02],[0.32,0.22],
    [0.38,0.58],[0.40,0.92],[0.37,1.22],[0.30,1.48],
    [0.20,1.66],[0.09,1.78],[0.006,1.83],
  ], 50)

  // Pulp chamber (core, glowing)
  const pulpGeo = useLayerGeo([
    [0.006,-1.50],[0.04,-1.10],[0.06,-0.70],[0.07,-0.35],
    [0.06,-0.10],[0.10, 0.15],[0.14, 0.40],[0.16, 0.65],
    [0.15, 0.88],[0.12, 1.06],[0.07, 1.18],[0.006,1.24],
  ], 30)

  // Cementum (thin root covering)
  const cementumGeo = useLayerGeo([
    [0.006,-1.80],[0.065,-1.55],[0.11,-1.15],[0.155,-0.72],
    [0.175,-0.44],[0.145,-0.24],[0.006,-0.12],
  ], 40)

  useFrame(({ clock }) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += 0.006
      groupRef.current.position.y = Math.sin(clock.elapsedTime * 0.7) * 0.08
    }
  })

  return (
    <group ref={groupRef}>
      {/* Cementum */}
      <mesh geometry={cementumGeo}>
        <meshPhysicalMaterial color="#c8b89a" roughness={0.6} metalness={0} />
      </mesh>

      {/* Pulp (glowing core) */}
      <mesh geometry={pulpGeo}>
        <meshStandardMaterial
          color="#ff8a65" emissive="#ff5722"
          emissiveIntensity={0.55}
          transparent opacity={0.9}
        />
      </mesh>

      {/* Dentin */}
      <mesh geometry={dentinGeo}>
        <meshPhysicalMaterial
          color="#e8d5b0" roughness={0.38} metalness={0}
          transparent opacity={0.88}
        />
      </mesh>

      {/* Enamel */}
      <mesh ref={enamelRef} geometry={enamelGeo} castShadow>
        <meshPhysicalMaterial
          color="#f5f2e8"
          roughness={0.04} metalness={0}
          clearcoat={1.0} clearcoatRoughness={0.03}
          transmission={0.14} thickness={1.5} ior={1.52}
          envMapIntensity={2.2}
          emissive="#0c7a6a" emissiveIntensity={0.05}
        />
      </mesh>

      {/* Gum line torus */}
      <mesh position={[0, -0.44, 0]}>
        <torusGeometry args={[0.24, 0.055, 12, 70]} />
        <meshPhysicalMaterial color="#e07a92" roughness={0.5} transparent opacity={0.75} />
      </mesh>

      {/* Root apex glow */}
      <mesh position={[0, -1.85, 0]}>
        <sphereGeometry args={[0.045, 10, 10]} />
        <meshStandardMaterial color="#a8ffe8" emissive="#a8ffe8" emissiveIntensity={1.6} />
      </mesh>

      {/* Ligament line */}
      <mesh position={[0, -1.1, 0]}>
        <torusGeometry args={[0.17, 0.008, 6, 50]} />
        <meshStandardMaterial color="#a8ffe8" emissive="#a8ffe8" emissiveIntensity={0.7} transparent opacity={0.5} />
      </mesh>
    </group>
  )
}

/* ── Orbiting micro molecules ───────────────────────────────── */
function Molecules() {
  const group = useRef()
  const N = 12
  const positions = useMemo(() =>
    Array.from({ length: N }, (_, i) => {
      const angle = (i / N) * Math.PI * 2
      const r = 1.8 + (i % 3) * 0.4
      return [Math.cos(angle) * r, (i % 4 - 1.5) * 0.6, Math.sin(angle) * r]
    }), [])

  useFrame(({ clock }) => {
    group.current.rotation.y = clock.elapsedTime * 0.15
  })

  return (
    <group ref={group}>
      {positions.map(([x, y, z], i) => (
        <mesh key={i} position={[x, y, z]}>
          <sphereGeometry args={[0.055, 8, 8]} />
          <meshStandardMaterial
            color={i % 3 === 0 ? '#a8ffe8' : i % 3 === 1 ? '#12a38e' : '#ffe066'}
            emissive={i % 3 === 0 ? '#a8ffe8' : i % 3 === 1 ? '#12a38e' : '#ffe066'}
            emissiveIntensity={0.7}
          />
        </mesh>
      ))}
    </group>
  )
}

export default function ToothAnatomyScene() {
  return (
    <Canvas
      camera={{ position: [0, 0, 5.5], fov: 42 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      dpr={[1, 1.8]}
      shadows
    >
      <ambientLight intensity={0.35} />
      <directionalLight position={[4, 5, 5]} intensity={1.6} castShadow />
      <directionalLight position={[-3, -2, 3]} intensity={0.5} color="#a8ffe8" />
      <pointLight position={[0, 0, 3]} intensity={0.8} color="#ffffff" />
      <pointLight position={[0, -4, 0]} intensity={0.4} color="#ff8a65" />

      <Suspense fallback={null}>
        <Environment preset="studio" />
        <Float speed={1.0} rotationIntensity={0.04} floatIntensity={0.12}>
          <CrossSectionTooth />
        </Float>
        <Molecules />
        <EffectComposer>
          <Bloom intensity={1.0} luminanceThreshold={0.70} luminanceSmoothing={0.85} mipmapBlur />
        </EffectComposer>
      </Suspense>
    </Canvas>
  )
}

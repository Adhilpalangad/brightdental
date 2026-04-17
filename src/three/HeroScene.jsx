import React, { useRef, useMemo, useEffect, Suspense } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Environment, Float, Sparkles, Stars } from '@react-three/drei'
import { EffectComposer, Bloom, Vignette, ChromaticAberration } from '@react-three/postprocessing'
import { BlendFunction } from 'postprocessing'
import * as THREE from 'three'

/* ── Force transparent scene background ────────────────────── */
function SceneSetup() {
  const { scene, gl } = useThree()
  useEffect(() => {
    scene.background = null
    gl.setClearColor(0x000000, 0)
  }, [scene, gl])
  return null
}

/* ── Camera parallax ────────────────────────────────────────── */
function CameraRig({ mouse }) {
  const { camera } = useThree()
  useFrame(() => {
    camera.position.x += (mouse.current.x * 0.9 - camera.position.x) * 0.035
    camera.position.y += (mouse.current.y * 0.55 - camera.position.y) * 0.035
    camera.lookAt(0, 0, 0)
  })
  return null
}

/* ── MATURE MOLAR tooth profile ─────────────────────────────── */
// Wide crown, prominent cusps, strong cervical narrowing — a full adult molar
function useMaturedToothGeo(scale = 1, segs = 96) {
  return useMemo(() => {
    // Profile rotated around Y axis → molar silhouette
    const raw = [
      [0.008, -2.60],  // root apex 1 (long roots)
      [0.06,  -2.40],
      [0.12,  -2.10],
      [0.19,  -1.80],
      [0.26,  -1.45],
      [0.30,  -1.10],
      [0.32,  -0.82],
      [0.28,  -0.58],  // cervical constriction (CEJ)
      [0.38,  -0.30],  // cervical bulge — wide molar shoulder
      [0.58,   0.00],  // widest point at equator
      [0.68,   0.30],  // wide crown body
      [0.72,   0.60],
      [0.70,   0.90],
      [0.64,   1.18],
      [0.56,   1.42],  // buccal cusp tip descending
      [0.44,   1.62],
      [0.30,   1.76],
      [0.16,   1.86],
      [0.06,   1.92],
      [0.008,  1.96],  // occlusal centre
    ]
    const pts = raw.map(([x, y]) => new THREE.Vector2(x * scale, y * scale))
    const geo = new THREE.LatheGeometry(pts, segs)
    geo.computeVertexNormals()
    return geo
  }, [scale, segs])
}

function useGlowGeo(scale = 1) {
  return useMemo(() => {
    const raw = [
      [0.008,-2.60],[0.07,-2.42],[0.14,-2.12],[0.21,-1.82],[0.28,-1.48],
      [0.32,-1.12],[0.36,-0.84],[0.31,-0.60],[0.42,-0.32],[0.64,0.00],
      [0.74,0.30],[0.78,0.62],[0.76,0.92],[0.70,1.20],[0.62,1.44],
      [0.50,1.64],[0.34,1.78],[0.18,1.88],[0.008,1.94],
    ]
    const pts = raw.map(([x, y]) => new THREE.Vector2(x * scale, y * scale))
    const geo = new THREE.LatheGeometry(pts, 80)
    geo.computeVertexNormals()
    return geo
  }, [scale])
}

/* ── Cusp bumps on occlusal surface ─────────────────────────── */
function CuspBumps({ scale = 1 }) {
  // 4 cusps arranged in a quad on the top of the molar
  const positions = useMemo(() => [
    [ 0.28 * scale,  1.94 * scale,  0.28 * scale],
    [-0.28 * scale,  1.94 * scale,  0.28 * scale],
    [ 0.28 * scale,  1.94 * scale, -0.28 * scale],
    [-0.28 * scale,  1.94 * scale, -0.28 * scale],
    [ 0.0,           2.02 * scale,  0.0],          // central fossa
  ], [scale])

  return (
    <>
      {positions.map(([x, y, z], i) => (
        <mesh key={i} position={[x, y, z]}>
          <sphereGeometry args={[i === 4 ? 0.06 * scale : 0.10 * scale, 16, 16]} />
          <meshPhysicalMaterial
            color={i === 4 ? '#e8e4d8' : '#f2efe5'}
            roughness={0.06}
            clearcoat={1.0}
            clearcoatRoughness={0.04}
            envMapIntensity={2.0}
          />
        </mesh>
      ))}
    </>
  )
}

/* ── Main central MOLAR ─────────────────────────────────────── */
function MainTooth() {
  const groupRef  = useRef()
  const enamelRef = useRef()
  const glowRef   = useRef()

  const SCALE     = 1.35   // << BIG mature tooth
  const enamelGeo = useMaturedToothGeo(SCALE, 96)
  const glowGeo   = useGlowGeo(SCALE * 1.06)

  useFrame(({ clock }) => {
    const t = clock.elapsedTime
    if (groupRef.current)  groupRef.current.position.y = Math.sin(t * 0.60) * 0.15
    if (enamelRef.current) enamelRef.current.rotation.y += 0.0025   // slow spin
    if (glowRef.current)   glowRef.current.rotation.y = enamelRef.current.rotation.y
  })

  return (
    <group ref={groupRef}>
      {/* Outer glow shell */}
      <mesh ref={glowRef} geometry={glowGeo}>
        <meshStandardMaterial
          color="#a8ffe8" transparent opacity={0.045}
          side={THREE.BackSide}
          emissive="#a8ffe8" emissiveIntensity={0.55}
          depthWrite={false}
        />
      </mesh>

      {/* Enamel crown — main body + occlusal cusps rotate together */}
      <group ref={enamelRef}>
        <mesh geometry={enamelGeo} castShadow receiveShadow>
          <meshPhysicalMaterial
            color="#f0ede3"
            roughness={0.035}
            metalness={0.0}
            clearcoat={1.0}
            clearcoatRoughness={0.025}
            transmission={0.08}
            thickness={2.2}
            ior={1.54}
            envMapIntensity={2.8}
            emissive="#0a5e52"
            emissiveIntensity={0.04}
          />
        </mesh>
        {/* Occlusal cusps — child of enamelRef so they rotate in sync */}
        <CuspBumps scale={SCALE} />
      </group>

      {/* Gum / cervical torus */}
      <mesh position={[0, -0.56 * SCALE, 0]}>
        <torusGeometry args={[0.30 * SCALE, 0.055 * SCALE, 14, 90]} />
        <meshPhysicalMaterial color="#d9758c" roughness={0.50} transparent opacity={0.72} />
      </mesh>

      {/* Root glow tip */}
      <mesh position={[0, -2.58 * SCALE, 0]}>
        <sphereGeometry args={[0.04 * SCALE, 10, 10]} />
        <meshStandardMaterial color="#a8ffe8" emissive="#a8ffe8" emissiveIntensity={2.0} />
      </mesh>

      {/* Cervical highlight ring */}
      <mesh position={[0, -0.30 * SCALE, 0]}>
        <torusGeometry args={[0.40 * SCALE, 0.008 * SCALE, 6, 100]} />
        <meshStandardMaterial color="#a8ffe8" emissive="#a8ffe8" emissiveIntensity={1.0} transparent opacity={0.4} />
      </mesh>
    </group>
  )
}

/* ── Orbiting small teeth (also molar-style) ─────────────────── */
function OrbitingTooth({ phase, radius, speed, yAmp }) {
  const ref   = useRef()
  const geo   = useMaturedToothGeo(0.28, 40)
  const angle = useRef(phase)

  useFrame(({ clock }) => {
    angle.current += speed
    const t = clock.elapsedTime
    ref.current.position.x = Math.cos(angle.current) * radius
    ref.current.position.z = Math.sin(angle.current) * radius
    ref.current.position.y = Math.sin(angle.current * 0.8 + phase) * yAmp
    ref.current.rotation.y += 0.022
    ref.current.rotation.x = Math.sin(t * 0.4 + phase) * 0.18
  })

  return (
    <mesh ref={ref} geometry={geo} castShadow>
      <meshPhysicalMaterial
        color="#ede9de" roughness={0.08}
        clearcoat={0.95} clearcoatRoughness={0.06}
        envMapIntensity={1.8}
        emissive="#0c7a6a" emissiveIntensity={0.06}
      />
    </mesh>
  )
}

/* ── Dental mirror ──────────────────────────────────────────── */
function DentalMirror({ phase, radius }) {
  const ref   = useRef()
  const angle = useRef(phase)

  useFrame(({ clock }) => {
    angle.current += 0.006
    const t = clock.elapsedTime
    ref.current.position.x = Math.cos(angle.current) * radius
    ref.current.position.z = Math.sin(angle.current) * radius
    ref.current.position.y = Math.sin(t * 0.45 + phase) * 0.5
    const dir = new THREE.Vector3(-ref.current.position.x, 0, -ref.current.position.z).normalize()
    ref.current.rotation.y = Math.atan2(dir.x, dir.z)
  })

  return (
    <group ref={ref}>
      <mesh rotation={[0, 0, Math.PI / 2.1]}>
        <cylinderGeometry args={[0.020, 0.014, 1.1, 10]} />
        <meshStandardMaterial color="#c8c8c8" roughness={0.12} metalness={0.96} />
      </mesh>
      <mesh position={[0.44, 0.20, 0]} rotation={[0, 0, 0.65]}>
        <cylinderGeometry args={[0.011, 0.011, 0.30, 8]} />
        <meshStandardMaterial color="#aaaaaa" roughness={0.2} metalness={0.9} />
      </mesh>
      <mesh position={[0.54, 0.30, 0]}>
        <cylinderGeometry args={[0.15, 0.15, 0.018, 28]} />
        <meshPhysicalMaterial
          color="#e0e8ff" roughness={0.0} metalness={1.0} envMapIntensity={4}
          emissive="#a8ffe8" emissiveIntensity={0.25}
        />
      </mesh>
    </group>
  )
}

/* ── Dental probe ───────────────────────────────────────────── */
function DentalProbe({ phase, radius }) {
  const ref   = useRef()
  const angle = useRef(phase)

  useFrame(({ clock }) => {
    angle.current += 0.008
    const t = clock.elapsedTime
    ref.current.position.x = Math.cos(angle.current) * radius
    ref.current.position.z = Math.sin(angle.current) * radius
    ref.current.position.y = Math.sin(t * 0.55 + phase) * 0.55
    ref.current.rotation.z = Math.sin(t * 0.4 + phase) * 0.4
  })

  return (
    <group ref={ref} rotation={[0, 0, 0.8]}>
      <mesh>
        <cylinderGeometry args={[0.017, 0.017, 1.3, 8]} />
        <meshStandardMaterial color="#bdbdbd" roughness={0.16} metalness={0.92} />
      </mesh>
      <mesh position={[0.06, -0.75, 0]} rotation={[0, 0, -0.5]}>
        <cylinderGeometry args={[0.007, 0.002, 0.32, 8]} />
        <meshStandardMaterial color="#888" roughness={0.3} metalness={0.8} />
      </mesh>
    </group>
  )
}

/* ── Energy orbit rings ─────────────────────────────────────── */
function OrbitRing({ tiltX, tiltZ, speed, color, radius, tube }) {
  const ref = useRef()
  useFrame(() => { ref.current.rotation.y += speed })
  return (
    <mesh ref={ref} rotation={[tiltX, 0, tiltZ]}>
      <torusGeometry args={[radius, tube, 6, 140]} />
      <meshStandardMaterial color={color} emissive={color} emissiveIntensity={1.1} transparent opacity={0.80} />
    </mesh>
  )
}

/* ── DNA helix accent ───────────────────────────────────────── */
function DNAHelix() {
  const group = useRef()
  const N = 28

  const positions = useMemo(() => {
    const arr = []
    for (let i = 0; i < N; i++) {
      const t = i / N
      const angle = t * Math.PI * 5
      const y = (t - 0.5) * 7.5
      arr.push(
        [Math.cos(angle) * 0.38, y, Math.sin(angle) * 0.38],
        [Math.cos(angle + Math.PI) * 0.38, y, Math.sin(angle + Math.PI) * 0.38],
      )
    }
    return arr
  }, [])

  useFrame(({ clock }) => {
    group.current.rotation.y = clock.elapsedTime * 0.14
  })

  return (
    <group ref={group} position={[5.5, 0, -1.5]}>
      {positions.map(([x, y, z], i) => (
        <mesh key={i} position={[x, y, z]}>
          <sphereGeometry args={[0.042, 10, 10]} />
          <meshStandardMaterial
            color={i % 2 === 0 ? '#a8ffe8' : '#0c7a6a'}
            emissive={i % 2 === 0 ? '#a8ffe8' : '#12a38e'}
            emissiveIntensity={0.7}
          />
        </mesh>
      ))}
    </group>
  )
}

/* ── Floating medical crosses ───────────────────────────────── */
function MedicalCross({ position }) {
  const ref = useRef()
  useFrame(({ clock }) => {
    ref.current.rotation.y = clock.elapsedTime * 0.38
    ref.current.position.y = position[1] + Math.sin(clock.elapsedTime * 0.85) * 0.18
  })
  return (
    <group ref={ref} position={position}>
      <mesh>
        <boxGeometry args={[0.065, 0.30, 0.065]} />
        <meshStandardMaterial color="#a8ffe8" emissive="#a8ffe8" emissiveIntensity={1.4} />
      </mesh>
      <mesh>
        <boxGeometry args={[0.30, 0.065, 0.065]} />
        <meshStandardMaterial color="#a8ffe8" emissive="#a8ffe8" emissiveIntensity={1.4} />
      </mesh>
    </group>
  )
}

/* ── Animated energy sphere ─────────────────────────────────── */
function EnergySphere({ position, color, speed }) {
  const ref = useRef()
  useFrame(({ clock }) => {
    const t = clock.elapsedTime * speed
    ref.current.position.x = position[0] + Math.sin(t) * 0.5
    ref.current.position.y = position[1] + Math.cos(t * 0.7) * 0.5
    ref.current.position.z = position[2] + Math.sin(t * 1.3) * 0.3
    ref.current.material.emissiveIntensity = 0.6 + Math.sin(t * 2) * 0.4
  })
  return (
    <mesh ref={ref} position={position}>
      <sphereGeometry args={[0.1, 16, 16]} />
      <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.7} />
    </mesh>
  )
}

/* ── Lights ─────────────────────────────────────────────────── */
function Lights() {
  const movingLight = useRef()
  useFrame(({ clock }) => {
    if (movingLight.current) {
      movingLight.current.position.x = Math.sin(clock.elapsedTime * 0.4) * 5
      movingLight.current.position.z = Math.cos(clock.elapsedTime * 0.4) * 5
    }
  })
  return (
    <>
      <ambientLight intensity={0.28} />
      <directionalLight position={[5, 7, 5]} intensity={2.0} castShadow shadow-mapSize={[2048, 2048]} />
      <directionalLight position={[-5, -2, 3]} intensity={0.65} color="#a8ffe8" />
      <pointLight ref={movingLight} position={[0, 3, 4]} intensity={1.6} color="#ffffff" />
      <pointLight position={[0, -5, 0]} intensity={0.55} color="#12a38e" />
      <pointLight position={[-3, 3, -2]} intensity={0.45} color="#a8ffe8" />
      <pointLight position={[3, -2, 2]} intensity={0.3} color="#ffe8a8" />
    </>
  )
}

/* ── Main exported canvas ───────────────────────────────────── */
export default function HeroScene() {
  const mouse = useRef({ x: 0, y: 0 })

  useEffect(() => {
    const onMove = e => {
      mouse.current = {
        x: (e.clientX / window.innerWidth  - 0.5) * 2,
        y: -(e.clientY / window.innerHeight - 0.5) * 2,
      }
    }
    window.addEventListener('mousemove', onMove)
    return () => window.removeEventListener('mousemove', onMove)
  }, [])

  return (
    <Canvas
      camera={{ position: [0, 0, 9.5], fov: 46 }}
      gl={{
        antialias: true,
        alpha: true,
        premultipliedAlpha: false,
        powerPreference: 'high-performance',
      }}
      style={{ background: 'transparent' }}
      dpr={[1, 2]}
      shadows
    >
      <SceneSetup />
      <CameraRig mouse={mouse} />
      <Lights />

      <Suspense fallback={null}>
        {/* No Environment preset — keeps background transparent */}
        <Stars radius={90} depth={60} count={700} factor={4} saturation={0} fade speed={0.4} />

        {/* Central big molar */}
        <Float speed={1.1} rotationIntensity={0.05} floatIntensity={0.12}>
          <MainTooth />
        </Float>

        {/* Orbit rings */}
        <OrbitRing tiltX={Math.PI / 2.6}  tiltZ={0.35}  speed={0.007}  color="#a8ffe8" radius={2.9} tube={0.022} />
        <OrbitRing tiltX={Math.PI / 2}    tiltZ={-0.55} speed={-0.005} color="#0c7a6a" radius={3.6} tube={0.014} />
        <OrbitRing tiltX={Math.PI / 3.5}  tiltZ={0.6}   speed={0.010}  color="#12a38e" radius={2.2} tube={0.010} />

        {/* Orbiting small molars */}
        <OrbitingTooth phase={0}              radius={3.4} speed={0.008} yAmp={0.55} />
        <OrbitingTooth phase={Math.PI * 2/3}  radius={3.4} speed={0.008} yAmp={0.55} />
        <OrbitingTooth phase={Math.PI * 4/3}  radius={3.4} speed={0.008} yAmp={0.55} />

        {/* Dental tools */}
        <DentalMirror phase={Math.PI / 4}      radius={4.0} />
        <DentalMirror phase={Math.PI * 5 / 4}  radius={4.0} />
        <DentalProbe  phase={Math.PI * 3 / 4}  radius={4.2} />
        <DentalProbe  phase={Math.PI * 7 / 4}  radius={4.2} />

        {/* DNA helix accent */}
        <DNAHelix />

        {/* Medical cross accents */}
        <MedicalCross position={[-5.0,  1.6, -0.5]} />
        <MedicalCross position={[-4.5, -2.0,  0.3]} />
        <MedicalCross position={[ 5.2,  1.0, -0.8]} />

        {/* Floating energy spheres */}
        <EnergySphere position={[ 4.0,  2.2, -1.5]} color="#a8ffe8" speed={0.5} />
        <EnergySphere position={[-3.5, -2.8, -1.0]} color="#12a38e" speed={0.7} />
        <EnergySphere position={[ 4.5, -1.8,  0.5]} color="#a8ffe8" speed={0.4} />

        {/* Sparkles */}
        <Sparkles count={160} scale={14} size={2.2} speed={0.28} color="#a8ffe8" opacity={0.72} />
        <Sparkles count={80}  scale={8}  size={3.8} speed={0.18} color="#ffffff"  opacity={0.50} />

        {/* Post-processing */}
        <EffectComposer>
          <Bloom
            intensity={1.8}
            luminanceThreshold={0.60}
            luminanceSmoothing={0.78}
            mipmapBlur
          />
          <ChromaticAberration
            blendFunction={BlendFunction.NORMAL}
            offset={[0.0005, 0.0005]}
          />
          <Vignette darkness={0.45} offset={0.30} />
        </EffectComposer>
      </Suspense>
    </Canvas>
  )
}

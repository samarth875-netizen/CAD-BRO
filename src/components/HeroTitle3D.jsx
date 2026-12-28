import { Suspense, useEffect, useMemo, useRef, useState } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { ContactShadows, Text3D } from '@react-three/drei'
import * as THREE from 'three'

const FONT = 'fonts/helvetiker_bold.typeface.json'
const SIZE = 0.95
const DEPTH = 0.34
const TRACKING = 0.06
const LINE_GAP = 1.14
const CAP = 0.72

function useFont(url) {
  const [font, setFont] = useState(null)

  useEffect(() => {
    let alive = true
    fetch(url)
      .then((res) => {
        if (!res.ok) throw new Error(`Font not found: ${url}`)
        return res.json()
      })
      .then((data) => alive && setFont(data))
      .catch((error) => console.error(error))
    return () => {
      alive = false
    }
  }, [url])

  return font
}

function splitLines(title) {
  const words = title.trim().split(/\s+/).filter(Boolean)
  if (words.length <= 1) return [words[0] || '']
  const mid = Math.ceil(words.length / 2)
  return [words.slice(0, mid).join(' '), words.slice(mid).join(' ')]
}

// One separate letter object per character, placed by hand.
function buildLayout(lines, font) {
  const res = font.resolution || 1000
  const glyphs = font.glyphs || {}
  const step = (c) => (((glyphs[c]?.ha ?? 600) / res) + TRACKING) * SIZE
  const letters = []
  let width = 0

  lines.forEach((line, row) => {
    const chars = [...line]
    let lineWidth = chars.reduce((sum, c) => sum + step(c), 0) - TRACKING * SIZE
    width = Math.max(width, lineWidth)
    const y = ((lines.length - 1) / 2 - row) * LINE_GAP * SIZE - (CAP * SIZE) / 2
    let x = -lineWidth / 2
    chars.forEach((c) => {
      if (c !== ' ') letters.push({ char: c, x, y })
      x += step(c)
    })
  })

  return { letters, width, height: (lines.length - 1) * LINE_GAP * SIZE + CAP * SIZE }
}

function Title({ lines, font }) {
  const group = useRef(null)
  const { size, camera } = useThree()
  const layout = useMemo(() => buildLayout(lines, font), [lines, font])

  const scale = useMemo(() => {
    const dist = camera.position.z
    const visibleH = 2 * Math.tan((camera.fov * Math.PI) / 360) * dist
    const visibleW = visibleH * (size.width / Math.max(size.height, 1))
    return Math.min(
      (visibleW * 0.78) / Math.max(layout.width, 0.001),
      (visibleH * 0.56) / Math.max(layout.height, 0.001),
    )
  }, [size, camera, layout])

  useFrame((state, delta) => {
    const g = group.current
    if (!g) return
    const t = state.clock.elapsedTime
    const k = 1 - Math.pow(0.0015, delta)

    g.rotation.y = THREE.MathUtils.lerp(g.rotation.y, state.pointer.x * 0.3 + Math.sin(t * 0.4) * 0.035, k)
    g.rotation.x = THREE.MathUtils.lerp(g.rotation.x, -state.pointer.y * 0.16 + Math.sin(t * 0.32) * 0.012, k)
    g.position.y = Math.sin(t * 0.75) * 0.045
    g.children.forEach((letter, i) => {
      letter.position.z = Math.sin(t * 0.85 + i * 0.55) * 0.05
    })
  })

  return (
    <>
      <group ref={group} scale={scale}>
        {layout.letters.map((letter, i) => (
          <Text3D
            key={i}
            font={FONT}
            size={SIZE}
            height={DEPTH}
            position={[letter.x, letter.y, 0]}
            curveSegments={10}
            bevelEnabled
            bevelThickness={0.03}
            bevelSize={0.024}
            bevelSegments={4}
            castShadow
          >
            {letter.char}
            <meshStandardMaterial color="#050807" roughness={0.32} metalness={0.5} />
          </Text3D>
        ))}
      </group>
      <ContactShadows
        position={[0, -(layout.height * scale) / 2 - 0.22, 0]}
        opacity={0.55}
        scale={16}
        blur={2.4}
        far={4}
        color="#03211d"
      />
    </>
  )
}

export default function HeroTitle3D({ title = '' }) {
  const font = useFont(FONT)
  const lines = useMemo(() => splitLines(title), [title])

  return (
    <Canvas
      dpr={[1, 2]}
      shadows
      camera={{ position: [0, 0.05, 9], fov: 36, near: 0.1, far: 60 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
    >
      <ambientLight intensity={0.55} />
      <hemisphereLight args={['#ffffff', '#0e7f97', 0.7]} />
      <directionalLight
        position={[5, 7, 8]}
        intensity={3}
        color="#ffffff"
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
        shadow-bias={-0.0005}
      />
      <directionalLight position={[-8, -1, 4]} intensity={1.6} color="#b8fff0" />
      <directionalLight position={[7, -4, -6]} intensity={0.9} color="#0e7f97" />
      <Suspense fallback={null}>{font && <Title lines={lines} font={font} />}</Suspense>
    </Canvas>
  )
}

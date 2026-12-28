import { useEffect, useRef, useState } from 'react'
import { Canvas, useThree } from '@react-three/fiber'
import { ContactShadows, OrbitControls } from '@react-three/drei'
import { useInView } from 'framer-motion'

import { disposeObject, loadModelFromUrl } from '../lib/modelLoader'
import './CadViewport.css'

const HOME = [3.2, 2.4, 4.4]

function Camera({ resetKey }) {
  const controls = useRef(null)
  const { camera, invalidate } = useThree()

  useEffect(() => {
    camera.position.set(...HOME)
    camera.up.set(0, 1, 0)
    camera.lookAt(0, 0, 0)
    controls.current?.target.set(0, 0, 0)
    controls.current?.update()
    invalidate()
  }, [resetKey, camera, invalidate])

  return (
    <OrbitControls
      ref={controls}
      makeDefault
      enableDamping
      dampingFactor={0.08}
      rotateSpeed={0.85}
      zoomSpeed={0.9}
      panSpeed={0.8}
      minDistance={0.6}
      maxDistance={16}
    />
  )
}

// White 3D viewport. The model path is fixed in content.js; there is no upload.
export default function CadViewport({ modelUrl = '', large = false }) {
  const box = useRef(null)
  const inView = useInView(box, { margin: '200px' })
  const [model, setModel] = useState(null)
  const [resetKey, setResetKey] = useState(0)

  useEffect(() => () => disposeObject(model), [model])

  useEffect(() => {
    if (!modelUrl) return undefined
    let cancelled = false

    loadModelFromUrl(modelUrl)
      .then(({ object }) => {
        if (cancelled) {
          disposeObject(object)
          return
        }
        setModel(object)
        setResetKey((key) => key + 1)
      })
      .catch((error) => {
        if (!cancelled) console.error(`Could not load ${modelUrl}`, error)
      })

    return () => {
      cancelled = true
    }
  }, [modelUrl])

  return (
    <div ref={box} className={`cad-viewport${large ? ' cad-viewport--large' : ''}`}>
      <Canvas
        className="cad-viewport__canvas"
        frameloop={inView ? 'always' : 'demand'}
        dpr={[1, 1.75]}
        camera={{ position: HOME, fov: 38, near: 0.05, far: 200 }}
        gl={{ antialias: true }}
      >
        <color attach="background" args={['#ffffff']} />
        <ambientLight intensity={0.85} />
        <directionalLight position={[4, 6, 5]} intensity={1.9} />
        <directionalLight position={[-5, -3, -4]} intensity={0.55} color="#b8fff0" />

        {model && <primitive object={model} />}
        {model && (
          <ContactShadows
            position={[0, model.userData.groundY ?? -1.12, 0]}
            opacity={0.34}
            scale={6.5}
            blur={2.4}
            far={2.5}
            resolution={256}
            color="#05110f"
          />
        )}
        <Camera resetKey={resetKey} />
      </Canvas>

      <div className="cad-viewport__hud">
        {model && (
          <div className="cad-viewport__top">
            <button type="button" className="cad-viewport__btn" onClick={() => setResetKey((k) => k + 1)}>
              Reset camera
            </button>
          </div>
        )}
        {model && (
          <span className="cad-viewport__hint">
            Drag to rotate · Scroll to zoom · Right-drag to pan
          </span>
        )}
      </div>
    </div>
  )
}

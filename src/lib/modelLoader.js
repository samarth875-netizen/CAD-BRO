import * as THREE from 'three'
import { STLLoader } from 'three/addons/loaders/STLLoader.js'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'

const FIT_SIZE = 2.2

export function disposeObject(object) {
  if (!object) return
  object.traverse((node) => {
    if (!node.isMesh) return
    node.geometry?.dispose?.()
    const materials = Array.isArray(node.material) ? node.material : [node.material]
    materials.forEach((material) => {
      if (!material) return
      Object.values(material).forEach((value) => value?.isTexture && value.dispose())
      material.dispose?.()
    })
  })
}

// Center the model at the origin and scale its largest side to FIT_SIZE.
function fit(object) {
  object.updateMatrixWorld(true)
  const box = new THREE.Box3().setFromObject(object)
  if (box.isEmpty()) throw new Error('The model has no geometry.')

  const size = box.getSize(new THREE.Vector3())
  const maxDim = Math.max(size.x, size.y, size.z)
  if (!maxDim || !Number.isFinite(maxDim)) throw new Error('The model has no size.')

  object.scale.multiplyScalar(FIT_SIZE / maxDim)
  object.updateMatrixWorld(true)
  const center = new THREE.Box3().setFromObject(object).getCenter(new THREE.Vector3())
  object.position.sub(center)
  object.updateMatrixWorld(true)

  object.userData.groundY = new THREE.Box3().setFromObject(object).min.y - 0.02
  return object
}

const stlMaterial = () =>
  new THREE.MeshStandardMaterial({
    color: '#9fb2bd',
    metalness: 0.25,
    roughness: 0.5,
    side: THREE.DoubleSide,
  })

export async function loadModelFromUrl(url) {
  const clean = url.split('?')[0]
  const ext = clean.split('.').pop().toLowerCase()
  const name = clean.split('/').pop()

  if (ext === 'stl') {
    const geometry = await new STLLoader().loadAsync(url)
    if (!geometry.attributes.normal) geometry.computeVertexNormals()
    return { object: fit(new THREE.Mesh(geometry, stlMaterial())), name }
  }

  if (ext === 'glb' || ext === 'gltf') {
    const gltf = await new GLTFLoader().loadAsync(url)
    return { object: fit(gltf.scene), name }
  }

  throw new Error('Unsupported model type. Use .stl, .glb or .gltf.')
}

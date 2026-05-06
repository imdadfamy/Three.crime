import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'
import createQuiz     from '../utils/quiz.js'
import loadAllModels  from '../utils/modelLoader.js'
import createFlashlight from '../utils/flashlight.js'
export default function warehouseScene() {

  const canvas = document.querySelector('.webgl')
  const scene  = new THREE.Scene()
  scene.background = new THREE.Color(0x1a1d25)
  scene.fog = new THREE.Fog(0x1a1d25, 5, 35)
  

  // ================================================
  // CAMÉRA — FOV adaptatif
  // ================================================
  function getCameraFOV() {
    const aspect = window.innerWidth / window.innerHeight
    if (aspect > 1.6) return 55
    if (aspect > 1.3) return 60
    if (aspect > 1)   return 65
    return 70
  }

  const camera = new THREE.PerspectiveCamera(
    getCameraFOV(),
    window.innerWidth / window.innerHeight,
    0.1,
    100
  )
  camera.position.set(2, 3.5, 16)
  camera.lookAt(0, 3, 0)
  scene.add(camera)

  // ================================================
  // LUMIÈRES
  // ================================================

  scene.add(new THREE.AmbientLight(0x8899bb, 0.15))
  scene.add(new THREE.HemisphereLight(0x667788, 0x332211, 0.2))

  // Lampe industrielle suspendue gauche
  const spot = new THREE.SpotLight(0xffddaa, 80, 25, 0.6, 0.7, 1)
  spot.position.set(-8, 8, 2)
  spot.target.position.set(-8, 0, 2)
  spot.castShadow = true
  spot.shadow.mapSize.set(1024, 1024)
  spot.shadow.bias = -0.001
  scene.add(spot)
  scene.add(spot.target)

  const lampGlow = new THREE.PointLight(0xffcc80, 15, 12)
  lampGlow.position.set(-8, 7.5, 2)
  scene.add(lampGlow)

  // Lumière froide fenêtre droite
  const moonLight = new THREE.PointLight(0xaaccff, 8, 15)
  moonLight.position.set(12, 5, 5)
  scene.add(moonLight)

  // Gyrophares
  const redLight  = new THREE.PointLight(0xff0000, 0, 35)
  const blueLight = new THREE.PointLight(0x0044ff, 0, 35)
  redLight.position.set(-2, 4.5, -14)
  blueLight.position.set(2, 4.5, -14)
  scene.add(redLight)
  scene.add(blueLight)

  // Reflets gyrophares
  const redFill  = new THREE.PointLight(0xff3333, 0, 20)
  const blueFill = new THREE.PointLight(0x3366ff, 0, 20)
  redFill.position.set(-3, 1.5, -10)
  blueFill.position.set(3, 1.5, -10)
  scene.add(redFill)
  scene.add(blueFill)

  // ================================================
  // MATÉRIAUX
  // ================================================
  const floorMat = new THREE.MeshStandardMaterial({
    color: 0xb0a898, roughness: 0.95, metalness: 0.05
  })
  const brickMat = new THREE.MeshStandardMaterial({
    color: 0x6a5a4a, roughness: 0.9, metalness: 0.1
  })
  const ceilMat = new THREE.MeshStandardMaterial({
    color: 0x5a5d62, roughness: 0.85, metalness: 0.3
  })
  const steelMat = new THREE.MeshStandardMaterial({
    color: 0x4a4d52, roughness: 0.6, metalness: 0.7
  })
  const tapeMat = new THREE.MeshStandardMaterial({
    color: 0xf5c200,
    roughness: 0.7,
    metalness: 0.1,
    side: THREE.DoubleSide,
    emissive: new THREE.Color(0xf5c200),
    emissiveIntensity: 0.2,
  })

  // ================================================
  // SOL
  // ================================================
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(30, 40), floorMat)
  floor.rotation.x = -Math.PI / 2
  floor.receiveShadow = true
  scene.add(floor)

  // ================================================
  // MURS
  // ================================================
  const backWall = new THREE.Mesh(new THREE.BoxGeometry(30, 12, 1), brickMat)
  backWall.position.set(0, 6, -20)
  backWall.receiveShadow = true
  scene.add(backWall)

  const leftWall = new THREE.Mesh(new THREE.BoxGeometry(1, 12, 40), brickMat)
  leftWall.position.set(-14.5, 6, 0)
  leftWall.receiveShadow = true
  scene.add(leftWall)

  const rightWall = new THREE.Mesh(new THREE.BoxGeometry(1, 12, 40), brickMat)
  rightWall.position.set(14.5, 6, 0)
  rightWall.receiveShadow = true
  scene.add(rightWall)

  const ceiling = new THREE.Mesh(new THREE.PlaneGeometry(30, 40), ceilMat)
  ceiling.rotation.x = Math.PI / 2
  ceiling.position.y = 12
  scene.add(ceiling)

  // ================================================
  // POUTRES EN I
  // ================================================
  function createIBeam(x, z) {
    const g = new THREE.Group()

    // Âme verticale
    const web = new THREE.Mesh(new THREE.BoxGeometry(0.4, 12, 0.6), steelMat)
    web.castShadow = true
    web.receiveShadow = true
    g.add(web)

    // Semelle avant
    const flangeF = new THREE.Mesh(new THREE.BoxGeometry(0.6, 12, 0.08), steelMat)
    flangeF.position.z = 0.3
    flangeF.castShadow = true
    g.add(flangeF)

    // Semelle arrière
    const flangeB = new THREE.Mesh(new THREE.BoxGeometry(0.6, 12, 0.08), steelMat)
    flangeB.position.z = -0.3
    flangeB.castShadow = true
    g.add(flangeB)

    // Plaque de base
    const base = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.15, 1.2), steelMat)
    base.position.y = -5.8
    g.add(base)

    g.position.set(x, 6, z)
    scene.add(g)
  }

  for (let z = -16; z <= 16; z += 8) {
    createIBeam(-6, z)
    createIBeam( 6, z)
  }

  // Traverses horizontales
  for (let z = -16; z <= 16; z += 8) {
    const beam = new THREE.Mesh(
      new THREE.BoxGeometry(12.4, 0.35, 0.25), steelMat
    )
    beam.position.set(0, 11.5, z)
    beam.castShadow = true
    scene.add(beam)
  }

  // ================================================
  // LAMPE INDUSTRIELLE
  // ================================================
  const wire = new THREE.Mesh(
    new THREE.CylinderGeometry(0.05, 0.05, 3, 8), steelMat
  )
  wire.position.set(-8, 10.5, 2)
  scene.add(wire)

  const shade = new THREE.Mesh(
    new THREE.CylinderGeometry(0.8, 0.15, 0.6, 16, 1, true),
    new THREE.MeshStandardMaterial({
      color: 0x333333, roughness: 0.5, metalness: 0.7, side: THREE.DoubleSide
    })
  )
  shade.position.set(-8, 8.2, 2)
  shade.castShadow = true
  scene.add(shade)

  const bulb = new THREE.Mesh(
    new THREE.SphereGeometry(0.12, 8, 8),
    new THREE.MeshStandardMaterial({
      emissive: new THREE.Color(0xffe0a0),
      emissiveIntensity: 3,
      color: 0xffe0a0
    })
  )
  bulb.position.set(-8, 8, 2)
  scene.add(bulb)

  // Cône volumétrique
  const volCone = new THREE.Mesh(
    new THREE.ConeGeometry(3.5, 7, 32, 1, true),
    new THREE.MeshBasicMaterial({
      color: 0xffddaa,
      transparent: true,
      opacity: 0.04,
      side: THREE.DoubleSide,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    })
  )
  volCone.position.set(-8, 4.5, 2)
  scene.add(volCone)

  // ================================================
  // RUBANS DE POLICE
  // ================================================
  function createTape(x1, y1, z1, x2, y2, z2) {
    const start = new THREE.Vector3(x1, y1, z1)
    const end   = new THREE.Vector3(x2, y2, z2)
    const len   = start.distanceTo(end)
    const mid   = new THREE.Vector3().addVectors(start, end).multiplyScalar(0.5)

    const mesh = new THREE.Mesh(
      new THREE.BoxGeometry(len, 0.25, 0.02), tapeMat
    )
    mesh.position.copy(mid)

    const dir  = new THREE.Vector3().subVectors(end, start).normalize()
    const quat = new THREE.Quaternion().setFromUnitVectors(
      new THREE.Vector3(1, 0, 0), dir
    )
    mesh.setRotationFromQuaternion(quat)
    mesh.rotation.z += (Math.random() - 0.5) * 0.1
    mesh.castShadow = true
    scene.add(mesh)
  }

  // ================================================
  // RUBANS DE POLICE — uniquement autour de la scène
  // ================================================

  // Rubans premier plan (traversent la vue horizontalement)
  createTape(-14, 1.8, 12,  14, 1.6, 12)
  createTape(-14, 2.4, 10,  14, 2.2, 10)

  // Rubans le long du mur gauche (en profondeur)
  createTape(-14, 1.5, 12,  -14, 1.3, -18)
  createTape(-13, 2.0, 12,  -13, 1.8, -18)

  // Rubans le long du mur droit (en profondeur)
  createTape(14, 1.5, 12,   14, 1.3, -18)
  createTape(13, 2.0, 12,   13, 1.8, -18)

  // Rubans fond (devant le mur du fond)
  createTape(-14, 1.8, -17,  14, 1.6, -17)
  createTape(-14, 2.4, -15,  14, 2.2, -15)

  // ================================================
  // ACCESSOIRES
  // ================================================

  // Fût rouillé
  const barrelMat = new THREE.MeshStandardMaterial({
    color: 0x8a5a30, roughness: 0.85, metalness: 0.3
  })
  const barrel = new THREE.Mesh(
    new THREE.CylinderGeometry(0.7, 0.65, 2.2, 16), barrelMat
  )
  barrel.position.set(0, 1.1, 4)
  barrel.castShadow = true
  barrel.receiveShadow = true
  scene.add(barrel)

  const ringMat = new THREE.MeshStandardMaterial({
    color: 0x5a3a1a, roughness: 0.7, metalness: 0.6
  })
  ;[1.1, 0.4, -0.4, -1.1].forEach(y => {
    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(0.7, 0.04, 8, 16), ringMat
    )
    ring.rotation.x = Math.PI / 2
    ring.position.set(0, 1.1 + y, 4)
    scene.add(ring)
  })

  // Bureau métallique
  const deskMat = new THREE.MeshStandardMaterial({
    color: 0x7a7d80, roughness: 0.6, metalness: 0.5
  })
  const deskTop = new THREE.Mesh(new THREE.BoxGeometry(3, 0.1, 1.5), deskMat)
  deskTop.position.set(-10, 1.8, 0)
  deskTop.castShadow = true
  deskTop.receiveShadow = true
  scene.add(deskTop)

  const deskBody = new THREE.Mesh(new THREE.BoxGeometry(0.8, 1.8, 1.3), deskMat)
  deskBody.position.set(-11, 0.9, 0)
  deskBody.castShadow = true
  scene.add(deskBody)

  // Porte roulante fond gauche
  const doorMat = new THREE.MeshStandardMaterial({
    color: 0x4a4a50, roughness: 0.6, metalness: 0.5
  })
  const door = new THREE.Mesh(new THREE.BoxGeometry(4.5, 5.5, 0.15), doorMat)
  door.position.set(-12, 5, -19.5)
  door.castShadow = true
  scene.add(door)

  const lathMat = new THREE.MeshStandardMaterial({
    color: 0x55555a, metalness: 0.6, roughness: 0.5
  })
  for (let i = 0; i < 18; i++) {
    const lath = new THREE.Mesh(new THREE.BoxGeometry(4.5, 0.08, 0.05), lathMat)
    lath.position.set(-12, 2.25 + i * 0.4, -19.4)
    scene.add(lath)
  }

  // ================================================
  // REFLETS GYROPHARES SUR MUR FOND
  // ================================================
  const redGlow = new THREE.Mesh(
    new THREE.PlaneGeometry(20, 8),
    new THREE.MeshBasicMaterial({
      color: 0xff0000,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    })
  )
  redGlow.position.set(0, 5, -19.4)
  scene.add(redGlow)

  const blueGlow = new THREE.Mesh(
    new THREE.PlaneGeometry(20, 8),
    new THREE.MeshBasicMaterial({
      color: 0x0044ff,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    })
  )
  blueGlow.position.set(0, 5, -19.3)
  scene.add(blueGlow)

  // ================================================
  // PARTICULES DE POUSSIÈRE
  // ================================================
  const count = 800
  const positions = new Float32Array(count * 3)
  const velocities = new Float32Array(count * 3)

  for (let i = 0; i < count; i++) {
    positions[i * 3]     = (Math.random() - 0.5) * 28
    positions[i * 3 + 1] = Math.random() * 10
    positions[i * 3 + 2] = (Math.random() - 0.5) * 36

    velocities[i * 3]     = (Math.random() - 0.5) * 0.01
    velocities[i * 3 + 1] = Math.random() * 0.005 + 0.001
    velocities[i * 3 + 2] = (Math.random() - 0.5) * 0.01
  }

  const dustGeo = new THREE.BufferGeometry()
  dustGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3))

  const dust = new THREE.Points(dustGeo, new THREE.PointsMaterial({
    size: 0.02,
    color: 0xccbbaa,
    transparent: true,
    opacity: 0.4,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    sizeAttenuation: true,
  }))
  scene.add(dust)

  // ================================================
  // RENDERER
  // ================================================
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true })
  renderer.setSize(window.innerWidth, window.innerHeight)
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
  renderer.shadowMap.enabled   = true
  renderer.shadowMap.type      = THREE.PCFSoftShadowMap
  renderer.toneMapping         = THREE.ACESFilmicToneMapping
  renderer.toneMappingExposure = 1.2

  // ================================================
  // ORBIT CONTROLS
  // ================================================
  const controls = new OrbitControls(camera, renderer.domElement)
  controls.target.set(0, 3, 0)
  controls.rotateSpeed   = 0.5
  controls.panSpeed      = 0.5
  controls.minDistance   = 2
  controls.maxDistance   = 28
  controls.minPolarAngle = Math.PI * 0.1
  controls.maxPolarAngle = Math.PI * 0.85
  controls.enableDamping = true
  controls.dampingFactor = 0.05
  controls.update()
    const quiz = createQuiz(scene, camera, renderer)
  loadAllModels(scene, quiz)
 // Torche interactive
  const flashlight = createFlashlight(scene, camera, renderer)
  // ================================================
  // RESIZE
  // ================================================
  window.addEventListener('resize', () => {
    camera.fov    = getCameraFOV()
    camera.aspect = window.innerWidth / window.innerHeight
    camera.updateProjectionMatrix()
    renderer.setSize(window.innerWidth, window.innerHeight)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
  })

  // ================================================
  // BOUCLE D'ANIMATION
  // ================================================
  const posArray = dustGeo.attributes.position.array

  function animate() {
    requestAnimationFrame(animate)

    const t     = performance.now() * 0.001
    const flash = Math.sin(t * 8) > 0

    // Gyrophares alternés
    redLight.intensity  = flash ? 80 : 0
    blueLight.intensity = flash ? 0  : 80
    redFill.intensity   = flash ? 15 : 0
    blueFill.intensity  = flash ? 0  : 15

    // Reflets sur mur fond
    redGlow.material.opacity  = flash ? 0.12 : 0
    blueGlow.material.opacity = flash ? 0    : 0.10

    // Vibration lampe
    lampGlow.intensity = 15 + Math.sin(t * 1.2) * 0.5

    // Particules poussière
    for (let i = 0; i < count; i++) {
      posArray[i * 3]     += velocities[i * 3]
      posArray[i * 3 + 1] += velocities[i * 3 + 1]
      posArray[i * 3 + 2] += velocities[i * 3 + 2]

      if (posArray[i * 3 + 1] > 12)           posArray[i * 3 + 1] = 0
      if (Math.abs(posArray[i * 3]) > 14)     posArray[i * 3]     *= -0.8
      if (Math.abs(posArray[i * 3 + 2]) > 18) posArray[i * 3 + 2] *= -0.8
    }
    dustGeo.attributes.position.needsUpdate = true

    // Obligatoire avec enableDamping
    controls.update()
  // Met à jour la torche à chaque frame
    flashlight.update()
    quiz.update()   // ← lévitation à chaque frame
    renderer.render(scene, camera)
  }

  animate()
}
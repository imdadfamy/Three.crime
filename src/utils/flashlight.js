import * as THREE from 'three'

export default function createFlashlight(scene, camera, renderer) {

  // ================================================
  // ÉTAT
  // ================================================
  let isActive     = false
  let targetIntensity = 0
  let coneOpacity  = 0
  let glowOpacity  = 0

  // Position cible où la torche pointe (sur le sol)
  const targetPosition = new THREE.Vector3(0, 5, 0)

  // ================================================
  // RAYCASTER — convertit la souris en point 3D
  // ================================================
  const raycaster  = new THREE.Raycaster()
  const mouse      = new THREE.Vector2()

  // Plan horizontal infini au niveau du sol (y=0)
  const floorPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0)
  const floorPoint = new THREE.Vector3() // point d'intersection

  // ================================================
  // SPOT LIGHT — le faisceau
  // ================================================
  const spotLight = new THREE.SpotLight(
    0xffeebb,  // blanc chaud LED
    0,         // intensité 0 par défaut (s'allume au clic)
    22,        // portée
    0.5,       // angle du cône (~28°)
    0.9,       // pénombre (bords très flous)
    1.5        // atténuation
  )
  spotLight.position.set(0, 5, 5)
  spotLight.castShadow = true
  spotLight.shadow.mapSize.set(512, 512)
  scene.add(spotLight)
  scene.add(spotLight.target)

  // ================================================
  // CÔNE VOLUMÉTRIQUE — faisceau visible
  // ================================================
  const coneMat = new THREE.MeshBasicMaterial({
    color: 0xffeebb,
    transparent: true,
    opacity: 0,
    side: THREE.DoubleSide,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  })
  const coneMesh = new THREE.Mesh(
    new THREE.ConeGeometry(2.5, 5, 32, 1, true),
    coneMat
  )
  coneMesh.rotation.x = Math.PI // pointe vers le bas
  scene.add(coneMesh)

  // ================================================
  // GLOW AU SOL — disque lumineux
  // ================================================
  const glowMat = new THREE.MeshBasicMaterial({
    color: 0xffeebb,
    transparent: true,
    opacity: 0,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  })
  const glowMesh = new THREE.Mesh(
    new THREE.CircleGeometry(3, 32),
    glowMat
  )
  glowMesh.rotation.x = -Math.PI / 2
  glowMesh.position.y = 0.01 // juste au-dessus du sol
  scene.add(glowMesh)

  // ================================================
  // ÉVÉNEMENTS SOURIS / TOUCH
  // ================================================
  const canvas = renderer.domElement

  canvas.addEventListener('mousedown', (e) => {
    if (e.button === 0) isActive = true // clic gauche uniquement
  })

  canvas.addEventListener('mouseup', () => {
    isActive = false
  })

  canvas.addEventListener('mouseleave', () => {
    isActive = false
  })

  canvas.addEventListener('mousemove', (e) => {
    const rect = canvas.getBoundingClientRect()

    // Convertit pixels → coordonnées normalisées (-1 à +1)
    mouse.x =  ((e.clientX - rect.left) / rect.width)  * 2 - 1
    mouse.y = -((e.clientY - rect.top)  / rect.height) * 2 + 1

    // Raycaster → intersection avec le sol
    raycaster.setFromCamera(mouse, camera)
    raycaster.ray.intersectPlane(floorPlane, floorPoint)

    if (floorPoint) {
      // La torche vise ce point, mais reste en hauteur
      targetPosition.set(floorPoint.x, 5, floorPoint.z)
    }
  })

  // Touch mobile
  canvas.addEventListener('touchstart', (e) => {
    isActive = true
    e.preventDefault()
  }, { passive: false })

  canvas.addEventListener('touchend', () => {
    isActive = false
  })

  canvas.addEventListener('touchmove', (e) => {
    const touch = e.touches[0]
    const rect  = canvas.getBoundingClientRect()

    mouse.x =  ((touch.clientX - rect.left) / rect.width)  * 2 - 1
    mouse.y = -((touch.clientY - rect.top)  / rect.height) * 2 + 1

    raycaster.setFromCamera(mouse, camera)
    raycaster.ray.intersectPlane(floorPlane, floorPoint)

    if (floorPoint) {
      targetPosition.set(floorPoint.x, 5, floorPoint.z)
    }
  }, { passive: true })

  // ================================================
  // FONCTION LERP utilitaire
  // ================================================
  function lerp(a, b, t) {
    return a + (b - a) * t
  }

  // ================================================
  // UPDATE — appelé à chaque frame dans animate()
  // ================================================
  function update() {

    // Intensités cibles selon état actif/inactif
    targetIntensity = isActive ? 25  : 0
    const targetConeOpacity = isActive ? 0.06 : 0
    const targetGlowOpacity = isActive ? 0.25 : 0

    // Lerp position — glisse doucement vers la cible (15%/frame)
    spotLight.position.lerp(targetPosition, 0.15)

    // Le cône suit la torche
    coneMesh.position.copy(spotLight.position)
    coneMesh.position.y -= 2.5 // décale vers le bas (centre du cône)

    // Le glow suit le point au sol
    glowMesh.position.x = floorPoint.x || 0
    glowMesh.position.z = floorPoint.z || 0

    // La torche regarde toujours le sol
    spotLight.target.position.set(
      floorPoint.x || 0,
      0,
      floorPoint.z || 0
    )
    spotLight.target.updateMatrixWorld()

    // Lerp intensité (10%/frame) — allumage/extinction progressif
    spotLight.intensity = lerp(spotLight.intensity, targetIntensity, 0.1)

    // Lerp opacités
    coneOpacity = lerp(coneOpacity, targetConeOpacity, 0.1)
    glowOpacity = lerp(glowOpacity, targetGlowOpacity, 0.1)

    coneMat.opacity = coneOpacity
    glowMat.opacity = glowOpacity
  }

  // Retourne la fonction update pour l'appeler dans animate()
  return { update }
}
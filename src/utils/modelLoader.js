import * as THREE from 'three'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js'

const loader = new GLTFLoader()

function loadModel(scene, file, options = {}, quiz = null) {
  const {
    position = [0, 0, 0],
    scale    = [1, 1, 1],
    rotation = [0, 0, 0],
  } = options

  return new Promise((resolve, reject) => {
    loader.load(
      file,
      (gltf) => {
        const model = gltf.scene

        const box    = new THREE.Box3().setFromObject(model)
        const size   = new THREE.Vector3()
        const center = new THREE.Vector3()
        box.getSize(size)
        box.getCenter(center)

        const maxDim         = Math.max(size.x, size.y, size.z)
        const normalizeScale = 1 / maxDim

        model.scale.set(
          normalizeScale * scale[0],
          normalizeScale * scale[1],
          normalizeScale * scale[2]
        )
        model.position.set(
          position[0] - center.x * normalizeScale * scale[0],
          position[1] - box.min.y * normalizeScale * scale[1],
          position[2] - center.z * normalizeScale * scale[2]
        )
        model.rotation.set(...rotation)

        model.traverse((child) => {
          if (child.isMesh) {
            child.castShadow    = true
            child.receiveShadow = true
          }
        })

        scene.add(model)

        // Enregistre pour le quiz si fourni
        if (quiz) quiz.registerModel(file, model)

        console.log(`✅ ${file} chargé`)
        resolve(model)
      },
      undefined,
      (error) => {
        console.error(`❌ Erreur : ${file}`, error)
        reject(error)
      }
    )
  })
}

// ================================================
// LISTE DE TOUS LES MODÈLES À CHARGER
// Change les noms de fichiers ici selon ce que
// tu vois dans ton dossier public/
// ================================================
export default function loadAllModels(scene , quiz = null) {

  // Personnage principal — centre de la scène
  loadModel(scene, '/Empire.glb', {
    position: [0, 0, -12],
    scale:    [2, 2, 2],
    rotation: [0, -Math.PI * 0.4, 0],
  } , quiz)

  // Camping-car — fond gauche
  loadModel(scene, '/ImageToStl.com_CAMPING+CARS+ (1).glb', {
    position: [-8, 0, -12],
    scale:    [3, 3, 3],
    rotation: [0, Math.PI * 0.3, 0],
  } , quiz)

  // Armoire — fond droite
  loadModel(scene, 'Top_boy.glb', {
    position: [8, 0, -8],
    scale:    [2, 2, 2],
    rotation: [0, -Math.PI * 0.2, 0],
  } , quiz)

  // Chapeau Fedora — sur le bureau
  loadModel(scene, 'chapeu_fedora.glb', {
    position: [-10, 1.9, 0],
    scale:    [0.8, 0.8, 0.8],
    rotation: [0, 0.5, 0],
  } , quiz)

  // Chapeau Peaky Blinders — sol près du bureau
  loadModel(scene, '/ImageToStl.com_CHAPEAU+PEAKY+BLENDERS.glb', {
    position: [-9, 0.05, 1.5],
    scale:    [0.8, 0.8, 0.8],
    rotation: [0.1, 0.8, 0.05],
  } , quiz)

  // Sac d'argent — près du fût
  loadModel(scene, "/ImageToStl.com_SAC+D'argent+.glb", {
    position: [2, 0, 4],
    scale:    [1, 1, 1],
    rotation: [0, -0.5, 0],
  } , quiz)

  // Nunchaku — sol
  loadModel(scene, '/ImageToStl.com_NUNCHAKU.glb', {
    position: [4, 0.05, 2],
    scale:    [1, 1, 1],
    rotation: [0, 1.2, 0],
  } , quiz)

  // Minuteur — sur le bureau
  loadModel(scene, '/ImageToStl.com_MINUTEUR+.glb', {
    position: [-9.5, 1.9, -0.3],
    scale:    [0.5, 0.5, 0.5],
    rotation: [0, 0, 0],
  } , quiz)

  // Chaîne BMF — sol près du personnage
  loadModel(scene, '/ImageToStl.com_CHAINE+BMF.glb', {
    position: [1, 0.05, 3.5],
    scale:    [1, 1, 1],
    rotation: [0, 0.3, 0],
  } , quiz)
  // Barron de drogue — gauche scène
  loadModel(scene, '/Barron_de_drogue.glb', {
    position: [-5, 0, 0],
    scale:    [2, 2, 2],
    rotation: [0, Math.PI * 0.3, 0],
  } , quiz)

  // God Father of Harlem — droite scène
  loadModel(scene, '/God_father_of_Harlème.glb', {
    position: [5, 0, 0],
    scale:    [2, 2, 2],
    rotation: [0, -Math.PI * 0.3, 0],
  } , quiz)

  // Le Parrain — fond gauche
  loadModel(scene, '/Le_Parain.glb', {
    position: [-4, 0, -6],
    scale:    [2, 2, 2],
    rotation: [0, Math.PI * 0.5, 0],
  } , quiz)

  // Narcos — fond droite
  loadModel(scene, '/Narcos.glb', {
    position: [4, 0, -6],
    scale:    [2, 2, 2],
    rotation: [0, -Math.PI * 0.5, 0],
  } , quiz)

  // Superfly — avant gauche
  loadModel(scene, '/Superfly.glb', {
    position: [-3, 0, 4],
    scale:    [2, 2, 2],
    rotation: [0, Math.PI * 0.2, 0],
  } , quiz)

  // Tulsa King — avant droite
  loadModel(scene, '/Tulsa_king.glb', {
    position: [6, 0, 6],
    scale:    [2, 2, 2],
    rotation: [0, -Math.PI * 0.2, 0],
  } , quiz)
  // Bandit
  loadModel(scene, '/bandit.glb', {
    position: [-6, 0, 6],
    scale:    [2, 2, 2],
    rotation: [0, Math.PI * 0.4, 0],
  } , quiz)

  // Personnage principal — centré dans la lumière
// Personnage principal — centré dans la lumière, vu de face
  loadModel(scene, '/ImageToStl.com_personnage+supracell.glb', {
    position: [-8, 0, 4],    // poussé vers l'avant (z+2)
    scale:    [1, 1, 1],     // réduit encore
   rotation: [0, Math.PI * 1, 0],  // dos retourné = face caméra
  } , quiz)

  // Pièce — petite, posée sur le sol
  loadModel(scene, '/Pièce.glb', {
    position: [3, 0, 2],
    scale:    [0.8, 0.8, 0.8],
    rotation: [0, 0.5, 0],
  } , quiz)

  // Reine du Sud
  loadModel(scene, '/Reine_du_sude.glb', {
    position: [0, 0, -4],
    scale:    [2, 2, 2],
    rotation: [0, Math.PI, 0],
  } , quiz)
}
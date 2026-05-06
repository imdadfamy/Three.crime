import warehouseScene from './src/scenes/warehouseScene.js'
import createHomeScreen from './src/ui/homeScreen.js'

// Affiche l'accueil, lance la scène au clic
createHomeScreen(() => {
  warehouseScene()
})
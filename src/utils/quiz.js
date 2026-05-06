import * as THREE from 'three'
import { handleSuccess, handleFailure } from './quizLogic.js'
const QUIZ_DATA = {
  'ImageToStl.com_personnage+supracell.glb': {
    question: "Identify this Object's Series origin",
    correct: 'SUPRACELL',
    choices: ['SUPRACELL', 'PEAKY BLINDERS', 'NARCOS'],
     tmdbTitle: 'Supacell', 
  },
  'ImageToStl.com_CAMPING+CARS+ (1).glb': {
    question: "Identify this Object's Series origin",
    correct: 'BREAKING BAD',
    choices: ['THE SOPRANOS', 'BREAKING BAD', 'BOARDWALK EMPIRE'],
      tmdbTitle: 'Breaking Bad',
  },
  'ImageToStl.com_HARMOIR+.glb': {
    question: "Identify this Object's Series origin",
    correct: 'PEAKY BLINDERS',
    choices: ['PEAKY BLINDERS', 'NARCOS', 'TULSA KING'],
    tmdbTitle: 'Peaky Blinders',
  },
  'chapeu_fedora.glb': {
    question: "Identify this Object's Series origin",
    correct: 'THE BLACKLIST',
    choices: ['THE BLACKLIST', 'PEAKY BLINDERS', 'BOARDWALK EMPIRE'],
    tmdbTitle: 'THE BLACKLIST',
  },
  'ImageToStl.com_CHAPEAU+PEAKY+BLENDERS.glb': {
    question: "Identify this Object's Series origin",
    correct: 'PEAKY BLINDERS',
    choices: ['THE SOPRANOS', 'PEAKY BLINDERS', 'BOARDWALK EMPIRE'],
    tmdbTitle: 'Peaky Blinders',
  },
  "ImageToStl.com_SAC+D'argent+.glb": {
    question: "Identify this Object's Series origin",
    correct: 'OZARK',
    choices: ['OZARK', 'TULSA KING', 'EMPIRE'],
    tmdbTitle: 'Ozark',
  },
  'ImageToStl.com_NUNCHAKU.glb': {
    question: "Identify this Object's Series origin",
    correct: 'Warriors',
    choices: ['Warriors', 'NARCOS', 'THE WIRE'],
    tmdbTitle: 'Warriors',
  },
  'ImageToStl.com_MINUTEUR+.glb': {
    question: "Identify this Object's Series origin",
    correct: 'Snowfall',
    choices: ['Narcos', 'Snowfall', 'THE SOPRANOS'],
    tmdbTitle: 'Snowfall',
  },
  'ImageToStl.com_CHAINE+BMF.glb': {
    question: "Identify this Object's Series origin",
    correct: 'Black Mafia Family',
    choices: ['Black Mafia Family', 'EMPIRE', 'THE WIRE'],
    tmdbTitle: 'Black Mafia Family',
  },
  'Barron_de_drogue.glb': {
    question: "Identify this Object's Series origin",
    correct: 'Barons de la drogue ',
    choices: ['NARCOS', 'Barons de la drogue ', 'OZARK'],
    tmdbTitle: 'Barons de la drogue ',
  },
  'God_father_of_Harlème.glb': {
    question: "Identify this Object's Series origin",
    correct: 'GODFATHER OF HARLEM',
    choices: ['GODFATHER OF HARLEM', 'EMPIRE', 'THE WIRE'],
    tmdbTitle: 'Godfather of Harlem',
  },
  'Le_Parain.glb': {
    question: "Identify this Object's Series origin",
    correct: 'Le Parrain',
    choices: ['THE SOPRANOS', 'Le Parrain', 'BOARDWALK EMPIRE'],
    tmdbTitle: 'Le Parrain',
  },
  'Narcos.glb': {
    question: "Identify this Object's Series origin",
    correct: 'NARCOS',
    choices: ['NARCOS', 'BREAKING BAD', 'OZARK'],
    tmdbTitle: 'Narcos',
  },
  'Superfly.glb': {
    question: "Identify this Object's Series origin",
    correct: 'Superfly',
    choices: ['Superfly', 'John Wick', 'THE WIRE'],
    tmdbTitle: 'Superfly',
  },
  'Tulsa_king.glb': {
    question: "Identify this Object's Series origin",
    correct: 'TULSA KING',
    choices: ['TULSA KING', 'THE SOPRANOS', 'EMPIRE'],
    tmdbTitle: 'Tulsa King',
  },
  'bandit.glb': {
    question: "Identify this Object's Series origin",
    correct: 'Bandit',
    choices: ['Bandit', 'OZARK', 'BREAKING BAD'],
    tmdbTitle: 'Bandit',
  },
  'Empire.glb': {
    question: "Identify this Object's Series origin",
    correct: 'EMPIRE',
    choices: ['EMPIRE', 'THE WIRE', 'Black Mafia Family'],
    tmdbTitle: 'Empire',
  },
  'Pièce.glb': {
    question: "Identify this Object's Series origin",
    correct: 'John Wick',
    choices: ['John Wick', 'EMPIRE', 'NARCOS'],
    tmdbTitle: 'John Wick',
  },
  'Reine_du_sude.glb': {
    question: "Identify this Object's Series origin",
    correct: 'QUEEN OF THE SOUTH',
    choices: ['QUEEN OF THE SOUTH', 'NARCOS', 'OZARK'],
    tmdbTitle: 'Queen of the South',
  },
  
  
  'Empire.glb': {
    question: "Identify this Object's Series origin",
    correct: 'EMPIRE',
    choices: ['EMPIRE', 'THE WIRE', 'Black Mafia Family'],
    tmdbTitle: 'Empire',
  },
  'Top_boy.glb': {
    question: "Identify this Object's Series origin",
    correct: 'Top Boy',
    choices: ['Top Boy', 'THE WIRE', 'Black Mafia Family'],
    tmdbTitle: 'Top Boy',
  },
}

export default function createQuiz(scene, camera, renderer) {

  const raycaster = new THREE.Raycaster()
  const mouse     = new THREE.Vector2()
  const modelMap  = new Map()

  // État de l'objet actif (lévitation)
  let activeModel      = null
  let activeFileName   = null
  let originalY        = 0
  let liftProgress     = 0   // 0 = sol, 1 = levé
  let isOpen           = false
  let rotationSpeed    = 0.008

  // ================================================
  // UI HTML + CSS
  // ================================================
  const overlay = document.createElement('div')
  overlay.id = 'quiz-overlay'
  overlay.innerHTML = `
    <div id="quiz-panel">
      <button id="quiz-close">✕</button>
      <div id="quiz-header">
        <div id="quiz-icon">?</div>
        <div id="quiz-title">
          <span>QUIZ:</span>
          <p id="quiz-question"></p>
        </div>
      </div>
      <div id="quiz-choices"></div>
      <div id="quiz-feedback"></div>
    </div>
  `
  document.body.appendChild(overlay)

  const style = document.createElement('style')
  style.textContent = `
    #quiz-overlay {
      display: none;
      position: fixed;
      inset: 0;
      z-index: 9999;
      pointer-events: none;
    }
    #quiz-overlay.visible {
      display: block;
    }
    #quiz-panel {
      position: absolute;
      pointer-events: all;
      background: rgba(8, 18, 32, 0.82);
      backdrop-filter: blur(12px);
      -webkit-backdrop-filter: blur(12px);
      border: 1.5px solid rgba(0, 212, 255, 0.6);
      border-radius: 14px;
      padding: 24px 28px 20px;
      width: 320px;
      box-shadow:
        0 0 30px rgba(0, 212, 255, 0.2),
        0 0 80px rgba(0, 212, 255, 0.08),
        inset 0 0 20px rgba(0, 0, 0, 0.4);
      font-family: 'Courier New', monospace;
      color: white;
      transform: translateY(-50%);
    }

    /* Coin décoratif style dossier */
    #quiz-panel::before {
      content: '';
      position: absolute;
      top: -1px; left: 30px;
      width: 60px; height: 10px;
      background: rgba(0, 212, 255, 0.6);
      border-radius: 4px 4px 0 0;
    }

    #quiz-close {
      position: absolute;
      top: 10px; right: 12px;
      background: none;
      border: none;
      color: rgba(0, 212, 255, 0.7);
      font-size: 18px;
      cursor: pointer;
      transition: color 0.2s;
      line-height: 1;
    }
    #quiz-close:hover { color: #ff4444; }

    #quiz-header {
      display: flex;
      align-items: center;
      gap: 14px;
      margin-bottom: 18px;
      padding-bottom: 14px;
      border-bottom: 1px solid rgba(0, 212, 255, 0.2);
    }
    #quiz-icon {
      width: 46px; height: 46px;
      border: 1.5px solid rgba(0, 212, 255, 0.7);
      border-radius: 8px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 24px;
      font-weight: bold;
      color: #00d4ff;
      flex-shrink: 0;
      background: rgba(0, 212, 255, 0.08);
    }
    #quiz-title span {
      display: block;
      font-size: 15px;
      font-weight: bold;
      color: #00d4ff;
      letter-spacing: 2px;
    }
    #quiz-question {
      font-size: 11px;
      color: rgba(170, 200, 220, 0.8);
      margin: 3px 0 0 0;
      letter-spacing: 0.5px;
      line-height: 1.4;
    }

    #quiz-choices {
      display: flex;
      flex-direction: column;
      gap: 8px;
    }
    .quiz-choice {
      background: rgba(0, 212, 255, 0.04);
      border: 1px solid rgba(0, 212, 255, 0.25);
      border-radius: 6px;
      padding: 11px 14px;
      color: rgba(255,255,255,0.85);
      font-family: 'Courier New', monospace;
      font-size: 13px;
      letter-spacing: 1.5px;
      cursor: pointer;
      transition: all 0.18s ease;
      text-align: left;
      width: 100%;
    }
    .quiz-choice:hover {
      background: rgba(0, 212, 255, 0.12);
      border-color: rgba(0, 212, 255, 0.7);
      color: white;
      transform: translateX(5px);
      box-shadow: 0 0 12px rgba(0, 212, 255, 0.15);
    }
    .quiz-choice.correct {
      background: rgba(0, 255, 120, 0.12);
      border-color: #00ff78;
      color: #00ff78;
    }
    .quiz-choice.wrong {
      background: rgba(255, 60, 60, 0.12);
      border-color: #ff3c3c;
      color: #ff3c3c;
    }
    .quiz-choice.disabled { pointer-events: none; }

    #quiz-feedback {
      margin-top: 14px;
      font-size: 13px;
      font-weight: bold;
      text-align: center;
      letter-spacing: 2px;
      min-height: 20px;
    }
    #quiz-feedback.correct { color: #00ff78; }
    #quiz-feedback.wrong   { color: #ff3c3c; }
  `
  document.head.appendChild(style)

  // ================================================
  // POSITION DU PANEL à côté de l'objet cliqué
  // ================================================
  function positionPanel(screenX, screenY) {
    const panel  = document.getElementById('quiz-panel')
    const margin = 20
    const W      = window.innerWidth
    const H      = window.innerHeight
    const pw     = 320 // largeur panel
    const ph     = 280 // hauteur estimée panel

    let left = screenX + margin
    let top  = screenY

    // Si trop à droite → place à gauche de l'objet
    if (left + pw > W - margin) left = screenX - pw - margin

    // Clamp vertical
    const halfPh = ph / 2
    if (top - halfPh < margin)       top = halfPh + margin
    if (top + halfPh > H - margin)   top = H - halfPh - margin

    panel.style.left = left + 'px'
    panel.style.top  = top  + 'px'
  }

  // ================================================
  // LOGIQUE QUIZ
  // ================================================
  function showQuiz(fileName, screenX, screenY) {
    const data = QUIZ_DATA[fileName]
    if (!data) {
      console.warn('Pas de quiz pour :', fileName)
      return
    }

    isOpen = true
    positionPanel(screenX, screenY)

    const shuffled = [...data.choices].sort(() => Math.random() - 0.5)
    document.getElementById('quiz-question').textContent = data.question
    document.getElementById('quiz-feedback').textContent = ''
    document.getElementById('quiz-feedback').className   = ''

    const choicesEl = document.getElementById('quiz-choices')
    choicesEl.innerHTML = shuffled.map(c =>
      `<button class="quiz-choice" data-choice="${c}">${c}</button>`
    ).join('')
choicesEl.querySelectorAll('.quiz-choice').forEach(btn => {
    btn.addEventListener('click', async () => {
      const selected = btn.dataset.choice
      const feedback = document.getElementById('quiz-feedback')

      choicesEl.querySelectorAll('.quiz-choice').forEach(b => {
        b.classList.add('disabled')
        if (b.dataset.choice === data.correct) b.classList.add('correct')
      })

      if (selected === data.correct) {
        btn.classList.add('correct')
        activeModel._wasCorrect = true // ← ajoute cette ligne pour marquer le succès
        feedback.innerHTML  = '<span style="color:#00ff78;letter-spacing:2px">✓ CORRECT !</span>'
        feedback.className  = 'correct'
        feedback.innerHTML += '<br><small style="color:#aaa;font-size:10px">Chargement des recommandations...</small>'

        const result = await handleSuccess(data.tmdbTitle || data.correct)
        if (result?.recommendations?.length > 0) {
          showRecommendations(result.recommendations, feedback)
        } else {
          setTimeout(() => closeQuiz(), 3000)
        }

      } else {
        btn.classList.add('wrong')
        activeModel._wasCorrect = false  // <- ajoute cette ligne pour marquer l'échec
        feedback.innerHTML  = '<span style="color:#ff3c3c;letter-spacing:2px">✗ WRONG ANSWER</span>'
        feedback.className  = 'wrong'
        feedback.innerHTML += '<br><small style="color:#aaa;font-size:10px">Chargement des infos...</small>'

        const result = await handleFailure(data.tmdbTitle || data.correct)
        if (result) {
          showSerieInfo(result, feedback)
        } else {
          setTimeout(() => closeQuiz(), 3000)
        }
      }
    })
  })

    overlay.classList.add('visible')
  }

  // ---- Affiche infos série (cas échec) ----
  function showSerieInfo(result, feedback) {
    feedback.innerHTML = `
      <div style="display:flex;gap:10px;margin-top:10px;text-align:left;align-items:flex-start">
        ${result.poster
          ? `<img src="${result.poster}" style="width:65px;border-radius:6px;flex-shrink:0;border:1px solid rgba(0,212,255,0.3)">`
          : ''}
        <div>
          <div style="color:#00d4ff;font-weight:bold;font-size:12px;letter-spacing:1px">
            ${result.title} ${result.year ? '(' + result.year + ')' : ''}
          </div>
          <div style="color:#aaa;font-size:10px;margin-top:5px;line-height:1.5;font-weight:normal;letter-spacing:0">
            ${result.overview || 'Pas de résumé disponible.'}
          </div>
          <div style="color:#f5c200;font-size:11px;margin-top:5px">⭐ ${result.rating || '?'}/10</div>
        </div>
      </div>
    `

  }

  // ---- Affiche recommandations (cas succès) ----
  function showRecommendations(recs, feedback) {
    feedback.innerHTML = `
      <div style="margin-top:10px;text-align:left">
        <div style="color:#00d4ff;font-size:10px;letter-spacing:1px;margin-bottom:8px;font-weight:bold">
          🎬 VOUS POURRIEZ AUSSI AIMER :
        </div>
        <div style="display:flex;gap:6px;flex-wrap:wrap">
          ${recs.map(r => `
            <div style="text-align:center;width:58px">
              ${r.poster
                ? `<img src="${r.poster}" style="width:58px;height:85px;object-fit:cover;border-radius:4px;border:1px solid rgba(0,212,255,0.2)">`
                : `<div style="width:58px;height:85px;background:#1a2a3a;border-radius:4px;display:flex;align-items:center;justify-content:center;color:#444;font-size:18px">?</div>`}
              <div style="font-size:8px;color:#aaa;margin-top:3px;line-height:1.3;font-weight:normal;letter-spacing:0">${r.title}</div>
            </div>
          `).join('')}
        </div>
      </div>
    `

  }

function closeQuiz() {
    overlay.classList.remove('visible')
    isOpen = false

    if (activeModel) {
      if (activeModel._wasCorrect === true) {
        activeModel._lifting    = false
        activeModel._descending = false
        activeModel._vanishing  = true
      } else if (activeModel._wasCorrect === false) {
        activeModel._lifting    = false
        activeModel._descending = true
      } else {
        activeModel._lifting    = false
        activeModel._descending = true
        activeModel._wasCorrect = null
      }
    }
  }
  document.getElementById('quiz-close').addEventListener('click', closeQuiz)

  // ================================================
  // RAYCASTER — clic sur les objets
  // ================================================
  renderer.domElement.addEventListener('click', (e) => {
    if (isOpen) return

    const rect = renderer.domElement.getBoundingClientRect()
    mouse.x =  ((e.clientX - rect.left) / rect.width)  * 2 - 1
    mouse.y = -((e.clientY - rect.top)  / rect.height) * 2 + 1

    raycaster.setFromCamera(mouse, camera)

    const allObjects = []
    modelMap.forEach((obj) => allObjects.push(obj))

    const intersects = raycaster.intersectObjects(allObjects, true)

    if (intersects.length > 0) {
      const hitObject = intersects[0].object

      let found      = null
      let foundModel = null

      modelMap.forEach((model, fileName) => {
        if (!found) {
          model.traverse((child) => {
            if (child === hitObject) {
              found      = fileName
              foundModel = model
            }
          })
        }
      })

      if (found && foundModel) {
        // Lance la lévitation
        activeModel            = foundModel
        activeFileName         = found
        originalY              = foundModel.position.y
        foundModel._lifting    = true
        foundModel._descending = false
        foundModel._originalY  = originalY

        showQuiz(found, e.clientX, e.clientY)
      }
    }
  })

  // ================================================
  // UPDATE — lévitation + rotation (appelé dans animate)
  // ================================================
  function update() {
    if (!activeModel) return

    const liftHeight = 1.5

    // Monte doucement
    if (activeModel._lifting) {
      const target = activeModel._originalY + liftHeight
      activeModel.position.y += (target - activeModel.position.y) * 0.08
    }

    // Redescend doucement (échec)
    if (activeModel._descending) {
      activeModel.position.y += (activeModel._originalY - activeModel.position.y) * 0.08

      if (Math.abs(activeModel.position.y - activeModel._originalY) < 0.01) {
        activeModel.position.y = activeModel._originalY

       if (!activeModel._darkened && activeModel._wasCorrect === false) {
          // Assombrit toutes les textures
          activeModel.traverse((child) => {
            if (child.isMesh && child.material) {
              const mats = Array.isArray(child.material)
                ? child.material : [child.material]
              mats.forEach(mat => {
                mat.color?.multiplyScalar(0.15)
                mat.emissive?.set(0x000000)
                mat.opacity     = 0.4
                mat.transparent = true
              })
            }
          })
          activeModel._darkened   = true
          activeModel._descending = false

          // Supprime du modelMap → plus cliquable
          modelMap.forEach((model, fileName) => {
            if (model === activeModel) modelMap.delete(fileName)
          })
        
        }
        
         else {
          activeModel._descending = false
          activeModel._wasCorrect = null
        }
        activeModel = null
      }
    }

    // Disparaît doucement (succès)
    if (activeModel && activeModel._vanishing) {
      activeModel.traverse((child) => {
        if (child.isMesh && child.material) {
          const mats = Array.isArray(child.material)
            ? child.material : [child.material]
          mats.forEach(mat => {
            mat.transparent = true
            mat.opacity     = Math.max(0, (mat.opacity ?? 1) - 0.02)
          })
        }
      })

      // Vérifie si complètement invisible
      let allGone = true
      activeModel.traverse((child) => {
        if (child.isMesh) {
          const mat = Array.isArray(child.material)
            ? child.material[0] : child.material
          if ((mat?.opacity ?? 1) > 0.01) allGone = false
        }
      })

      if (allGone) {
        scene.remove(activeModel)
        modelMap.forEach((model, fileName) => {
          if (model === activeModel) modelMap.delete(fileName)
        })
        activeModel = null
      }
    }

    // Rotation pendant lévitation
    if (activeModel && activeModel._lifting) {
      activeModel.rotation.y += rotationSpeed
    }
  }

  // ================================================
  // ENREGISTREMENT des modèles
  // ================================================
  function registerModel(fileName, object3D) {
    const name = fileName.startsWith('/') ? fileName.slice(1) : fileName
    modelMap.set(name, object3D)
    console.log('✅ Quiz enregistré :', name)
  }

  return { registerModel, update }
}
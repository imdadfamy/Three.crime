import * as THREE from 'three'

const QUIZ_DATA = {
  'ImageToStl.com_personnage+supracell.glb': {
    question: "Identify this Object's Series origin",
    correct: 'SUPRACELL',
    choices: ['SUPRACELL', 'PEAKY BLINDERS', 'NARCOS'],
  },
  'ImageToStl.com_CAMPING+CARS+ (1).glb': {
    question: "Identify this Object's Series origin",
    correct: 'BREAKING BAD',
    choices: ['THE SOPRANOS', 'BREAKING BAD', 'BOARDWALK EMPIRE'],
  },
  'ImageToStl.com_HARMOIR+.glb': {
    question: "Identify this Object's Series origin",
    correct: 'PEAKY BLINDERS',
    choices: ['PEAKY BLINDERS', 'NARCOS', 'TULSA KING'],
  },
  'ImageToStl.com_CHAPEAUXFEDORA_compressed.glb': {
    question: "Identify this Object's Series origin",
    correct: 'THE SOPRANOS',
    choices: ['THE SOPRANOS', 'PEAKY BLINDERS', 'BOARDWALK EMPIRE'],
  },
  'ImageToStl.com_CHAPEAU+PEAKY+BLENDERS.glb': {
    question: "Identify this Object's Series origin",
    correct: 'PEAKY BLINDERS',
    choices: ['THE SOPRANOS', 'PEAKY BLINDERS', 'BOARDWALK EMPIRE'],
  },
  "ImageToStl.com_SAC+D'argent+.glb": {
    question: "Identify this Object's Series origin",
    correct: 'NARCOS',
    choices: ['NARCOS', 'TULSA KING', 'EMPIRE'],
  },
  'ImageToStl.com_NUNCHAKU.glb': {
    question: "Identify this Object's Series origin",
    correct: 'BANDIT',
    choices: ['BANDIT', 'NARCOS', 'THE WIRE'],
  },
  'ImageToStl.com_MINUTEUR+.glb': {
    question: "Identify this Object's Series origin",
    correct: 'BREAKING BAD',
    choices: ['BREAKING BAD', 'NARCOS', 'THE SOPRANOS'],
  },
  'ImageToStl.com_CHAINE+BMF.glb': {
    question: "Identify this Object's Series origin",
    correct: 'BMF',
    choices: ['BMF', 'EMPIRE', 'THE WIRE'],
  },
  'Barron_de_drogue.glb': {
    question: "Identify this Object's Series origin",
    correct: 'NARCOS',
    choices: ['NARCOS', 'BREAKING BAD', 'OZARK'],
  },
  'God_father_of_Harlème.glb': {
    question: "Identify this Object's Series origin",
    correct: 'GODFATHER OF HARLEM',
    choices: ['GODFATHER OF HARLEM', 'EMPIRE', 'THE WIRE'],
  },
  'Le_Parain.glb': {
    question: "Identify this Object's Series origin",
    correct: 'THE SOPRANOS',
    choices: ['THE SOPRANOS', 'PEAKY BLINDERS', 'BOARDWALK EMPIRE'],
  },
  'Narcos.glb': {
    question: "Identify this Object's Series origin",
    correct: 'NARCOS',
    choices: ['NARCOS', 'BREAKING BAD', 'OZARK'],
  },
  'Superfly.glb': {
    question: "Identify this Object's Series origin",
    correct: 'SUPERFLY',
    choices: ['SUPERFLY', 'BMF', 'THE WIRE'],
  },
  'Tulsa_king.glb': {
    question: "Identify this Object's Series origin",
    correct: 'TULSA KING',
    choices: ['TULSA KING', 'THE SOPRANOS', 'NARCOS'],
  },
  'bandit.glb': {
    question: "Identify this Object's Series origin",
    correct: 'BANDIT',
    choices: ['BANDIT', 'OZARK', 'BREAKING BAD'],
  },
  'Empire.glb': {
    question: "Identify this Object's Series origin",
    correct: 'EMPIRE',
    choices: ['EMPIRE', 'THE WIRE', 'BMF'],
  },
  'Pièce.glb': {
    question: "Identify this Object's Series origin",
    correct: 'BMF',
    choices: ['BMF', 'EMPIRE', 'NARCOS'],
  },
  'Reine_du_sude.glb': {
    question: "Identify this Object's Series origin",
    correct: 'QUEEN OF THE SOUTH',
    choices: ['QUEEN OF THE SOUTH', 'NARCOS', 'OZARK'],
  },
  'bandit.glb': {
    question: "Identify this Object's Series origin",
    correct: 'BANDIT',
    choices: ['BANDIT', 'OZARK', 'BREAKING BAD'],
  },
  'Empire.glb': {
    question: "Identify this Object's Series origin",
    correct: 'EMPIRE',
    choices: ['EMPIRE', 'THE WIRE', 'BMF'],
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
      btn.addEventListener('click', () => {
        const selected = btn.dataset.choice
        const feedback = document.getElementById('quiz-feedback')

        choicesEl.querySelectorAll('.quiz-choice').forEach(b => {
          b.classList.add('disabled')
          if (b.dataset.choice === data.correct) b.classList.add('correct')
        })

        if (selected === data.correct) {
          btn.classList.add('correct')
          feedback.textContent = '✓ CORRECT !'
          feedback.className   = 'correct'
        } else {
          btn.classList.add('wrong')
          feedback.textContent = '✗ WRONG ANSWER'
          feedback.className   = 'wrong'
        }

        setTimeout(() => closeQuiz(), 2000)
      })
    })

    overlay.classList.add('visible')
  }

  function closeQuiz() {
    overlay.classList.remove('visible')
    isOpen = false

    // Redescend l'objet
    if (activeModel) {
      activeModel._lifting    = false
      activeModel._descending = true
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

    const liftHeight = 1.5  // hauteur de lévitation en unités

    // Monte doucement
    if (activeModel._lifting) {
      const target = activeModel._originalY + liftHeight
      activeModel.position.y += (target - activeModel.position.y) * 0.08
    }

    // Redescend doucement
    if (activeModel._descending) {
      activeModel.position.y += (activeModel._originalY - activeModel.position.y) * 0.08

      // Snapping à la position originale
      if (Math.abs(activeModel.position.y - activeModel._originalY) < 0.01) {
        activeModel.position.y  = activeModel._originalY
        activeModel._descending = false
        activeModel             = null
        return
      }
    }

    // Rotation lente pendant la lévitation
    if (activeModel._lifting) {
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
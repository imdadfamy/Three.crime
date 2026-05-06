// ================================================
// PAGE D'ACCUEIL — Crime Scene
// ================================================

export default function createHomeScreen(onPlay) {

  // ================================================
  // OVERLAY PRINCIPAL
  // ================================================
  const overlay = document.createElement('div')
  overlay.id = 'home-overlay'
  document.body.appendChild(overlay)

  // ================================================
  // CSS
  // ================================================
  const style = document.createElement('style')
  style.textContent = `
    @import url('https://fonts.googleapis.com/css2?family=Special+Elite&family=Courier+Prime:wght@400;700&display=swap');

    #home-overlay {
      position: fixed;
      inset: 0;
      z-index: 9999;
      display: flex;
      align-items: center;
      justify-content: center;
      background: transparent;
      pointer-events: all;
    }

    #home-panel {
      display: flex;
      gap: 0;
      align-items: stretch;
      background: rgba(6, 12, 20, 0.78);
      backdrop-filter: blur(14px);
      -webkit-backdrop-filter: blur(14px);
      border: 1.5px solid rgba(180, 150, 80, 0.4);
      border-radius: 4px;
      box-shadow:
        0 0 60px rgba(0, 0, 0, 0.8),
        0 0 20px rgba(180, 150, 80, 0.1),
        inset 0 0 40px rgba(0, 0, 0, 0.5);
      max-width: 780px;
      width: 90vw;
      position: relative;
      overflow: hidden;
    }

    /* Grain texture overlay */
    #home-panel::before {
      content: '';
      position: absolute;
      inset: 0;
      background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.04'/%3E%3C/svg%3E");
      pointer-events: none;
      z-index: 0;
    }

    /* ---- PARTIE GAUCHE ---- */
    #home-left {
      flex: 1.2;
      padding: 44px 36px 36px;
      position: relative;
      z-index: 1;
      border-right: 1px solid rgba(180, 150, 80, 0.2);
    }

    #home-badge {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      background: rgba(180, 150, 80, 0.12);
      border: 1px solid rgba(180, 150, 80, 0.35);
      border-radius: 2px;
      padding: 4px 12px;
      margin-bottom: 20px;
    }

    #home-badge span {
      font-family: 'Courier Prime', monospace;
      font-size: 10px;
      color: rgba(180, 150, 80, 0.9);
      letter-spacing: 3px;
      text-transform: uppercase;
    }

    #home-badge::before {
      content: '⬡';
      color: rgba(180, 150, 80, 0.7);
      font-size: 12px;
    }

    #home-title {
      font-family: 'Special Elite', 'Courier New', monospace;
      font-size: 36px;
      font-weight: 400;
      color: #ffffff;
      line-height: 1.15;
      margin: 0 0 16px 0;
      text-shadow: 0 2px 20px rgba(0,0,0,0.8);
      letter-spacing: 1px;
    }

    #home-subtitle {
      font-family: 'Courier Prime', monospace;
      font-size: 13px;
      color: rgba(180, 190, 200, 0.75);
      line-height: 1.6;
      margin: 0 0 32px 0;
      letter-spacing: 0.5px;
      font-style: italic;
    }

    /* Ligne décorative */
    #home-divider {
      width: 50px;
      height: 1px;
      background: linear-gradient(90deg, rgba(180,150,80,0.6), transparent);
      margin-bottom: 24px;
    }

    /* Compteur d'objets */
    #home-counter {
      display: flex;
      gap: 20px;
      margin-bottom: 32px;
    }

    .home-stat {
      text-align: center;
    }

    .home-stat-num {
      font-family: 'Special Elite', monospace;
      font-size: 28px;
      color: rgba(180, 150, 80, 0.9);
      line-height: 1;
    }

    .home-stat-label {
      font-family: 'Courier Prime', monospace;
      font-size: 9px;
      color: rgba(150, 160, 170, 0.6);
      letter-spacing: 2px;
      text-transform: uppercase;
      margin-top: 3px;
    }

    /* ---- BOUTON JOUER ---- */
    #home-play-btn {
      position: relative;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 12px;
      width: 100%;
      padding: 16px 24px;
      background: linear-gradient(135deg,
        rgba(160, 120, 40, 0.9) 0%,
        rgba(200, 160, 60, 0.95) 40%,
        rgba(160, 120, 40, 0.9) 100%
      );
      border: none;
      border-radius: 3px;
      cursor: pointer;
      font-family: 'Special Elite', monospace;
      font-size: 15px;
      color: #1a1008;
      letter-spacing: 3px;
      text-transform: uppercase;
      box-shadow:
        0 4px 20px rgba(160, 120, 40, 0.4),
        inset 0 1px 0 rgba(255,255,255,0.2),
        inset 0 -1px 0 rgba(0,0,0,0.3);
      transition: all 0.2s ease;
      overflow: hidden;
    }

    #home-play-btn::before {
      content: '';
      position: absolute;
      inset: 0;
      background: repeating-linear-gradient(
        90deg,
        transparent,
        transparent 8px,
        rgba(0,0,0,0.04) 8px,
        rgba(0,0,0,0.04) 9px
      );
      pointer-events: none;
    }

    /* Rivets décoratifs */
    #home-play-btn::after {
      content: '◆ ◆ ◆';
      position: absolute;
      bottom: 3px;
      right: 8px;
      font-size: 5px;
      color: rgba(0,0,0,0.2);
      letter-spacing: 3px;
    }

    #home-play-btn:hover {
      transform: translateY(-2px);
      box-shadow:
        0 8px 30px rgba(160, 120, 40, 0.6),
        inset 0 1px 0 rgba(255,255,255,0.3),
        inset 0 -1px 0 rgba(0,0,0,0.3);
      filter: brightness(1.1);
    }

    #home-play-btn:active {
      transform: translateY(0);
    }

    .play-icon {
      font-size: 18px;
      animation: pulse-hand 1.5s ease-in-out infinite;
    }

    @keyframes pulse-hand {
      0%, 100% { transform: translateX(0); }
      50%       { transform: translateX(4px); }
    }

    /* ---- PARTIE DROITE — RÈGLES ---- */
    #home-right {
      flex: 0.85;
      padding: 32px 28px;
      position: relative;
      z-index: 1;
      background: rgba(0, 0, 0, 0.25);
      display: flex;
      flex-direction: column;
    }

    #home-rules-title {
      font-family: 'Courier Prime', monospace;
      font-size: 10px;
      color: rgba(180, 150, 80, 0.8);
      letter-spacing: 3px;
      text-transform: uppercase;
      margin-bottom: 20px;
      padding-bottom: 10px;
      border-bottom: 1px solid rgba(180, 150, 80, 0.2);
      display: flex;
      align-items: center;
      gap: 8px;
    }

    #home-rules-title::before {
      content: '📋';
      font-size: 12px;
    }

    .rule-item {
      display: flex;
      align-items: flex-start;
      gap: 12px;
      margin-bottom: 18px;
      padding-bottom: 18px;
      border-bottom: 1px solid rgba(255,255,255,0.04);
    }

    .rule-item:last-of-type {
      border-bottom: none;
      margin-bottom: 0;
    }

    .rule-icon {
      width: 32px;
      height: 32px;
      border: 1px solid rgba(180, 150, 80, 0.3);
      border-radius: 3px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 14px;
      flex-shrink: 0;
      background: rgba(180, 150, 80, 0.06);
    }

    .rule-text {
      flex: 1;
    }

    .rule-label {
      font-family: 'Courier Prime', monospace;
      font-size: 10px;
      color: rgba(180, 150, 80, 0.8);
      letter-spacing: 2px;
      text-transform: uppercase;
      font-weight: 700;
      margin-bottom: 3px;
    }

    .rule-desc {
      font-family: 'Courier Prime', monospace;
      font-size: 11px;
      color: rgba(170, 180, 190, 0.7);
      line-height: 1.5;
      letter-spacing: 0.3px;
    }

    /* Avertissement bas */
    #home-warning {
      margin-top: auto;
      padding-top: 16px;
      border-top: 1px solid rgba(255, 80, 80, 0.2);
      display: flex;
      align-items: center;
      gap: 8px;
    }

    #home-warning span {
      font-family: 'Courier Prime', monospace;
      font-size: 9px;
      color: rgba(255, 100, 100, 0.6);
      letter-spacing: 1px;
      line-height: 1.4;
    }

    /* Animation d'entrée */
    #home-panel {
      animation: fadeInUp 0.6s ease forwards;
    }

    @keyframes fadeInUp {
      from {
        opacity: 0;
        transform: translateY(20px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }
  `
  document.head.appendChild(style)

  // ================================================
  // HTML
  // ================================================
  overlay.innerHTML = `
    <div id="home-panel">

      <!-- GAUCHE -->
      <div id="home-left">
        <div id="home-badge"><span>Dossier confidentiel — Accès restreint</span></div>

        <h1 id="home-title">BIENVENU SUR<br>LA SCÈNE<br>DE CRIME</h1>

        <div id="home-divider"></div>

        <p id="home-subtitle">
          Veuillez identifier les suspects<br>
          à travers leurs objets.<br>
          Chaque indice compte. Faites attention.
        </p>

        <div id="home-counter">
          <div class="home-stat">
            <div class="home-stat-num">19</div>
            <div class="home-stat-label">Objets</div>
          </div>
          <div class="home-stat">
            <div class="home-stat-num">19</div>
            <div class="home-stat-label">Suspects</div>
          </div>
          <div class="home-stat">
            <div class="home-stat-num">∞</div>
            <div class="home-stat-label">Indices</div>
          </div>
        </div>

        <button id="home-play-btn">
          <span class="play-icon">☛</span>
          JOUER — COMMENCER L'ENQUÊTE
        </button>
      </div>

      <!-- DROITE — RÈGLES -->
      <div id="home-right">
        <div id="home-rules-title">Règles &amp; Objectifs</div>

        <div class="rule-item">
          <div class="rule-icon">🖱️</div>
          <div class="rule-text">
            <div class="rule-label">Interaction</div>
            <div class="rule-desc">Clique sur un objet dans la scène pour déclencher le quiz associé</div>
          </div>
        </div>

        <div class="rule-item">
          <div class="rule-icon">🔍</div>
          <div class="rule-text">
            <div class="rule-label">Identifier</div>
            <div class="rule-desc">Retrouve la série criminelle à laquelle appartient chaque objet</div>
          </div>
        </div>

        <div class="rule-item">
          <div class="rule-icon">✅</div>
          <div class="rule-text">
            <div class="rule-label">Succès</div>
            <div class="rule-desc">Bonne réponse → l'objet disparaît + séries similaires recommandées</div>
          </div>
        </div>

        <div class="rule-item">
          <div class="rule-icon">❌</div>
          <div class="rule-text">
            <div class="rule-label">Échec</div>
            <div class="rule-desc">Mauvaise réponse → l'objet devient sombre et non cliquable</div>
          </div>
        </div>

        <div class="rule-item">
          <div class="rule-icon">🔦</div>
          <div class="rule-text">
            <div class="rule-label">Torche</div>
            <div class="rule-desc">Maintiens le clic gauche pour allumer la torche et explorer</div>
          </div>
        </div>

        <div id="home-warning">
          <span>⚠ ZONE CRIMINELLE — NE PAS FRANCHIR</span>
        </div>
      </div>

    </div>
  `

  // ================================================
  // BOUTON JOUER
  // ================================================
  document.getElementById('home-play-btn').addEventListener('click', () => {
    const panel = document.getElementById('home-panel')

    // Animation de sortie
    panel.style.transition  = 'opacity 0.5s ease, transform 0.5s ease'
    panel.style.opacity     = '0'
    panel.style.transform   = 'translateY(-20px)'

    setTimeout(() => {
      overlay.remove()
      onPlay() // lance la scène
    }, 500)
  })
}
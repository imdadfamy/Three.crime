import { searchSerie, getSerieDetails, getRecommendations, getPosterUrl } from './tmdb.js'

// ================================================
// STRUCTURE D'UNE QUESTION DE QUIZ
// ================================================
// Exemple de structure de données pour une question :
//
// {
//   fileName:   'Le_Parain.glb',           // objet 3D cliqué
//   question:   "Identify this Object's Series origin",
//   correct:    'THE SOPRANOS',             // réponse correcte
//   choices:    ['THE SOPRANOS', 'PEAKY BLINDERS', 'BOARDWALK EMPIRE'],
//   tmdbTitle:  'The Sopranos',             // titre exact pour TMDB
//   tmdbId:     null,                       // rempli dynamiquement
// }

// ================================================
// CAS 1 — SUCCÈS : Recommandations intelligentes
// ================================================
export async function handleSuccess(correctTitle) {
  try {
    // 1. Cherche la série sur TMDB
    const serie = await searchSerie(correctTitle)
    if (!serie) return null

    // 2. Récupère les recommandations
    const recs = await getRecommendations(serie.id)

    return {
      type:            'success',
      serie,
      recommendations: recs.map(r => ({
        title:    r.name,
        poster:   getPosterUrl(r.poster_path),
        overview: r.overview?.slice(0, 120) + '...',
        rating:   r.vote_average?.toFixed(1),
      }))
    }
  } catch (err) {
    console.error('TMDB success error:', err)
    return null
  }
}

// ================================================
// CAS 2 — ÉCHEC : Révèle la réponse + infos TMDB
// ================================================
export async function handleFailure(correctTitle) {
  try {
    // 1. Cherche la série sur TMDB
    const serie = await searchSerie(correctTitle)
    if (!serie) return null

    return {
      type:     'failure',
      title:    serie.name,
      poster:   getPosterUrl(serie.poster_path),
      overview: serie.overview?.slice(0, 200) + '...',
      rating:   serie.vote_average?.toFixed(1),
      year:     serie.first_air_date?.slice(0, 4),
    }
  } catch (err) {
    console.error('TMDB failure error:', err)
    return null
  }
}

// ================================================
// IA — Correction des fautes d'orthographe
// (comparaison floue entre la réponse et les choix)
// ================================================
export function fuzzyMatch(input, choices) {
  const normalize = str => str
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '') // enlève accents
    .replace(/[^a-z0-9\s]/g, '')     // enlève ponctuation
    .trim()

  const normalInput = normalize(input)

  // Calcule la distance de Levenshtein entre deux strings
  function levenshtein(a, b) {
    const dp = Array.from({ length: a.length + 1 }, (_, i) =>
      Array.from({ length: b.length + 1 }, (_, j) => (i === 0 ? j : j === 0 ? i : 0))
    )
    for (let i = 1; i <= a.length; i++) {
      for (let j = 1; j <= b.length; j++) {
        dp[i][j] = a[i-1] === b[j-1]
          ? dp[i-1][j-1]
          : 1 + Math.min(dp[i-1][j], dp[i][j-1], dp[i-1][j-1])
      }
    }
    return dp[a.length][b.length]
  }

  // Trouve le choix le plus proche
  let bestMatch = null
  let bestScore = Infinity

  choices.forEach(choice => {
    const dist = levenshtein(normalInput, normalize(choice))
    if (dist < bestScore) {
      bestScore = dist
      bestMatch = choice
    }
  })

  // Accepte si distance ≤ 3 (tolérance fautes)
  return bestScore <= 3 ? bestMatch : null
}
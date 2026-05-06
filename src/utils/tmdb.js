// ================================================
// TMDB API — Endpoints pour le quiz
// ================================================

const TMDB_KEY    = '1439178c0763b9176b21f4559e090df6'  // ← remplace par ta clé
const TMDB_BASE   = 'https://api.themoviedb.org/3'
const TMDB_IMAGE  = 'https://image.tmdb.org/t/p/w500'
const LANGUAGE    = 'fr-FR'

// Genres "Crime/Mafia" sur TMDB
// 80 = Crime, 18 = Drama, 10759 = Action & Adventure
const CRIME_GENRE_IDS = [80, 18]

// ------------------------------------------------
// Cherche une série par son titre exact
// ------------------------------------------------
export async function searchSerie(title) {
  const url = `${TMDB_BASE}/search/tv?api_key=${TMDB_KEY}&query=${encodeURIComponent(title)}&language=${LANGUAGE}`
  const res  = await fetch(url)
  const data = await res.json()

  // Filtre pour garder uniquement les séries Crime/Drama
  const results = data.results?.filter(serie =>
    serie.genre_ids?.some(id => CRIME_GENRE_IDS.includes(id))
  )

  return results?.[0] || data.results?.[0] || null
}

// ------------------------------------------------
// Récupère les détails complets d'une série par ID
// ------------------------------------------------
export async function getSerieDetails(tmdbId) {
  const url = `${TMDB_BASE}/tv/${tmdbId}?api_key=${TMDB_KEY}&language=${LANGUAGE}`
  const res  = await fetch(url)
  return await res.json()
}

// ------------------------------------------------
// Récupère les recommandations d'une série
// ------------------------------------------------
export async function getRecommendations(tmdbId) {
  const url = `${TMDB_BASE}/tv/${tmdbId}/recommendations?api_key=${TMDB_KEY}&language=${LANGUAGE}`
  const res  = await fetch(url)
  const data = await res.json()

  // Filtre strictement Crime/Mafia
  return data.results
    ?.filter(s => s.genre_ids?.some(id => CRIME_GENRE_IDS.includes(id)))
    ?.slice(0, 4) // max 4 recommandations
    || []
}

// ------------------------------------------------
// Récupère l'URL complète d'une affiche
// ------------------------------------------------
export function getPosterUrl(posterPath) {
  if (!posterPath) return null
  return `${TMDB_IMAGE}${posterPath}`
}
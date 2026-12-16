/**
 * @typedef {Object} ArtworkResult
 * @property {string} url
 * @property {number} size
 * @property {'itunes'} source
 */

// I choose iTunes Search API bcs  is free, without API key, and stable
const ITUNES_API = 'https://itunes.apple.com/search'

// `(Remix)`, `[Live]`, `feat. X` change the string, not the song
const QUALIFIER = /[([][^)\]]*[)\]]|\s+feat\.?\s+.*|\s+featuring\s+.*/gi

// NFKD first so compat forms (ﬁ, …, full-width Ａ) strip to their plain parts
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/normalize#nfkd
// toLowerCase() must precede the strip: `[^a-z0-9]` has no `i` flag, so
// uppercase would be deleted rather than lowered
const norm = (s) =>
  s
    .normalize('NFKD')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '')

const key = (s) => norm(String(s).replace(QUALIFIER, ''))

/**
 * fetch artwork from iTunes Search API
 * @param {string} artist
 * @param {string} track
 * @returns {Promise<ArtworkResult | null>}
 */
export async function fetchArtwork(artist, track) {
  const term = `${artist} ${track}`.trim()
  if (!term) return null

  try {
    const params = new URLSearchParams({
      term,
      entity: 'song',
      limit: '10',
      media: 'music',
    })

    const response = await fetch(`${ITUNES_API}?${params.toString()}`, {
      signal: AbortSignal.timeout(5000),
      headers: { Accept: 'application/json' },
    })

    if (!response.ok) return null

    const data = await response.json()

    // first hit is ranked by relevance, often a different song; artist and title
    // must both match. an empty key means every char was non-ASCII (CJK,
    // Cyrillic, Greek), and "" would equal "", so refuse instead
    const artistKey = key(artist)
    const trackKey = key(track)
    if (!artistKey || !trackKey) return null

    const song = data.results?.find(
      (r) => key(r.artistName) === artistKey && key(r.trackName) === trackKey,
    )

    // diagnoses the next miss without re-instrumenting
    if (!song) console.error('artwork: no iTunes match', JSON.stringify(term))

    if (!song?.artworkUrl100) return null

    // no HEAD probe: mzstatic serves the size-swapped URL directly, and probing
    // only adds latency plus a failure path that degrades to a blurred
    // 100x100. anchored to $ so a `100x100` elsewhere in the path is not swapped
    return {
      url: song.artworkUrl100.replace(/100x100bb(\.[a-z]+)?$/i, '600x600bb$1'),
      size: 600,
      source: 'itunes',
    }
  } catch {
    return null
  }
}

/**
 * get artwork with Libre.fm fallback
 * @param {string} artist
 * @param {string} track
 * @param {string | undefined} libreImage
 * @returns {Promise<string | null>}
 */
export async function getArtworkWithFallback(artist, track, libreImage) {
  const itunes = await fetchArtwork(artist, track)
  if (itunes) return itunes.url
  return libreImage || null
}

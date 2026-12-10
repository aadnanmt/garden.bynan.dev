/**
 * @typedef {Object} ArtworkResult
 * @property {string} url
 * @property {number} size
 * @property {'itunes'} source
 */

// I choose iTunes Search API bcs  is free, without API key, and stable
const ITUNES_API = 'https://itunes.apple.com/search'
const /** @type {readonly number[]} */ ARTWORK_SIZE = [600, 1000]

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
      limit: '1', // fetch 1 item just let it be light, yepp
      media: 'music',
    })

    const response = await fetch(`${ITUNES_API}?${params.toString()}`, {
      signal: AbortSignal.timeout(5000),
      headers: { Accept: 'application/json' },
    })

    if (!response.ok) return null

    const data = await response.json()
    const song = data.results?.[0]

    if (!song?.artworkUrl100) return null

    // upgrade to large available size
    for (const size of ARTWORK_SIZE) {
      const url = song.artworkUrl100.replace(/100x100/, `${size}x${size}`)
      try {
        const head = await fetch(url, {
          method: 'HEAD',
          signal: AbortSignal.timeout(2000),
        })
        if (head.ok) return { url, size, source: 'itunes' }
      } catch {
        // to try next size
      }
    }

    // fallbck to 100x100 if large not available
    return { url: song.artworkUrl100, size: 100, source: 'itunes' }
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

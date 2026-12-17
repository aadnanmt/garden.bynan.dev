/**
 * @typedef {Object} ArtworkResult
 * @property {string} url
 * @property {number} size
 * @property {'itunes'} source
 */

// I choose iTunes Search API bcs  is free, without API key, and stable
const ITUNES_API = 'https://itunes.apple.com/search'

// matching patterns borrowed from isabelroses/website, pinned so the code cited
// cannot move: https://github.com/isabelroses/website/blob/de476c609e8a3493a7111fee56bf2ab367c2868e/src/lib/plays.ts#L15

// NFKD first so compat forms (ﬁ, …, full-width Ａ) strip to their plain parts
// `(Remix)`, `[Live]`, `feat. X` and ` - Single` change the string, not the song
const QUALIFIER = /[([][^)\]]*[)\]]|\s+feat\.?\s+.*|\s+featuring\s+.*|\s+-\s+.*$/gi

// `\p{L}` keep non-latin title instead of deleting them; toLowerCase must run
// first, or case is only thing left telling two spelling apart
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/normalize#nfkd
export const norm = (s) =>
  s
    .normalize('NFKD')
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, '')

const baseTitle = (s) => String(s).replace(QUALIFIER, '')

export const key = (s) => norm(baseTitle(s))

// Libre.fm append credit list to artist, iTunes moves them into title,
// so match lead act. `&` is not split: some acts carry it in their name
const CREDIT = /\s*,|\s+feat\.?\s|\s+featuring\s|\s+ft\.\s/i
export const leadArtist = (s) => norm(String(s).split(CREDIT)[0])

/**
 * fetch artwork from iTunes Search API
 * @param {string} artist
 * @param {string} track
 * @returns {Promise<ArtworkResult | null>}
 */
export async function fetchArtwork(artist, track) {
  // qualifiers left in widen query and lower the recall before the match runs
  const term = `${artist} ${baseTitle(track)}`.trim()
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

    if (!response.ok) {
      // a non-2xx here reads as "no artwork", same as no match, so say which
      console.error('artwork: iTunes rejected', response.status, JSON.stringify(term))
      return null
    }

    const data = await response.json()

    // relevance-rank, so first hit is often a different song, hence two
    // checks. a key with no letters would equal any other such key, and that is
    // always a different song, so refuse
    const artistKey = leadArtist(artist)
    const trackKey = key(track)
    if (!artistKey || !trackKey) return null

    const song = data.results?.find(
      (r) => leadArtist(r.artistName) === artistKey && key(r.trackName) === trackKey,
    )

    // diagnoses the next miss without re-instrumenting
    if (!song) console.error('artwork: no iTunes match', JSON.stringify(term))

    if (!song?.artworkUrl100) return null

    // no HEAD probe: mzstatic serves the swapped size directly, probing only adds
    // latency and a path to a blurred 100x100. anchored to $, since the path can
    // hold another `100x100`
    return {
      url: song.artworkUrl100.replace(/100x100bb(\.[a-z]+)?$/i, '600x600bb$1'),
      size: 600,
      source: 'itunes',
    }
  } catch (error) {
    console.error('artwork: fetch threw', error?.cause?.code ?? error?.name, JSON.stringify(term))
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

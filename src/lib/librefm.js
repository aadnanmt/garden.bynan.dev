/**
 * @typedef {import('../types.js').LastFMTrack} LastFMTrack
 * @typedef {import('../types.js').NowPlayingResponse} NowPlayingResponse
 */

import { getArtworkWithFallback } from './artwork.js'
import { fetchWithCache } from './fetch.js'

const TTL = 180000 // 3 minute

/**
 * btw, Libre.fm uses **same audioscrobbler API v2.0** as Last.fm
 * only difference: base URL (libre.fm/2.0/ vs ws.audioscrobbler.com/2.0/)
 * response structure is identical -> soo, reuses LastFMTrack/NowPlayingResponse types
 *
 * @returns {Promise<NowPlayingResponse>}
 */
export async function getNowPlaying() {
  return fetchWithCache({
    key: 'librefm',
    ttl: TTL,
    timeout: 5000,
    getConfig: () => {
      const apiKey = import.meta.env.LIBREFM_API_KEY || process.env.LIBREFM_API_KEY
      const username = import.meta.env.LIBREFM_USERNAME || process.env.LIBREFM_USERNAME
      return apiKey && username ? { apiKey, username } : null
    },
    emptyResponse: { track: null, error: 'Missing libre.fm config' },
    fetcher: async ({ apiKey, username }, { signal }) => {
      const params = new URLSearchParams({
        method: 'user.getrecenttracks',
        user: username,
        api_key: apiKey,
        format: 'json',
        limit: '5',
      })

      // the outer timeout bounds this whole fetcher
      const response = await fetch(`https://libre.fm/2.0/?${params.toString()}`, {
        signal,
      })

      if (!response.ok) throw new Error(`Libre.fm API error: ${response.statusText}`)

      const data = await response.json()
      const tracks = data.recenttracks?.track

      if (!tracks?.length) {
        return { track: null }
      }

      // find currently playing track, else fallback to most recent played
      const nowPlayingTrack = tracks.find((t) => t['@attr']?.nowplaying === 'true')
      const trackData = nowPlayingTrack || tracks[0]

      // Libre.fm returns small/medium/large image; grab "large" if available
      const libreImage = trackData.image?.find?.((img) => img.size === 'large')?.['#text'] || ''

      // upgrade artwork via iTunes Search API (high quality, no auth)
      // fall back to Libre.fm image if iTunes has no match
      const /** @type {LastFMTrack} */ track = {
          name: trackData.name,
          artist: trackData.artist['#text'],
          url: trackData.url,
          image: await getArtworkWithFallback(
            trackData.artist['#text'],
            trackData.name,
            libreImage,
          ),
          nowPlaying: trackData['@attr']?.nowplaying === 'true',
          timestamp: trackData.date ? parseInt(trackData.date.uts, 10) : undefined,
        }

      return { track }
    },
  })
}

/**
 * @typedef {import('../types.js').ImoodResponse} ImoodResponse
 */
import { fetchWithCache, throwHttpError } from './fetch.js'

const TTL = 3600000 // 1 hour

/**
 * fetch current mood from imood.com atom feed
 * @returns {Promise<ImoodResponse>}
 */
export async function getMood() {
  return fetchWithCache({
    key: 'imood',
    ttl: TTL,
    timeout: 5000,
    getConfig: () => {
      const username = import.meta.env.IMOOD_USERNAME || process.env.IMOOD_USERNAME
      return username ? { username } : null
    },
    emptyResponse: { mood: null, error: 'Missing imood config' },
    fetcher: async ({ username }, { signal }) => {
      const response = await fetch(`https://www.imood.com/users/${username}.atom`, { signal })
      if (!response.ok) await throwHttpError(response, 'imood')

      const feed = await response.text()

      /**
       * Regex-extract from Atom XML
       * No XML parser, imood's feed is
       * simple enough, [\s\S]*? matches across newlines non-greedily
       */
      const mood = feed.match(/<entry>[\s\S]*?<title>([^<]+)<\/title>/)?.[1]
      const updated = feed.match(/<entry>[\s\S]*?<updated>([^<]+)<\/updated>/)?.[1]
      const content = feed.match(/<entry>[\s\S]*?<content>([^<]*)<\/content>/)?.[1]

      if (!mood) return { mood: null }

      return {
        mood,
        content: content?.trim(),
        updated,
        url: `https://www.imood.com/users/${username}`,
      }
    },
  })
}

/**
 * @typedef {import('../types.js').StatusCafeResponse} StatusCafeResponse
 */
import { fetchWithCache, throwHttpError } from './fetch.js'

const TTL = 300000 // 5 minutes

/** decode HTML entities (&amp;, &#39;, &quot;, &#x27;, dll) */
function decodeHTMLEntities(text) {
  return text
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&#(\d+);/g, (_, code) => String.fromCharCode(parseInt(code, 10)))
    .replace(/&#x([0-9a-fA-F]+);/g, (_, hex) => String.fromCodePoint(parseInt(hex, 16)))
}

/**
 * fetch recent statuses from status.cafe atom feed
 * @returns {Promise<StatusCafeResponse>}
 */
export async function getStatusCafe() {
  return fetchWithCache({
    key: 'statuscafe',
    ttl: TTL,
    timeout: 5000,
    getConfig: () => {
      const username = import.meta.env.STATUSCAFE_USERNAME || process.env.STATUSCAFE_USERNAME
      return username ? { username } : null
    },
    emptyResponse: { statuses: [], error: 'Missing status.cafe config' },
    fetcher: async ({ username }, { signal }) => {
      const response = await fetch(`https://status.cafe/users/${username}.atom`, { signal })
      if (!response.ok) await throwHttpError(response, 'status.cafe')

      const feed = await response.text()
      const entries = feed.match(/<entry>[\s\S]*?<\/entry>/g) || []
      const prefixRe = new RegExp(`^${username}\\s+`, 'i')

      const statuses = entries
        .map((entry) => {
          const rawTitle = entry.match(/<title>([^<]*)<\/title>/)?.[1]?.trim() || ''
          const updated = entry.match(/<updated>([^<]*)<\/updated>/)?.[1]?.trim() || ''
          const uri = entry.match(/<uri>([^<]*)<\/uri>/)?.[1]?.trim() || ''

          if (!rawTitle) return null

          return {
            title: decodeHTMLEntities(rawTitle).replace(prefixRe, '').trim(),
            updated: updated || '',
            uri: uri || '',
          }
        })
        .filter(Boolean)

      return { statuses }
    },
  })
}

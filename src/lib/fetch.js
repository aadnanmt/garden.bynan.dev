/**
 * generic cache fetch with timeout, TTL, and stale cache fallback
 * caller provide its own fetch logic, config getter, and empty response
 *
 * @template T
 * @typedef {Object} FetchOptions
 * @property {string} key - this unique cache key (per endpoint)
 * @property {number} ttl - millisecond to cache success response
 * @property {() => (Record<string, string> | null)} getConfig - get config from env; return null/undefined if missing
 * @property {T} emptyResponse - build response when config is missing
 * @property {(config: Record<string, string>, options: { signal: AbortSignal }) => Promise<T>} fetcher - actual fetch + parse logic (called only on cache miss/expire); the signal aborts when `timeout` elapses
 * @property {number} [timeout=10000] - optional timeout in ms
 */

/** @type {Map<string, { data: unknown, timestamp: number }>} */
const caches = new Map()

/**
 * fetch with caching, timeout, and stale-while-revalidate behavior
 *
 * @template T
 * @param {FetchOptions<T>} options
 * @returns {Promise<T>}
 */
export async function fetchWithCache(options) {
  const { key, ttl, getConfig, emptyResponse, fetcher, timeout = 10000 } = options
  const now = Date.now()

  const cached = caches.get(key)
  if (cached && now - cached.timestamp < ttl) {
    return /** @type {T} */ (cached.data)
  }

  const config = getConfig()
  if (!config) {
    caches.set(key, { data: emptyResponse, timestamp: now })
    return emptyResponse
  }

  try {
    const controller = new AbortController()
    const timeoutId = setTimeout(() => controller.abort(), timeout)

    const data = await fetcher(config, { signal: controller.signal })

    clearTimeout(timeoutId)
    caches.set(key, { data, timestamp: now })
    return data
  } catch (error) {
    // say why: a silent miss reads the same as an empty success, which is why
    // these failures looked random
    console.error(`fetchWithCache: ${key} failed`, error?.cause ?? error)

    // update timestamp to throttle retries, serve stale data if available
    caches.set(key, { data: cached?.data ?? emptyResponse, timestamp: now })
    return /** @type {T} */ (cached?.data ?? emptyResponse)
  }
}

/**
 * throw with real reason on a non-2xx response
 * statusText is empty on HTTP/2 (workers, undici) while the body usually carries
 *  upstream message, so prefer body, then statusText, then nothing
 *
 * @param {Response} response
 * @param {string} service
 * @returns {Promise<never>}
 */
export async function throwHttpError(response, service) {
  let detail = ''
  try {
    const body = await response.text()
    // upstreams (last.fm, wttr.in) send { message: "..." }; XML feeds send plain text
    const parsed = body ? /** @type {{ message?: string }} */ (JSON.parse(body)) : null
    detail = parsed?.message || body.slice(0, 200)
  } catch {
    // body isn't JSON (XML/HTML error page): raw text above is best we have
  }
  throw new Error(
    `${service} HTTP ${response.status}: ${detail || response.statusText || 'no reason'}`,
  )
}

/** clear cache for key (useful for testing/manual refresh)
 * @param {string} key
 */
export function clearCache(key) {
  caches.delete(key)
}

/** to clear all cache */
export function clearAllCaches() {
  caches.clear()
}

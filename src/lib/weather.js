/**
 * @typedef {import('../types.js').WeatherResponse} WeatherResponse
 */
import { fetchWithCache, throwHttpError } from './fetch.js'

const TTL = 1800000 // 30 minute

/**
 * fetch current weather from wttr.in
 * @returns {Promise<WeatherResponse>}
 */
export async function getWeather() {
  return fetchWithCache({
    key: 'weather',
    ttl: TTL,
    timeout: 10000,
    getConfig: () => {
      const location = import.meta.env.WEATHER_LOCATION || process.env.WEATHER_LOCATION
      return location ? { location } : null
    },
    emptyResponse: {
      temp: null,
      condition: null,
      humidity: null,
      feelsLike: null,
    },
    fetcher: async ({ location }, { signal }) => {
      const response = await fetch(`https://wttr.in/${encodeURIComponent(location)}?format=j1`, {
        signal,
      })
      if (!response.ok) await throwHttpError(response, 'wttr.in')

      const data = await response.json()
      const current = data.current_condition?.[0]

      if (!current) {
        return {
          temp: null,
          condition: null,
          humidity: null,
          feelsLike: null,
          error: 'no weather data',
        }
      }

      return {
        temp: current.temp_C ? parseInt(current.temp_C, 10) : null,
        condition: current.weatherDesc?.[0]?.value || null,
        humidity: current.humidity ? parseInt(current.humidity, 10) : null,
        feelsLike: current.FeelsLikeC ? parseInt(current.FeelsLikeC, 10) : null,
      }
    },
  })
}

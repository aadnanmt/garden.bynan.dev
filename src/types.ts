export interface Site {
  NAME: string
  EMAIL: string
  URL: string
  REPO: string
  CDN: string
  NUM_POSTS_ON_HOMEPAGE: number
  NUM_PROJECTS_ON_HOMEPAGE: number
}

export interface Metadata {
  TITLE: string
  DESCRIPTION: string
  INTRO?: string[]
}

export interface Social {
  NAME: string
  HREF: string
  DESCRIPTION: string
  status: 'active' | 'balanced' | 'inactive'
}

export interface ExplorePage {
  name: string
  href: string
  desc: string
  group: 'content' | 'live' | 'identity'
}

export interface PlayingTrack {
  name: string
  artist: string
  url?: string
  image: string | null
  nowPlaying: boolean
  timestamp?: number
}

export interface LastFMTrack {
  name: string
  artist: string
  url: string
  image: string | null
  nowPlaying: boolean
  timestamp?: number
}

export interface NowPlayingResponse {
  track: PlayingTrack | null
  error?: string
}

export interface ImoodResponse {
  mood: string | null
  content?: string
  updated?: string
  url?: string
  error?: string
}

export interface StatusCafeStatus {
  title: string
  updated: string
  uri: string
}

export interface StatusCafeResponse {
  statuses: StatusCafeStatus[]
  error?: string
}

export interface WeatherResponse {
  temp: number | null
  condition: string | null
  humidity: number | null
  feelsLike: number | null
  error?: string
}

/// <reference path="../.astro/types.d.ts" />
/// <reference types="astro/client" />
interface ImportMetaEnv {
  readonly IMOOD_USERNAME: string
  readonly WEATHER_LOCATION: string
  readonly SITE: string
  readonly CF_PAGES: string
  readonly CF_PAGES_COMMIT_SHA: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}

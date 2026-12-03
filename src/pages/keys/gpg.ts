import { getRawKey } from '@data/keys'
import type { APIRoute } from 'astro'

export const GET: APIRoute = () => {
  return new Response(getRawKey('gpg'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  })
}

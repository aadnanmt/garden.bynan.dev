---
title: "Me and Typescript"
description: "This my opinion and experience about Typescript languange."
date: "2026-12-25"
draft: false
tags: ["life", "personal", "programming"]
---

## TL;DR

I need TypeScript type-safety guarantees, but lazy as hell with drama build step and transpilationnn. So, i'm back with JSDoc + `checkJs` gives me peace of mind, much more readable code, andd type safety equivalent to TS `^-^`

## By The Way
I recently rewritten packages for nanoo ecosystems from Typescript to JavaScript.
Youu can see this commit [d2ad8c3](https://github.com/nanoolabs/packages/commit/d2ad8c34ca7ed8fc318fae830d85eff3c125e484). My in view, refactoring isnt just about reduce codebase complexity; it also make codebase easir for me to maintain. Wuhuuu~

I don't hate Typescript! I just choose a more sensible solution for me, YEAHH FOR ME.
Why?? because until now, I development [Nanoo Labs](https://nanoolabs.dev) still alone. Soo, not worth it if I have to stress about bundler, transpilation, compiler, and TypeScript syntax. Tbh, my preference is more towards Javascript than Typescript.

## JSDoc
Commentar JSDoc is valid on all engine JS (browser, V8, Cloudflare Workers, Deno, Node) without type-stripping or transpiler special. It's okay to focus more on JavaScript languange. After all, I still want to improve my understanding in JavaScript.

Yeahh, I know that JSDoc can be dirty for codebase if it's not in manage.
But, it's usualy dirty just commentars/metadata. Execution code under it remain valid, clean, and 100% native. `▘_▘~`

## Show

This Javascript with JSDoc tags :

```javascript
/** @typedef {{ url: string, ttl?: number }} Target */

/** @satisfies {Record<string, Target>} */
const routes = {
  gh: { url: 'https://github.com/nanoolabs', ttl: 3600 },
  cdn: { url: 'https://cdn.nanoolabs.dev' },
}

/** @type {(slug: string) => Response} */
export function resolve(slug) {
  const target = routes[slug]
  if (!target) return new Response('not found', { status: 404 })

  return new Response(null, {
    status: 302,
    headers: {
      Location: target.url,
      'Cache-Control': `public, max-age=${target.ttl ?? 60}`,
    },
  })
}
```

This Javascript code actually still valid to execution:

```javascript

const routes = {
  gh: { url: 'https://github.com/nanoolabs', ttl: 3600 },
  cdn: { url: 'https://cdn.nanoolabs.dev' },
}

export function resolve(slug) {
  const target = routes[slug]
  if (!target) return new Response('not found', { status: 404 })

  return new Response(null, {
    status: 302,
    headers: {
      Location: target.url,
      'Cache-Control': `public, max-age=${target.ttl ?? 60}`,
    },
  })
}
```

> JS code is execute runtime, while JSDoc is ignore completely after runtime because it is only metadata comment for editor/tsc. Other information I got was from [Magic comments - JavaScript | MDN](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Magic_comments) in second paragraph.


## Conclusion
Use TypeScript when complexity of the domain demands it. And use JSDoc when iteration and native runtime speed without build pipeline are top priorities. That simple

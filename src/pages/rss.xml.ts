import { getCollection } from 'astro:content'
import rss from '@astrojs/rss'
import { HOME } from '@consts'
import { getPublishedEntries, sortByDateDesc } from '@lib/content'
import { Marked, type Renderer } from 'marked'

type Context = {
  site: string
}
export async function GET(context: Context) {
  const blog = getPublishedEntries(await getCollection('blog'))
  const projects = getPublishedEntries(await getCollection('projects'))
  const items = sortByDateDesc([...blog, ...projects])
  const md = new Marked({
    renderer: {
      image({ href, title, text }) {
        const src = href.startsWith('/') ? new URL(href, context.site).href : href
        const t = title ? ` title="${title}"` : ''
        return `<img src="${src}" alt="${text}"${t}>`
      },
    } as Partial<Renderer>,
  })
  return rss({
    title: HOME.TITLE,
    description: HOME.DESCRIPTION,
    site: context.site,
    items: items.map((item) => ({
      title: item.data.title,
      description: item.data.description || '',
      pubDate: item.data.date,
      link: `/${item.collection}/${item.slug}/`,
      content: md.parse(item.body) as string,
    })),
  })
}

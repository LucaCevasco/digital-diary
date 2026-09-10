import { headers } from 'next/headers'
import { localize, sortedPosts } from '@/content/posts'
import { getLang } from '@/lib/lang'

const escape = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

export async function GET() {
  const h = await headers()
  // ponytail: base URL from the request — no domain to configure anywhere
  const base = `${h.get('x-forwarded-proto') ?? 'http'}://${h.get('host')}`
  const lang = await getLang()

  const items = sortedPosts.map(post => {
    const { title, excerpt } = localize(post, lang)
    const url = `${base}/blog/${post.slug}`
    return `    <item>
      <title>${escape(title)}</title>
      <link>${url}</link>
      <guid isPermaLink="true">${url}</guid>
      <pubDate>${new Date(post.date).toUTCString()}</pubDate>
      <description>${escape(excerpt)}</description>
    </item>`
  })

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>tlzip</title>
    <link>${base}</link>
    <atom:link href="${base}/feed.xml" rel="self" type="application/rss+xml" />
    <description>luca cevasco — notes on books, history and software.</description>
    <language>${lang}</language>
${items.join('\n')}
  </channel>
</rss>
`

  return new Response(xml, {
    headers: { 'content-type': 'application/rss+xml; charset=utf-8' },
  })
}

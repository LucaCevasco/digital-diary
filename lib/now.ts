// The last film I watched, the book I'm on, and the last book I finished.
//
// RSS is the only public surface either service still offers: Letterboxd's API
// is closed beta and Goodreads stopped issuing keys in 2020. All three feeds are
// public, keyless, and carry structured fields, so no scraping is involved.

const FEEDS = {
  film: 'https://letterboxd.com/thelucazip/rss/',
  reading: 'https://www.goodreads.com/review/list_rss/117481864?shelf=currently-reading',
  // date_read desc, so the newest finished book is the first item
  finished:
    'https://www.goodreads.com/review/list_rss/117481864?shelf=read&sort=date_read&order=d',
}

export type Watching = { title: string; year?: string; rating?: number; url: string }
export type Book = { title: string; author?: string; url: string }

const ENTITIES: Record<string, string> = {
  amp: '&',
  lt: '<',
  gt: '>',
  quot: '"',
  apos: "'",
}

function decode(s: string) {
  return s
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(/&#(\d+);/g, (_, d) => String.fromCharCode(Number(d)))
    .replace(/&(amp|lt|gt|quot|apos);/g, (_, e) => ENTITIES[e])
    .trim()
}

// ponytail: three known feeds, a handful of fields each — a regex beats pulling
// in an XML parser. If the shapes ever stop being this simple, use fast-xml-parser.
function field(item: string, name: string) {
  const m = item.match(new RegExp(`<${name}>([\\s\\S]*?)</${name}>`))
  const value = m && decode(m[1])
  return value || undefined
}

/** The newest entry of a feed, or undefined if it's unreachable. */
async function newest(url: string) {
  try {
    const res = await fetch(url, {
      headers: { 'user-agent': 'tlzip (+https://github.com/LucaCevasco)' },
      signal: AbortSignal.timeout(5000),
      next: { revalidate: 21600 }, // 6h — none of these change faster
    })
    if (!res.ok) return undefined
    return (await res.text()).match(/<item>([\s\S]*?)<\/item>/)?.[1]
  } catch {
    return undefined // a slow or dead feed must never take the page down
  }
}

/** Both Goodreads shelves use the same item shape. */
function book(item?: string): Book | undefined {
  const title = item && field(item, 'title')
  const id = item && field(item, 'book_id')
  if (!title || !id) return undefined
  return {
    title,
    author: field(item, 'author_name'),
    url: `https://www.goodreads.com/book/show/${id}`,
  }
}

export async function getNow(): Promise<{
  watching?: Watching
  reading?: Book
  finished?: Book
}> {
  const [film, reading, finished] = await Promise.all([
    newest(FEEDS.film),
    newest(FEEDS.reading),
    newest(FEEDS.finished),
  ])

  const title = film && field(film, 'letterboxd:filmTitle')
  const url = film && field(film, 'link')
  const rating = film && field(film, 'letterboxd:memberRating')

  return {
    watching:
      title && url
        ? {
            title,
            year: field(film!, 'letterboxd:filmYear'),
            rating: rating ? Number(rating) : undefined,
            url,
          }
        : undefined,
    reading: book(reading),
    finished: book(finished),
  }
}

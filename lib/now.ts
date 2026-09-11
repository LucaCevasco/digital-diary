// The last film I watched and the book I'm on.
//
// RSS is the only public surface either service still offers: Letterboxd's API
// is closed beta and Goodreads stopped issuing keys in 2020. Both feeds are
// public, keyless, and carry structured fields, so no scraping is involved.

const LETTERBOXD = 'https://letterboxd.com/thelucazip/rss/'
const GOODREADS =
  'https://www.goodreads.com/review/list_rss/117481864?shelf=currently-reading'

export type Watching = { title: string; year?: string; rating?: number; url: string }
export type Reading = { title: string; author?: string; url: string }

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

// ponytail: two known feeds, a handful of fields each — a regex beats pulling in
// an XML parser. If a third feed shows up, switch to fast-xml-parser.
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
      next: { revalidate: 21600 }, // 6h — neither of these changes faster
    })
    if (!res.ok) return undefined
    return (await res.text()).match(/<item>([\s\S]*?)<\/item>/)?.[1]
  } catch {
    return undefined // a slow or dead feed must never take the page down
  }
}

export async function getNow(): Promise<{ watching?: Watching; reading?: Reading }> {
  const [film, book] = await Promise.all([newest(LETTERBOXD), newest(GOODREADS)])

  const filmTitle = film && field(film, 'letterboxd:filmTitle')
  const filmUrl = film && field(film, 'link')
  const rating = film && field(film, 'letterboxd:memberRating')

  const bookTitle = book && field(book, 'title')
  const bookId = book && field(book, 'book_id')

  return {
    watching:
      filmTitle && filmUrl
        ? {
            title: filmTitle,
            year: field(film!, 'letterboxd:filmYear'),
            rating: rating ? Number(rating) : undefined,
            url: filmUrl,
          }
        : undefined,
    reading:
      bookTitle && bookId
        ? {
            title: bookTitle,
            author: field(book!, 'author_name'),
            url: `https://www.goodreads.com/book/show/${bookId}`,
          }
        : undefined,
  }
}

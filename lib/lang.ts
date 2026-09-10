import { cookies, headers } from 'next/headers'
import { isLang, LANG_COOKIE, type Lang } from './i18n'

/** Reader's language: their choice if they made one, else a guess. */
export async function getLang(): Promise<Lang> {
  const chosen = (await cookies()).get(LANG_COOKIE)?.value
  if (isLang(chosen)) return chosen
  // ponytail: one prefix check instead of full Accept-Language negotiation —
  // it only matters until the reader touches the toggle.
  const accept = (await headers()).get('accept-language')?.toLowerCase() ?? ''
  return accept.startsWith('es') ? 'es' : 'en'
}

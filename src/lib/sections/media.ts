/**
 * Centralized Media Utilities for the Section System
 *
 * This is the single source of truth for resolving media URLs from Strapi.
 * All other places should eventually delegate to these functions.
 */

const STRAPI_URL = () =>
  (typeof process !== 'undefined' && (process.env.PUBLIC_STRAPI_URL || process.env.STRAPI_URL)) ||
  import.meta.env.PUBLIC_STRAPI_URL || import.meta.env.STRAPI_URL || ''

export function toAbsoluteMediaUrl(url?: string): string | undefined {
  if (!url) return undefined
  if (url.startsWith('http://') || url.startsWith('https://')) return url
  const base = STRAPI_URL()
  if (!base) return url
  return `${base.replace(/\/$/, '')}${url}`
}

/**
 * Resolves a media object (from Strapi) into a usable URL.
 * Extremely defensive — handles v4 and v5 response shapes.
 */
export function getMediaUrl(media: any): string | undefined {
  if (!media) return undefined

  if (Array.isArray(media)) {
    return getMediaUrl(media[0])
  }

  if (Array.isArray(media?.data)) {
    return getMediaUrl(media.data[0])
  }

  const candidate =
    media?.url ??
    media?.data?.attributes?.url ??
    media?.data?.url ??
    media?.formats?.large?.url ??
    media?.formats?.medium?.url ??
    media?.formats?.small?.url ??
    media?.formats?.thumbnail?.url ??
    media?.attributes?.url

  return toAbsoluteMediaUrl(candidate)
}

/**
 * Normalizes an array of media items (used in multimedia fields, carruseles, etc.)
 */
export function getMediaArray(mediaArrayRaw: any): Array<{ url: string; isVideo: boolean }> {
  if (!mediaArrayRaw) return []

  const arr = Array.isArray(mediaArrayRaw)
    ? mediaArrayRaw
    : Array.isArray(mediaArrayRaw?.data)
      ? mediaArrayRaw.data
      : [mediaArrayRaw]

  return arr
    .map((item: any) => {
      const url = getMediaUrl(item)
      if (!url) return null

      const mime =
        item?.mime ??
        item?.data?.attributes?.mime ??
        item?.attributes?.mime ??
        ''

      return {
        url,
        isVideo: mime.startsWith('video/') || (url ? /\.(mp4|webm|mov|ogv|m4v|avi)$/i.test(url) : false),
      }
    })
    .filter((x): x is { url: string; isVideo: boolean } => x !== null)
}

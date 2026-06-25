import type { GridTarjetasNormalizado, InstalacionNavItem, NivelAcademicoNavItem, QuienesSomosNavItem, SeccionNormalizada } from '../types/strapi'

/**
 * Lee variables de entorno de forma segura. En Astro+Vite, `import.meta.env`
 * es reemplazado estáticamente solo cuando se accede directamente. Por eso
 * usamos una función getter con pattern de acceso directo.
 */
function getStrapiUrl(): string | undefined {
  const fromProcess =
    typeof process !== 'undefined'
      ? process.env.STRAPI_URL || process.env.PUBLIC_STRAPI_URL
      : undefined
  return (
    fromProcess ||
    (import.meta.env.STRAPI_URL as string | undefined) ||
    (import.meta.env.PUBLIC_STRAPI_URL as string | undefined)
  )
}

function getStrapiToken(): string | undefined {
  return import.meta.env.STRAPI_API_TOKEN as string | undefined
}

export async function fetchStrapi(endpoint: string): Promise<any> {
  const strapiUrl = getStrapiUrl()
  const strapiToken = getStrapiToken()

  if (!strapiUrl) {
    console.warn('[Strapi] STRAPI_URL no está definido')
    return {}
  }

  const url = `${strapiUrl.replace(/\/$/, '')}${endpoint}`
  try {
    const response = await fetch(url, {
      headers: strapiToken
        ? { Authorization: `Bearer ${strapiToken}` }
        : undefined,
    })
    if (response.ok) {
      const payload = await response.json()
      return payload?.data?.attributes ?? payload?.data ?? {}
    }
    console.warn(`[Strapi] HTTP ${response.status} en ${url}`)
  } catch (err) {
    console.error(`[Strapi] Error en fetch ${url}:`, err)
  }
  return {}
}

export async function fetchStrapiCollection(endpoint: string): Promise<any[]> {
  const strapiUrl = getStrapiUrl()
  const strapiToken = getStrapiToken()

  if (!strapiUrl) {
    console.warn('[Strapi] STRAPI_URL no está definido')
    return []
  }

  const url = `${strapiUrl.replace(/\/$/, '')}${endpoint}`
  try {
    const response = await fetch(url, {
      headers: strapiToken
        ? { Authorization: `Bearer ${strapiToken}` }
        : undefined,
    })
    if (response.ok) {
      const payload = await response.json()
      const data = payload?.data
      if (Array.isArray(data)) {
        return data.map((item: any) => item?.attributes ?? item)
      }
      console.warn(`[Strapi] data no es array (${typeof data}) en ${url}`)
      return []
    }
    console.warn(`[Strapi] HTTP ${response.status} en ${url}`)
  } catch (err) {
    console.error(`[Strapi] Error en fetch ${url}:`, err)
  }
  return []
}

export function normalizeStrapiData(data: any): any {
  if (!data) return []
  if (Array.isArray(data)) {
    return data.map((item: any) => item?.attributes ?? item)
  }
  return data
}

export function toAbsoluteMediaUrl(url?: string): string | undefined {
  const publicStrapiUrl =
    (typeof process !== 'undefined' && (process.env.PUBLIC_STRAPI_URL || process.env.STRAPI_URL)) ||
    (import.meta.env.PUBLIC_STRAPI_URL as string | undefined) ||
    getStrapiUrl()
  if (!url) return undefined
  if (url.startsWith('http://') || url.startsWith('https://')) return url
  if (!publicStrapiUrl) return url
  return `${publicStrapiUrl.replace(/\/$/, '')}${url}`
}

export function getMediaUrl(media: any): string | undefined {
  const candidate =
    media?.url ??
    media?.data?.attributes?.url ??
    media?.data?.url ??
    media?.formats?.large?.url ??
    media?.formats?.medium?.url ??
    media?.formats?.small?.url ??
    media?.formats?.thumbnail?.url
  return toAbsoluteMediaUrl(candidate)
}

// Re-export the new professional media utilities
export { getMediaUrl as resolveMediaUrl, toAbsoluteMediaUrl as resolveAbsoluteMediaUrl } from './sections/media'

import { normalizeSection as newNormalizeSection, normalizeSections as newNormalizeSections } from './sections'

/**
 * @deprecated Use `normalizeSections` from `src/lib/sections/registry` instead.
 */
export function normalizeSeccion(raw: any): SeccionNormalizada | null {
  return newNormalizeSection(raw) as any
}

/**
 * @deprecated Use `normalizeSections` from `src/lib/sections/registry` instead.
 */
export function normalizeSecciones(rawSecciones: any[]): SeccionNormalizada[] {
  return newNormalizeSections(rawSecciones) as any
}

/**
 * Fetch ligero solo de titulo y slug para el navbar
 */
export async function fetchQuienesSomosNavItems(): Promise<QuienesSomosNavItem[]> {
  const strapiUrl = getStrapiUrl()
  const strapiToken = getStrapiToken()

  if (!strapiUrl) {
    console.warn('[Strapi] STRAPI_URL no está definido')
    return []
  }

  const url = `${strapiUrl.replace(/\/$/, '')}/api/quienes-somos-paginas?fields[0]=titulo&fields[1]=slug`

  try {
    const response = await fetch(url, {
      headers: strapiToken
        ? { Authorization: `Bearer ${strapiToken}` }
        : undefined,
    })
    if (!response.ok) {
      console.warn(`[Strapi] HTTP ${response.status} en ${url}`)
      return []
    }
    const payload = await response.json()
    const data = payload?.data
    if (!Array.isArray(data)) return []
    return data.map((item: any) => {
      const attrs = item?.attributes ?? item
      return { titulo: attrs.titulo ?? '', slug: attrs.slug ?? '' }
    })
  } catch (err) {
    console.error(`[Strapi] Error en fetch ${url}:`, err)
    return []
  }
}

/**
 * Fetch ligero de titulo y slug para el navbar de Niveles Academicos.
 */
export async function fetchNivelesAcademicosNavItems(): Promise<NivelAcademicoNavItem[]> {
  const strapiUrl = getStrapiUrl()
  const strapiToken = getStrapiToken()

  if (!strapiUrl) {
    console.warn('[Strapi] STRAPI_URL no está definido')
    return []
  }

  const url = `${strapiUrl.replace(/\/$/, '')}/api/niveles-academicos-paginas?fields[0]=titulo&fields[1]=slug`

  try {
    const response = await fetch(url, {
      headers: strapiToken
        ? { Authorization: `Bearer ${strapiToken}` }
        : undefined,
    })
    if (!response.ok) {
      console.warn(`[Strapi] HTTP ${response.status} en ${url}`)
      return []
    }
    const payload = await response.json()
    const data = payload?.data
    if (!Array.isArray(data)) return []
    return data.map((item: any) => {
      const attrs = item?.attributes ?? item
      return { titulo: attrs.titulo ?? '', slug: attrs.slug ?? '' }
    })
  } catch (err) {
    console.error(`[Strapi] Error en fetch ${url}:`, err)
    return []
  }
}

/**
 * Fetch ligero de titulo y nivelacademico para el navbar de Nuestros Docentes.
 */
export async function fetchDocentesNavItems(): Promise<NivelAcademicoNavItem[]> {
  const strapiUrl = getStrapiUrl()
  const strapiToken = getStrapiToken()

  if (!strapiUrl) {
    console.warn('[Strapi] STRAPI_URL no está definido')
    return []
  }

  const url = `${strapiUrl.replace(/\/$/, '')}/api/docentes-paginas?fields[0]=titulo&fields[1]=nivelacademico`

  try {
    const response = await fetch(url, {
      headers: strapiToken
        ? { Authorization: `Bearer ${strapiToken}` }
        : undefined,
    })
    if (!response.ok) {
      console.warn(`[Strapi] HTTP ${response.status} en ${url}`)
      return []
    }
    const payload = await response.json()
    const data = payload?.data
    if (!Array.isArray(data)) return []
    return data.map((item: any) => {
      const attrs = item?.attributes ?? item
      return { titulo: attrs.titulo ?? '', slug: attrs.nivelacademico ?? '' }
    })
  } catch (err) {
    console.error(`[Strapi] Error en fetch ${url}:`, err)
    return []
  }
}

/**
 * Fetch ligero de titulo y slug para el navbar de Instalaciones.
 */
export async function fetchInstalacionesNavItems(): Promise<InstalacionNavItem[]> {
  const strapiUrl = getStrapiUrl()
  const strapiToken = getStrapiToken()

  if (!strapiUrl) {
    console.warn('[Strapi] STRAPI_URL no está definido')
    return []
  }

  const url = `${strapiUrl.replace(/\/$/, '')}/api/instalaciones?fields[0]=titulo&fields[1]=slug&sort[0]=titulo:asc`

  try {
    const response = await fetch(url, {
      headers: strapiToken
        ? { Authorization: `Bearer ${strapiToken}` }
        : undefined,
    })
    if (!response.ok) {
      console.warn(`[Strapi] HTTP ${response.status} en ${url}`)
      return []
    }
    const payload = await response.json()
    const data = payload?.data
    if (!Array.isArray(data)) return []
    return data.map((item: any) => {
      const attrs = item?.attributes ?? item
      return { titulo: attrs.titulo ?? '', slug: attrs.slug ?? '' }
    }).filter((item: InstalacionNavItem) => item.titulo && item.slug)
  } catch (err) {
    console.error(`[Strapi] Error en fetch ${url}:`, err)
    return []
  }
}

/**
 * Convierte el color que viene de Strapi (color_fondo_banner) en una versión
 * suave pero que MANTIENE DIFERENCIAS entre páginas.
 *
 * Regla: cada página debe seguir viéndose con su propia identidad de color,
 * pero nunca con colores saturados/agresivos.
 */
export function softenBannerColor(color: string): string {
  if (!color) return '#f4ede6'

  let hex = color.trim()
  if (!hex.startsWith('#')) hex = `#${hex}`
  if (hex.length === 4) {
    hex = `#${hex[1]}${hex[1]}${hex[2]}${hex[2]}${hex[3]}${hex[3]}`
  }

  const match = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex)
  if (!match) return '#f4ede6'

  let r = parseInt(match[1], 16) / 255
  let g = parseInt(match[2], 16) / 255
  let b = parseInt(match[3], 16) / 255

  const max = Math.max(r, g, b)
  const min = Math.min(r, g, b)
  let h = 0
  let s = 0
  const l = (max + min) / 2

  if (max !== min) {
    const d = max - min
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min)
    switch (max) {
      case r: h = (g - b) / d + (g < b ? 6 : 0); break
      case g: h = (b - r) / d + 2; break
      case b: h = (r - g) / d + 4; break
    }
    h /= 6
  }

  // === TRANSFORMACIÓN MEJORADA (preserva identidad de cada color) ===
  // Reducimos saturación de forma proporcional (no la matamos a todos igual)
  s = Math.min(s * 0.48, 0.29)

  // Levantamos la luminosidad de forma inteligente:
  // - Colores muy oscuros → los subimos más
  // - Colores medios → los subimos moderadamente
  // - Esto hace que un rojo quede diferente de un azul, etc.
  let newL: number
  if (l < 0.32) {
    newL = 0.63 + (l * 0.28)
  } else if (l < 0.52) {
    newL = 0.66 + (l * 0.15)
  } else {
    newL = Math.min(0.77, l * 0.85 + 0.16)
  }
  newL = Math.max(0.60, Math.min(newL, 0.78))

  // Convertir HSL de vuelta a RGB
  const hue2rgb = (p: number, q: number, t: number): number => {
    if (t < 0) t += 1
    if (t > 1) t -= 1
    if (t < 1 / 6) return p + (q - p) * 6 * t
    if (t < 1 / 2) return q
    if (t < 2 / 3) return p + (q - p) * (2 / 3 - t) * 6
    return p
  }

  const q = newL < 0.5 ? newL * (1 + s) : newL + s - newL * s
  const p = 2 * newL - q

  const to255 = (val: number) => Math.round(val * 255)
  const nr = to255(hue2rgb(p, q, h + 1 / 3))
  const ng = to255(hue2rgb(p, q, h))
  const nb = to255(hue2rgb(p, q, h - 1 / 3))

  return `#${nr.toString(16).padStart(2, '0')}${ng.toString(16).padStart(2, '0')}${nb.toString(16).padStart(2, '0')}`
}

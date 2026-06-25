/**
 * Section Registry
 *
 * This is the single source of truth for which Strapi dynamic zone components
 * are supported and how they should be normalized + rendered.
 *
 * To add a new block:
 *   1. Add its Normalized type in ./types.ts
 *   2. Create a normalizer function (or inline it here for simple cases)
 *   3. Register it below
 */

import type { NormalizedSection } from './types'
import { getMediaArray, getMediaUrl } from './media'

// ============================================
// Normalizers (convert raw Strapi data → clean shape)
// ============================================

function normalizeEncabezado(raw: any): NormalizedSection {
  const attrs = raw?.attributes ?? raw
  if (attrs.__component === 'shared.encabezado-seccion' && typeof attrs.mostrarLinea === 'boolean') {
    return attrs
  }
  return {
    __component: 'shared.encabezado-seccion',
    titulo: attrs.titulo ?? '',
    mostrarLinea: attrs.mostrar_linea ?? attrs.mostrarLinea ?? true,
    alineacion: (attrs.alineacion as 'izquierda' | 'centrado') ?? 'centrado',
  }
}

function normalizeSeccionPersonalizada(raw: any): NormalizedSection {
  const attrs = raw?.attributes ?? raw
  const multimedia = attrs.multimedia ? getMediaArray(attrs.multimedia) : []
  const imagen = typeof attrs.imagen === 'string' ? attrs.imagen : multimedia[0]?.url

  return {
    __component: 'inicio.seccion-personalizada',
    titulo: attrs.titulo ?? '',
    descripcion: attrs.descripcion ?? '',
    imagen: imagen,
    tipoDiseno: attrs.tipoDiseno ?? attrs.tipo_diseno ?? 'enfoque_lateral',
    isVideo: attrs.isVideo ?? multimedia[0]?.isVideo ?? false,
    multimedia: multimedia.length > 0 ? multimedia : (attrs.multimedia ?? []),
  }
}

function normalizeBloqueIdentidad(raw: any): NormalizedSection {
  const attrs = raw?.attributes ?? raw
  const multimedia = getMediaArray(attrs.multimedia)
  const mediaObj = attrs.imagen ?? attrs.multimedia
  const mediaUrl = typeof mediaObj === 'string' ? mediaObj : getMediaUrl(mediaObj) ?? multimedia[0]?.url
  let isVideo = attrs.isVideo ?? false
  if (multimedia[0]) {
    isVideo = multimedia[0].isVideo
  } else if (typeof mediaObj !== 'string' && mediaObj) {
    const mime = mediaObj?.mime ?? mediaObj?.data?.attributes?.mime ?? mediaObj?.attributes?.mime ?? ''
    isVideo = mime.startsWith('video/') || (mediaUrl ? /\.(mp4|webm|mov|ogv|m4v|avi)$/i.test(mediaUrl) : false)
  }

  return {
    __component: 'inicio.bloque-identidad',
    titulo: attrs.titulo ?? '',
    descripcion: attrs.descripcion ?? '',
    imagen: mediaUrl,
    tipoDiseno: 'bloque_identidad',
    isVideo,
  }
}

function normalizeGridTarjetas(raw: any): NormalizedSection {
  const attrs = raw?.attributes ?? raw
  const tarjetasRaw = attrs.tarjetas ?? []

  return {
    __component: 'shared.grid-tarjetas',
    titulo_seccion: attrs.titulo_seccion,
    variante_diseno: (attrs.variante_diseno as any) ?? 'con-icono',
    tarjetas: tarjetasRaw.map((t: any) => {
      const tData = t?.attributes ?? t
      const mediaItems = getMediaArray(tData.imagen ?? tData.multimedia ?? tData.media)
      const mediaUrl = typeof tData.imagen === 'string'
        ? tData.imagen
        : getMediaUrl(tData.imagen ?? tData.multimedia ?? tData.media) ?? mediaItems[0]?.url
      let isVideo = tData.isVideo ?? mediaItems[0]?.isVideo ?? false
      if (!mediaItems[0] && typeof tData.imagen !== 'string' && tData.imagen) {
        const mime = tData.imagen?.mime ?? tData.imagen?.data?.attributes?.mime ?? tData.imagen?.attributes?.mime ?? ''
        isVideo = mime.startsWith('video/') || (mediaUrl ? /\.(mp4|webm|mov|ogv|m4v|avi)$/i.test(mediaUrl) : false)
      }
      return {
        identificador: tData.identificador ?? '',
        titulo: tData.titulo ?? '',
        descripcion: tData.descripcion ?? '',
        imagen: mediaUrl,
        isVideo,
      }
    }),
  }
}

function normalizeInformacionCentrada(raw: any): NormalizedSection {
  const attrs = raw?.attributes ?? raw
  return {
    __component: 'shared.informacion_centrada',
    titulo: attrs.titulo,
    descripcion: attrs.descripcion,
  }
}

function normalizeLista(raw: any): NormalizedSection {
  const attrs = raw?.attributes ?? raw
  if (attrs.__component === 'shared.lista' && Array.isArray(attrs.items) && (attrs.items.length === 0 || typeof attrs.items[0].icono === 'string' || attrs.items[0].icono === undefined)) {
    return attrs
  }
  const itemsRaw = attrs.items ?? []

  return {
    __component: 'shared.lista',
    titulo_seccion: attrs.titulo_seccion,
    subtitulo_seccion: attrs.subtitulo_seccion,
    items: itemsRaw.map((it: any) => {
      const i = it?.attributes ?? it
      return {
        titulo: i.titulo ?? '',
        descripcion: i.descripcion ?? '',
        icono: typeof i.icono === 'string' ? i.icono : getMediaUrl(i.icono),
        color_borde: i.color_borde ?? i.colorBorde,
      }
    }),
  }
}

function normalizeItems(raw: any): NormalizedSection {
  const attrs = raw?.attributes ?? raw
  return {
    __component: 'shared.items',
    titulo: attrs.titulo ?? '',
    descripcion: attrs.descripcion ?? '',
    color_borde: attrs.color_borde ?? attrs.colorBorde,
  }
}

function normalizeTextoCentrado(raw: any): NormalizedSection {
  const attrs = raw?.attributes ?? raw
  return {
    __component: 'shared.texto-centrado',
    titulo: attrs.titulo,
    contenido: attrs.contenido,
  }
}

function normalizeGridObjetivos(raw: any): NormalizedSection {
  const attrs = raw?.attributes ?? raw
  const objetivosRaw = attrs.objetivos ?? []

  return {
    __component: 'shared.grid-objetivos',
    titulo_seccion: attrs.titulo_seccion,
    objetivos: objetivosRaw.map((o: any) => {
      const obj = o?.attributes ?? o
      return {
        identificador: obj.identificador ?? obj.icono ?? '',
        titulo: obj.titulo ?? '',
        descripcion: obj.descripcion ?? '',
      }
    }),
  }
}

function normalizeMinititulo(raw: any): NormalizedSection {
  const attrs = raw?.attributes ?? raw
  return {
    __component: 'shared.minititulo',
    titulo: attrs.titulo ?? '',
    alineacion: (attrs.alineacion as 'izquierda' | 'centrado') ?? 'centrado',
  }
}

// ============================================
// Registry
// ============================================

type NormalizerFn = (raw: any) => NormalizedSection | null

interface SectionRegistration {
  normalizer: NormalizerFn
  // We can later add: component: React.ComponentType, etc.
}

const registry = new Map<string, SectionRegistration>()

function register(aliases: string[], normalizer: NormalizerFn) {
  aliases.forEach(alias => {
    registry.set(alias, { normalizer })
  })
}

// Register all supported components (with all common name variations)
register(
  [
    'shared.encabezado-seccion',
    'shared.encabezado_seccion',
    'inicio.shared-encabezado-seccion',
    'inicio.encabezado-seccion',
    'inicio.encabezado_seccion',
    'inicio.encabezado-section',
    'inicio.encabezado_section',
    'encabezado-seccion',
    'encabezado_seccion',
    'encabezado-section',
    'encabezado_section',
  ],
  normalizeEncabezado
)

register(
  [
    'inicio.seccion-personalizada',
    'inicio.seccion_personalizada',
    'shared.seccion-personalizada',
    'shared.seccion_personalizada',
    'seccion_personalizada',
    'seccion-personalizada',
  ],
  normalizeSeccionPersonalizada
)

register(
  [
    'inicio.bloque-identidad',
    'inicio.bloque_identidad',
    'shared.bloque-identidad',
    'shared.bloque_identidad',
    'bloque_identidad',
    'bloque-identidad',
  ],
  normalizeBloqueIdentidad
)

register(
  [
    'shared.grid-tarjetas',
    'shared.grid_tarjetas',
    'inicio.grid-tarjetas',
    'inicio.grid_tarjetas',
    'grid_tarjetas',
    'grid-tarjetas',
  ],
  normalizeGridTarjetas
)

register(
  [
    'shared.informacion_centrada',
    'shared.informacion-centrada',
    'inicio.informacion_centrada',
    'inicio.informacion-centrada',
    'informacion_centrada',
    'informacion-centrada',
  ],
  normalizeInformacionCentrada
)

register(
  ['shared.lista', 'shared.list', 'inicio.lista', 'inicio.list', 'lista', 'list'],
  normalizeLista
)

register(
  ['shared.items', 'inicio.items', 'items'],
  normalizeItems
)

register(
  [
    'shared.texto-centrado',
    'shared.texto_centrado',
    'inicio.texto-centrado',
    'inicio.texto_centrado',
    'texto_centrado',
    'texto-centrado',
  ],
  normalizeTextoCentrado
)

register(
  [
    'shared.grid-objetivos',
    'shared.grid_objetivos',
    'inicio.grid-objetivos',
    'inicio.grid_objetivos',
    'grid_objetivos',
    'grid-objetivos',
  ],
  normalizeGridObjetivos
)

register(
  ['shared.minititulo', 'inicio.minititulo', 'minititulo'],
  normalizeMinititulo
)

// ============================================
// Public API
// ============================================

/**
 * Normalizes a single raw section from Strapi using the registry.
 * Returns null if the component is not supported.
 */
export function normalizeSection(raw: any): NormalizedSection | null {
  const component: string = raw?.__component ?? raw?.attributes?.__component ?? ''
  if (!component) return null

  const registration = registry.get(component)
  if (!registration) {
    console.warn(`[Sections] Componente no registrado: "${component}"`)
    return null
  }

  try {
    return registration.normalizer(raw)
  } catch (err) {
    console.error(`[Sections] Error normalizando "${component}":`, err)
    return null
  }
}

/**
 * Normalizes an array of sections from a Strapi Dynamic Zone.
 */
export function normalizeSections(rawSections: any[]): NormalizedSection[] {
  if (!Array.isArray(rawSections)) return []
  return rawSections
    .map(normalizeSection)
    .filter((s): s is NormalizedSection => s !== null)
}

/**
 * Returns true if the component is supported by the registry.
 */
export function isSupportedComponent(component: string): boolean {
  return registry.has(component)
}

/**
 * For debugging / future admin UI
 */
export function getRegisteredComponents(): string[] {
  return Array.from(registry.keys())
}

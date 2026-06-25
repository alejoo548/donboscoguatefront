/**
 * Global Data Helpers
 *
 * Common processing for data coming from /api/global
 * This reduces duplication across pages.
 */

import { getMediaUrl } from './media'

export interface ProcessedGlobalData {
  links: Array<{ label?: string; url: string }>
  socialLinks: Array<{ name: string; url: string }>
  contact: {
    phone?: string
    email?: string
    address?: string
  }
  logo?: string
  footerDescription?: string
}

export function processGlobalData(globalData: any): ProcessedGlobalData {
  const norm = (arr: any) => {
    if (!arr) return []
    if (!Array.isArray(arr)) return arr
    return arr.map((i: any) => i?.attributes ?? i)
  }

  const linksRaw = norm(
    globalData?.links_extras ??
      globalData?.enlaces_ver_mas ??
      globalData?.links ??
      []
  )

  const links = Array.isArray(linksRaw)
    ? linksRaw
        .map((item: any) => ({
          label: item?.label ?? item?.texto ?? item?.link ?? item?.url,
          url: item?.link ?? item?.url,
        }))
        .filter((item: { url?: string }) => Boolean(item.url))
    : []

  const socialLinksRaw = norm(globalData?.redes_sociales ?? globalData?.redes ?? [])

  const socialLinks = socialLinksRaw
    .map((item: any) => ({
      name: item?.tipo_de_red ?? item?.tipo_red ?? '',
      url:
        item?.link_la_red ??
        item?.link_de_la_red ??
        item?.link ??
        item?.url ??
        '',
    }))
    .filter((item: { name: string; url: string }) => Boolean(item.url))

  const contacto = globalData?.contacto || {}

  return {
    links,
    socialLinks,
    contact: {
      phone: contacto?.numero_telefonico ?? contacto?.telefono ?? globalData?.telefono,
      email: contacto?.correo ?? globalData?.correo,
      address: contacto?.calle_del_colegio ?? contacto?.direccion ?? globalData?.direccion,
    },
    logo: getMediaUrl(globalData?.logo_carcha ?? globalData?.logo_header),
    footerDescription: globalData?.descripcion_footer,
  }
}

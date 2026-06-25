/**
 * Section Service
 *
 * High-level, resilient API for working with Strapi Dynamic Zones.
 * This is the recommended layer for pages to use.
 */

import { fetchStrapiCollection } from '../strapi'
import { normalizeSections } from './registry'
import type { NormalizedSection } from './types'

export interface FetchSectionsOptions {
  /** Additional populate string to append */
  extraPopulate?: string
  /** Whether to throw on error (default: false, returns empty array) */
  throwOnError?: boolean
}

/**
 * Fetches a collection that contains a `secciones` dynamic zone and returns
 * normalized sections in a resilient way.
 */
export async function fetchNormalizedSections(
  endpoint: string,
  options: FetchSectionsOptions = {}
): Promise<NormalizedSection[]> {
  const { extraPopulate = '', throwOnError = false } = options

  const populate = `populate[secciones][populate]=*&populate[banner][populate]=*${extraPopulate ? '&' + extraPopulate : ''}`

  try {
    const items = await fetchStrapiCollection(`${endpoint}?${populate}`)

    if (!Array.isArray(items) || items.length === 0) {
      return []
    }

    // We assume the first item or we return sections from the first matching document
    // Most pages use [slug] so they filter after.
    const first = items[0]
    const rawSections = first?.secciones ?? []

    return normalizeSections(rawSections)
  } catch (error) {
    console.error(`[SectionService] Error fetching sections from ${endpoint}:`, error)

    if (throwOnError) {
      throw error
    }
    return []
  }
}

/**
 * Safely normalizes raw sections coming from anywhere (useful for homepage, etc.)
 */
export function safeNormalizeSections(raw: any): NormalizedSection[] {
  try {
    if (!raw || !Array.isArray(raw)) return []
    return normalizeSections(raw)
  } catch (error) {
    console.error('[SectionService] Error during safe normalization:', error)
    return []
  }
}

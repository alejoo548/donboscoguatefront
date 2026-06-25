/**
 * Professional Section System - Public API
 *
 * This is the recommended way to work with dynamic sections from Strapi.
 *
 * Usage example:
 *   import { normalizeSections, getMediaUrl } from '@/lib/sections'
 */

export * from './types'
export * from './registry'
export * from './media'
export * from './service'
export * from './global'

// Re-export the main normalizer with a clearer name for convenience
export { normalizeSections as normalizeDynamicSections } from './registry'

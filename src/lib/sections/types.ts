/**
 * Professional Section System for Don Bosco Carchá
 *
 * This file defines the contract between Strapi Dynamic Zones and React components.
 * Adding a new block type only requires:
 *   1. Adding the normalizer here or in normalizers/
 *   2. Registering it in registry.ts
 *   3. (Optional) Creating a dedicated section component
 */

export type Alignment = 'izquierda' | 'centrado'

export interface BaseSection {
  __component: string
  id?: string | number
}

export interface EncabezadoSection extends BaseSection {
  __component: 'shared.encabezado-seccion' | 'inicio.shared-encabezado-seccion' | 'encabezado-seccion'
  titulo: string
  mostrarLinea: boolean
  alineacion: Alignment
}

export interface SeccionPersonalizadaSection extends BaseSection {
  __component: 'inicio.seccion-personalizada' | 'inicio.bloque-identidad' | 'seccion_personalizada' | 'seccion-personalizada'
  titulo: string
  descripcion: string
  imagen?: string
  tipoDiseno: string
  isVideo: boolean
  multimedia?: Array<{ url: string; isVideo: boolean }>
}

export interface GridTarjetasSection extends BaseSection {
  __component: 'shared.grid-tarjetas' | 'grid_tarjetas' | 'grid-tarjetas'
  titulo_seccion?: string
  variante_diseno: 'con-icono' | 'con-numero' | 'con-imagen'
  tarjetas: Array<{
    identificador: string
    titulo: string
    descripcion: string
    imagen?: string
    isVideo?: boolean
  }>
}

export interface InformacionCentradaSection extends BaseSection {
  __component: 'shared.informacion_centrada' | 'shared.informacion-centrada' | 'informacion_centrada' | 'informacion-centrada'
  titulo?: string
  descripcion?: string
}

export interface ListaSection extends BaseSection {
  __component: 'shared.lista' | 'shared.list' | 'lista' | 'list'
  titulo_seccion?: string
  subtitulo_seccion?: string
  items: Array<{
    titulo: string
    descripcion: string
    icono?: string
  }>
}

export interface ItemsSection extends BaseSection {
  __component: 'shared.items' | 'items'
  titulo: string
  descripcion: string
  color_borde?: string
}

export interface TextoCentradoSection extends BaseSection {
  __component: 'shared.texto-centrado' | 'texto_centrado' | 'texto-centrado'
  titulo?: string
  contenido?: string
}

export interface GridObjetivosSection extends BaseSection {
  __component: 'shared.grid-objetivos' | 'grid_objetivos' | 'grid-objetivos'
  titulo_seccion?: string
  objetivos: Array<{
    identificador: string
    titulo: string
    descripcion: string
  }>
}

export interface MinitituloSection extends BaseSection {
  __component: 'shared.minititulo' | 'minititulo'
  titulo: string
  alineacion: Alignment
}

export type NormalizedSection =
  | EncabezadoSection
  | SeccionPersonalizadaSection
  | GridTarjetasSection
  | InformacionCentradaSection
  | ListaSection
  | ItemsSection
  | TextoCentradoSection
  | GridObjetivosSection
  | MinitituloSection

export interface UnknownSection extends BaseSection {
  __component: string
  rawData?: any
}

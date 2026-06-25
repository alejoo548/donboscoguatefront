export interface TarjetaProcesada {
  identificador: string
  titulo: string
  descripcion: string
  imagen: string | undefined
  isVideo?: boolean
}

export interface GridTarjetasNormalizado {
  __component: 'shared.grid-tarjetas'
  titulo_seccion?: string
  variante_diseno: 'con-icono' | 'con-numero' | 'con-imagen'
  tarjetas: TarjetaProcesada[]
}

export interface TextoCentradoNormalizado {
  __component: 'shared.texto-centrado'
  titulo?: string
  contenido?: string
}

export interface GridObjetivosNormalizado {
  __component: 'shared.grid-objetivos'
  titulo_seccion?: string
  objetivos: TarjetaProcesada[]
}

export interface InformacionCentradaNormalizado {
  __component: 'shared.informacion_centrada'
  titulo?: string
  descripcion?: string
}

export interface ListaObjetivosNormalizado {
  __component: 'shared.lista'
  titulo_seccion?: string
  subtitulo_seccion?: string
  items: Array<{
    titulo: string
    descripcion: string
    icono: string | undefined
  }>
}

export interface EncabezadoSeccionNormalizado {
  __component: 'shared.encabezado-seccion' | 'inicio.shared-encabezado-seccion'
  titulo: string
  descripcion: string
  imagen?: string
  tipoDiseno: string
  isVideo: boolean
  mostrarLinea: boolean
  alineacion: 'izquierda' | 'centrado'
}

export interface SeccionPersonalizadaNormalizado {
  __component: 'inicio.seccion-personalizada' | 'inicio.bloque-identidad'
  titulo: string
  descripcion: string
  imagen?: string
  tipoDiseno: string
  isVideo: boolean
  mostrarLinea: boolean
  alineacion: 'izquierda' | 'centrado'
  /** Array de todas las imagenes/videos del campo multimedia (para Niveles Academicos) */
  multimedia?: Array<{ url: string; isVideo: boolean }>
}

export interface ItemsNormalizado {
  __component: 'shared.items'
  titulo: string
  descripcion: string
  color_borde?: string
}

export interface MinitituloNormalizado {
  __component: 'shared.minititulo'
  titulo: string
  alineacion: 'izquierda' | 'centrado'
}

export type SeccionNormalizada =
  | EncabezadoSeccionNormalizado
  | SeccionPersonalizadaNormalizado
  | GridTarjetasNormalizado
  | TextoCentradoNormalizado
  | GridObjetivosNormalizado
  | InformacionCentradaNormalizado
  | ListaObjetivosNormalizado
  | ItemsNormalizado
  | MinitituloNormalizado

export interface QuienesSomosPaginaCruda {
  titulo?: string
  slug?: string
  secciones?: any[]
}

export interface QuienesSomosNavItem {
  titulo: string
  slug: string
}

export interface NivelAcademicoNavItem {
  titulo: string
  slug: string
}

export interface InstalacionNavItem {
  titulo: string
  slug: string
}

/**
 * Component Mapping for the Section Registry
 *
 * This file maps normalized section types to their React components.
 * This is what allows DynamicSections to be very thin and declarative.
 */

import type { ComponentType } from 'react'
import type { NormalizedSection } from './types'

// Import all section components
import EncabezadoSeccion from '../../components/EncabezadoSeccion'
import GridTarjetas from '../../components/sections/GridTarjetas'
import TextoCentrado from '../../components/sections/TextoCentrado'
import GridObjetivos from '../../components/sections/GridObjetivos'
import InformacionCentrada from '../../components/sections/InformacionCentrada'
import ListaObjetivos from '../../components/sections/ListaObjetivos'
import Items from '../../components/sections/Items'
import Minititulo from '../../components/sections/Minititulo'

// Special visual components (these are not 1:1 with normalized types)
import SeccionEnfoqueLateral from '../../components/sections/SeccionEnfoqueLateral'
import BannerDestacado from '../../components/sections/BannerDestacado'

// For now we keep some special rendering logic outside.
// The goal is to eventually move almost everything here.

export interface SectionComponentProps {
  section: NormalizedSection
}

export type SectionComponent = ComponentType<SectionComponentProps>

// This map is the future of the system.
// For now we are keeping the complex rendering logic in DynamicSections,
// but this file is ready for when we want to go fully declarative.
export const sectionComponentMap: Record<string, SectionComponent> = {
  // Most sections will be mapped here in the next iteration
}

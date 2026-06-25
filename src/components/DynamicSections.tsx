"use client"

import { useEffect, useRef } from "react"
import EncabezadoSeccion from "./EncabezadoSeccion"
import GridTarjetas from "./sections/GridTarjetas"
import TextoCentrado from "./sections/TextoCentrado"
import GridObjetivos from "./sections/GridObjetivos"
import InformacionCentrada from "./sections/InformacionCentrada"
import ListaObjetivos from "./sections/ListaObjetivos"
import Items from "./sections/Items"
import Minititulo from "./sections/Minititulo"
import BannerDestacado from "./sections/BannerDestacado"
import SeccionEnfoqueLateral from "./sections/SeccionEnfoqueLateral"
import { normalizeSections } from "../lib/sections/registry"

interface SeccionDinamica {
  __component: string
  [key: string]: any
}

interface DynamicSectionsProps {
  secciones?: SeccionDinamica[] | null
}

export default function DynamicSections({ secciones }: DynamicSectionsProps) {
  // Use the professional registry-based normalizer
  const normalized = normalizeSections(secciones ?? [])

  if (!normalized || normalized.length === 0) return null

  const observerRef = useRef<IntersectionObserver | null>(null)

  useEffect(() => {
    observerRef.current = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("opacity-100", "translate-y-0")
          entry.target.classList.remove("opacity-0", "translate-y-10")
        }
      })
    }, { threshold: 0.15 })

    const elements = document.querySelectorAll(".pilar-animate")
    elements.forEach(el => observerRef.current?.observe(el))

    return () => observerRef.current?.disconnect()
  }, [normalized])

  // Contador de enfoque_lateral para el zigzag
  let zigzagIndex = 0

  // Agrupa secciones consecutivas del mismo tipo para renderizarlas juntas
  const grupos: Array<
    | { tipo: 'single'; data: any }
    | { tipo: 'items'; data: any[] }
    | { tipo: 'bloque-identidad'; data: any[] }
  > = []

  let i = 0
  while (i < normalized.length) {
    const sec = normalized[i]
    if (sec.__component === 'shared.items') {
      const group: any[] = []
      while (i < normalized.length && normalized[i].__component === 'shared.items') {
        group.push(normalized[i])
        i++
      }
      grupos.push({ tipo: 'items', data: group })
    } else if (sec.__component === 'inicio.bloque-identidad') {
      const group: any[] = []
      while (i < normalized.length && normalized[i].__component === 'inicio.bloque-identidad') {
        group.push(normalized[i])
        i++
      }
      grupos.push({ tipo: 'bloque-identidad', data: group })
    } else {
      grupos.push({ tipo: 'single', data: sec })
      i++
    }
  }

  return (
    <section className="bg-[#f8f9fa] py-24 w-full">
      <div className="flex flex-col gap-20">
        {grupos.map((grupo, i) => {
          // Grupo de shared.items consecutivos
          if (grupo.tipo === 'items') {
            const items = grupo.data.map((it: any) => ({
              titulo: it.titulo ?? '',
              descripcion: it.descripcion ?? '',
              color_borde: it.color_borde ?? undefined,
            }))
            return <Items key={`items-${i}`} items={items} />
          }

          // Grupo de inicio.bloque-identidad consecutivos (renderizado como grilla de tarjetas con imagen superior)
          if (grupo.tipo === 'bloque-identidad') {
            const gridCols = grupo.data.length === 1
              ? 'grid-cols-1 max-w-md mx-auto'
              : grupo.data.length === 2
                ? 'grid-cols-1 md:grid-cols-2 max-w-[900px] mx-auto'
                : 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3 max-w-[1200px] mx-auto'

            return (
              <div key={`bloque-identidad-${i}`} className="w-full px-4 md:px-8">
                <div className={`grid ${gridCols} gap-8`}>
                  {grupo.data.map((sec: any, idx: number) => (
                    <div
                      key={idx}
                      className="pilar-animate opacity-0 translate-y-10 transition-all duration-[800ms] ease-out bg-white rounded-[25px] shadow-[0_10px_40px_rgba(0,0,0,0.06)] border border-slate-50 overflow-hidden hover:-translate-y-2 hover:shadow-[0_18px_50px_rgba(0,0,0,0.12)] transition-all duration-300 w-full flex flex-col h-full"
                    >
                      <div className="w-full aspect-[16/10] overflow-hidden border-b border-slate-100 shrink-0">
                        {sec.isVideo && sec.imagen ? (
                          <video
                            src={sec.imagen}
                            autoPlay
                            muted
                            loop
                            playsInline
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <div
                            className="w-full h-full bg-cover bg-center"
                            style={{ backgroundImage: sec.imagen ? `url(${sec.imagen})` : undefined }}
                          />
                        )}
                      </div>
                      <div className="p-6 md:p-8 flex flex-col flex-1">
                        <h3 className="text-[20px] md:text-[22px] font-bold text-secondary mb-3 break-words hyphens-auto whitespace-normal min-w-0">
                          {sec.titulo}
                        </h3>
                        <p className="text-slate-500 leading-relaxed text-sm md:text-base font-normal break-words hyphens-auto whitespace-normal min-w-0">
                          {sec.descripcion}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )
          }

          const seccion = grupo.data

          // Encabezado de seccion
          if (seccion.__component === "shared.encabezado-seccion" || seccion.__component === "inicio.shared-encabezado-seccion") {
            return (
              <div key={i} className="max-w-[1200px] mx-auto px-4 md:px-8 w-full">
                <EncabezadoSeccion
                  titulo={seccion.titulo}
                  mostrarLinea={seccion.mostrarLinea ?? true}
                  alineacion={seccion.alineacion ?? "centrado"}
                />
              </div>
            )
          }



          // inicio.seccion-personalizada: banner destacado o enfoque lateral (zigzag)
          if (
            seccion.__component === "inicio.seccion-personalizada" ||
            seccion.__component === "seccion_personalizada" ||
            seccion.__component === "seccion-personalizada"
          ) {
            if (
              seccion.tipoDiseno === "banner_destacado" ||
              seccion.tipoDiseno === "banner-destacado" ||
              seccion.tipoDiseno === "banner destacado"
            ) {
              return (
                <BannerDestacado
                  key={i}
                  titulo={seccion.titulo}
                  descripcion={seccion.descripcion}
                  imagen={seccion.imagen}
                  isVideo={seccion.isVideo}
                />
              )
            }

            const currentZigzag = zigzagIndex++
            return (
              <div key={i} className="max-w-[1200px] mx-auto px-4 md:px-8 w-full">
                <SeccionEnfoqueLateral
                  titulo={seccion.titulo}
                  descripcion={seccion.descripcion}
                  imagen={seccion.imagen}
                  isVideo={seccion.isVideo}
                  reversed={currentZigzag % 2 === 1}
                />
              </div>
            )
          }

          // shared.grid-tarjetas: tarjetas con icono / numero / imagen
          if (seccion.__component === "shared.grid-tarjetas" || seccion.__component === "grid_tarjetas" || seccion.__component === "grid-tarjetas") {
            return (
              <GridTarjetas
                key={i}
                titulo_seccion={seccion.titulo_seccion}
                variante_diseno={seccion.variante_diseno ?? "con-icono"}
                tarjetas={seccion.tarjetas ?? []}
              />
            )
          }

          // shared.texto-centrado: bloque de texto centrado o enriquecido
          if (seccion.__component === "shared.texto-centrado") {
            return (
              <TextoCentrado
                key={i}
                titulo={seccion.titulo}
                contenido={seccion.contenido}
              />
            )
          }

          // shared.grid-objetivos: grilla de tarjetas simples con icono
          if (seccion.__component === "shared.grid-objetivos") {
            return (
              <GridObjetivos
                key={i}
                titulo_seccion={seccion.titulo_seccion}
                objetivos={seccion.objetivos ?? []}
              />
            )
          }

          // shared.informacion_centrada: titulo + descripcion centrados
          if (
            seccion.__component === "shared.informacion_centrada" ||
            seccion.__component === "shared.informacion-centrada" ||
            seccion.__component === "informacion_centrada" ||
            seccion.__component === "informacion-centrada"
          ) {
            return (
              <InformacionCentrada
                key={i}
                titulo={seccion.titulo}
                descripcion={seccion.descripcion}
              />
            )
          }

          // shared.lista: lista de objetivos con icono circular
          if (seccion.__component === "shared.lista" || seccion.__component === "shared.list") {
            return (
              <ListaObjetivos
                key={i}
                titulo_seccion={seccion.titulo_seccion}
                subtitulo_seccion={seccion.subtitulo_seccion}
                items={seccion.items ?? []}
              />
            )
          }

          // shared.minititulo: texto introductorio
          if (seccion.__component === "shared.minititulo") {
            return (
              <Minititulo
                key={i}
                titulo={seccion.titulo}
                alineacion={seccion.alineacion ?? "centrado"}
              />
            )
          }

          // Fallback: zigzag (solo para quienes-somos contexto por defecto)
          const currentZigzag = zigzagIndex++
          return (
            <div key={i} className="max-w-[1200px] mx-auto px-4 md:px-8 w-full">
              <SeccionEnfoqueLateral
                titulo={seccion.titulo}
                descripcion={seccion.descripcion}
                imagen={seccion.imagen}
                isVideo={seccion.isVideo}
                reversed={currentZigzag % 2 === 1}
              />
            </div>
          )
        })}
      </div>
    </section>
  )
}

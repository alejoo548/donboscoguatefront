"use client"

import { useEffect, useRef } from "react"
import SeccionEnfoqueLateral from "./sections/SeccionEnfoqueLateral"

interface PilarItem {
  title: string
  description: string
  image: string
}

interface PilaresProps {
  pilares?: PilarItem[] | null
}

const defaultPilares: PilarItem[] = [
  {
    title: "Casa que Acoge",
    description: "Crear un ambiente familiar donde los estudiantes se sientan bienvenidos, cuidados y parte de una comunidad. Un espacio que no solo educa, sino que también acompaña, evangeliza y ofrece un lugar de encuentro y amistad para los jóvenes, se aplica el sistema preventivo de Don Bosco para responder a las necesidades de los jóvenes.",
    image: "/images/casa.webp"
  },
  {
    title: "Iglesia que Evangeliza",
    description: "Espacio donde se celebran los sacramentos, se profundiza en la fe a través de la catequesis y se vive la espiritualidad salesiana con los jóvenes. Donde se evangeliza educando y se educa evangelizando con el objetivo de formar \"Buenos cristianos y honrados Ciudadanos\".",
    image: "/images/iglesia.webp"
  },
  {
    title: "Patio donde Encontrarse",
    description: "Es un lema fundamental de la filosofía de San Juan Bosco, como un espacio educativo y de socialización esencial en los centros salesianos de encuentro, alegría y educación. Donde Don Bosco construyó relaciones significativas con los jóvenes para guiarlos y formarlos.",
    image: "/images/patio-1.webp"
  }
]

export default function Pilares({ pilares }: PilaresProps) {
  const activePilares = pilares && pilares.length > 0 ? pilares : defaultPilares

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
  }, [activePilares])

  return (
    <section className="bg-[#f8f9fa] py-24 w-full">
      <div className="max-w-[1200px] mx-auto px-4 md:px-8">
        
        <div className="mb-20 text-center relative">
          <h2 className="text-[40px] md:text-[56px] font-[800] text-secondary relative inline-block pb-4 after:content-[''] after:absolute after:bottom-0 after:left-1/2 after:-translate-x-1/2 after:w-[100px] after:h-[5px] after:bg-accent">
            Nuestros Pilares Salesianos
          </h2>
        </div>
        
        <div className="flex flex-col gap-10 md:gap-14">
          {activePilares.map((pilar, i) => {
            const isVideo = pilar.image ? /\.(mp4|webm|mov|ogv|m4v|avi)$/i.test(pilar.image) : false
            return (
              <SeccionEnfoqueLateral
                key={i}
                titulo={pilar.title}
                descripcion={pilar.description}
                imagen={pilar.image}
                isVideo={isVideo}
                reversed={i % 2 === 1}
              />
            )
          })}
        </div>
      </div>
    </section>
  )
}

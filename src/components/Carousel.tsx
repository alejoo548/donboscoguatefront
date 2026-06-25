"use client"

import { useState, useEffect, useRef } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"

interface CarouselSlide {
  mediaUrl: string
  isVideo: boolean
  titulo: string
  descripcion: string
  categoria: string
}

interface CarouselProps {
  slides?: CarouselSlide[] | null
}

const defaultSlides: CarouselSlide[] = [
  {
    mediaUrl: "/images/3-2.webp",
    isVideo: false,
    categoria: "deportes",
    titulo: "Alumnos",
    descripcion: "CSDBC"
  },
  {
    mediaUrl: "/images/1-2-1.webp",
    isVideo: false,
    categoria: "pastoral",
    titulo: "Celebración",
    descripcion: "CSDBC"
  }
]

function VideoSlide({ url, active }: { url: string; active: boolean }) {
  const videoRef = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    if (active) {
      video.play().catch(() => {})
    } else {
      video.pause()
    }
  }, [active])

  return (
    <video
      ref={videoRef}
      src={url}
      muted
      loop
      playsInline
      autoPlay
      preload="auto"
      className="absolute inset-0 w-full h-full object-cover"
    />
  )
}

export default function Carousel({ slides }: CarouselProps) {
  const activeSlides = slides && slides.length > 0 ? slides : defaultSlides
  const [current, setCurrent] = useState(0)

  const next = () => setCurrent((c) => (c === activeSlides.length - 1 ? 0 : c + 1))
  const prev = () => setCurrent((c) => (c === 0 ? activeSlides.length - 1 : c - 1))

  return (
    <section className="relative w-full overflow-hidden" style={{ aspectRatio: '21/9', minHeight: '400px' }}>
      <div 
        className="flex transition-transform duration-500 ease-out h-full"
        style={{ transform: `translateX(-${current * 100}%)` }}
      >
        {activeSlides.map((slide, i) => (
          <div 
            key={i} 
            className="w-full h-full flex-shrink-0 relative"
          >
            {slide.isVideo ? (
              <VideoSlide url={slide.mediaUrl} active={i === current} />
            ) : (
              <div
                className="absolute inset-0 w-full h-full bg-cover bg-center"
                style={{ backgroundImage: `url(${slide.mediaUrl})` }}
              />
            )}
            
            {/* Dark overlay */}
            <div className="absolute inset-0 bg-black/30 z-[1]"></div>
            
            <div className="absolute bottom-8 md:bottom-16 left-4 md:left-24 text-white z-10 max-w-lg px-4 md:px-0">
              <span className="uppercase text-xs font-bold tracking-wider bg-accent text-primary px-3 py-1 rounded-sm mb-4 inline-block">
                {slide.categoria}
              </span>
              <h3 className="text-2xl md:text-5xl font-bold mb-2">{slide.titulo}</h3>
              <p className="text-base md:text-xl text-white/90">{slide.descripcion}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Navigation Arrows */}
      <button 
        onClick={prev}
        className="absolute left-2 md:left-4 top-1/2 -translate-y-1/2 w-10 h-10 md:w-12 md:h-12 bg-black/20 hover:bg-secondary text-white rounded-full flex items-center justify-center transition-colors z-20 cursor-pointer border-none"
      >
        <ChevronLeft className="w-6 h-6 md:w-8 md:h-8" />
      </button>
      <button 
        onClick={next}
        className="absolute right-2 md:right-4 top-1/2 -translate-y-1/2 w-10 h-10 md:w-12 md:h-12 bg-black/20 hover:bg-secondary text-white rounded-full flex items-center justify-center transition-colors z-20 cursor-pointer border-none"
      >
        <ChevronRight className="w-6 h-6 md:w-8 md:h-8" />
      </button>
    </section>
  )
}

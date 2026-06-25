import { useEffect, useState, useRef } from 'react'

interface QuienesSomosLink {
  titulo: string
  slug: string
}

interface HeaderProps {
  logoSrc?: string
  quienesSomosLinks?: QuienesSomosLink[]
  nivelesAcademicosLinks?: QuienesSomosLink[]
  docentesLinks?: QuienesSomosLink[]
  instalacionesLinks?: QuienesSomosLink[]
}

const fallbackInstalacionesLinks: QuienesSomosLink[] = [
  { titulo: 'Académicas', slug: 'academicas' },
  { titulo: 'Recreativas', slug: 'recreativas' },
  { titulo: 'Tecnológicas', slug: 'tecnologicas' },
]

export default function Header({ logoSrc = "/images/logo-don-bosco.webp", quienesSomosLinks: initialLinks, nivelesAcademicosLinks: initialNivelesLinks, docentesLinks: initialDocentesLinks, instalacionesLinks: initialInstalacionesLinks }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false)
  const [quienesSomosLinks, setQuienesSomosLinks] = useState<QuienesSomosLink[]>(initialLinks ?? [])
  const [nivelesAcademicosLinks, setNivelesAcademicosLinks] = useState<QuienesSomosLink[]>(initialNivelesLinks ?? [])
  const [docentesLinks, setDocentesLinks] = useState<QuienesSomosLink[]>(initialDocentesLinks ?? [])
  const [instalacionesLinks, setInstalacionesLinks] = useState<QuienesSomosLink[]>(initialInstalacionesLinks?.length ? initialInstalacionesLinks : fallbackInstalacionesLinks)

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isQuienesSomosOpen, setIsQuienesSomosOpen] = useState(false)
  const [isNivelesOpen, setIsNivelesOpen] = useState(false)
  const [isDocentesOpen, setIsDocentesOpen] = useState(false)
  const [isInstalacionesOpen, setIsInstalacionesOpen] = useState(false)

  const mobileMenuRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (initialLinks && initialLinks.length > 0) {
      setQuienesSomosLinks(initialLinks)
      return
    }

    const strapiUrl = import.meta.env.PUBLIC_STRAPI_URL as string | undefined
    if (!strapiUrl) return

    fetch(`${strapiUrl.replace(/\/$/, '')}/api/quienes-somos-paginas?fields[0]=titulo&fields[1]=slug`)
      .then(res => res.json())
      .then(payload => {
        const data = payload?.data
        if (Array.isArray(data)) {
          setQuienesSomosLinks(
            data.map((item: any) => {
              const attrs = item?.attributes ?? item
              return { titulo: attrs.titulo ?? '', slug: attrs.slug ?? '' }
            })
          )
        }
      })
      .catch(() => {})
  }, [initialLinks])

  useEffect(() => {
    if (initialNivelesLinks && initialNivelesLinks.length > 0) {
      setNivelesAcademicosLinks(initialNivelesLinks)
      return
    }

    const strapiUrl = import.meta.env.PUBLIC_STRAPI_URL as string | undefined
    if (!strapiUrl) return

    fetch(`${strapiUrl.replace(/\/$/, '')}/api/niveles-academicos-paginas?fields[0]=titulo&fields[1]=slug`)
      .then(async res => {
        if (!res.ok) {
          console.warn(`[Header] Niveles Academicos API HTTP ${res.status}: ${res.statusText}`)
          return null
        }
        return res.json()
      })
      .then(payload => {
        if (!payload) return
        const data = payload?.data
        if (Array.isArray(data)) {
          setNivelesAcademicosLinks(
            data.map((item: any) => {
              const attrs = item?.attributes ?? item
              return { titulo: attrs.titulo ?? '', slug: attrs.slug ?? '' }
            })
          )
        }
      })
      .catch(err => {
        console.error('[Header] Error fetching Niveles Academicos:', err)
      })
  }, [initialNivelesLinks])

  useEffect(() => {
    if (initialDocentesLinks && initialDocentesLinks.length > 0) {
      setDocentesLinks(initialDocentesLinks)
      return
    }

    const strapiUrl = import.meta.env.PUBLIC_STRAPI_URL as string | undefined
    if (!strapiUrl) return

    fetch(`${strapiUrl.replace(/\/$/, '')}/api/docentes-paginas?fields[0]=titulo&fields[1]=nivelacademico`)
      .then(async res => {
        if (!res.ok) {
          console.warn(`[Header] Docentes API HTTP ${res.status}: ${res.statusText}`)
          return null
        }
        return res.json()
      })
      .then(payload => {
        if (!payload) return
        const data = payload?.data
        if (Array.isArray(data)) {
          setDocentesLinks(
            data.map((item: any) => {
              const attrs = item?.attributes ?? item
              return { titulo: attrs.titulo ?? '', slug: attrs.nivelacademico ?? '' }
            })
          )
        }
      })
      .catch(err => {
        console.error('[Header] Error fetching Docentes:', err)
      })
  }, [initialDocentesLinks])

  useEffect(() => {
    if (initialInstalacionesLinks && initialInstalacionesLinks.length > 0) {
      setInstalacionesLinks(initialInstalacionesLinks)
      return
    }

    const strapiUrl = import.meta.env.PUBLIC_STRAPI_URL as string | undefined
    if (!strapiUrl) return

    fetch(`${strapiUrl.replace(/\/$/, '')}/api/instalaciones?fields[0]=titulo&fields[1]=slug&sort[0]=titulo:asc`)
      .then(async res => {
        if (!res.ok) {
          console.warn(`[Header] Instalaciones API HTTP ${res.status}: ${res.statusText}`)
          return null
        }
        return res.json()
      })
      .then(payload => {
        if (!payload) return
        const data = payload?.data
        if (Array.isArray(data) && data.length > 0) {
          const links = data
            .map((item: any) => {
              const attrs = item?.attributes ?? item
              return { titulo: attrs.titulo ?? '', slug: attrs.slug ?? '' }
            })
            .filter((link: QuienesSomosLink) => link.titulo && link.slug)
          if (links.length > 0) setInstalacionesLinks(links)
        }
      })
      .catch(err => {
        console.error('[Header] Error fetching Instalaciones:', err)
      })
  }, [initialInstalacionesLinks])

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })

    return () => {
      window.removeEventListener('scroll', handleScroll)
    }
  }, [])

  // Close mobile menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (mobileMenuRef.current && !mobileMenuRef.current.contains(event.target as Node)) {
        setIsMobileMenuOpen(false)
      }
    }

    if (isMobileMenuOpen) {
      document.addEventListener('mousedown', handleClickOutside)
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [isMobileMenuOpen])

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }

    return () => {
      document.body.style.overflow = ''
    }
  }, [isMobileMenuOpen])

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-[1000] border-b-[3px] border-b-accent transition-all duration-300 ${
          isScrolled
            ? 'bg-white/98 backdrop-blur-sm shadow-[0_8px_28px_rgba(0,0,0,0.16)] h-[78px] md:h-[88px]'
            : 'bg-white shadow-[0_2px_20px_rgba(0,0,0,0.1)] h-[90px] md:h-[114px]'
        }`}
      >
        <div className="max-w-[1400px] mx-auto px-4 md:px-8 lg:px-12 h-full flex items-center justify-between">

          {/* Logo */}
          <div className="flex-shrink-0 flex items-center h-full">
            <a href="/" className="transition-transform duration-200 hover:scale-[1.02]">
              <img
                src={logoSrc}
                alt="Logo Don Bosco Carchá"
                width="180"
                height="72"
                className={`object-contain w-auto transition-all duration-300 ${
                  isScrolled ? 'h-[44px] md:h-[58px]' : 'h-[52px] md:h-[72px]'
                }`}
              />
            </a>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center h-full">
            <ul className="flex items-center gap-1 xl:gap-3 h-full">
              <li className="h-full flex items-center">
                <a
                  href="/"
                  className="text-primary font-bold text-[0.85rem] xl:text-[0.92rem] py-2.5 px-4 xl:px-5 transition-all duration-300 rounded-lg hover:bg-accent hover:text-primary hover:-translate-y-[2px]"
                >
                  Inicio
                </a>
              </li>

              <li className="relative group h-full flex items-center">
                <span className="text-primary font-bold text-[0.85rem] xl:text-[0.92rem] py-2.5 px-4 xl:px-5 transition-all duration-300 rounded-lg hover:bg-accent hover:text-primary cursor-pointer hover:-translate-y-[2px]">
                  Quiénes somos
                </span>
                <div className="absolute top-[85%] left-0 mt-2 bg-white min-w-[280px] shadow-[0_10px_40px_rgba(0,0,0,0.15)] rounded-xl opacity-0 invisible translate-y-4 transition-all duration-300 group-hover:opacity-100 group-hover:visible group-hover:translate-y-0 py-3 border-t-[3px] border-t-accent max-h-[70vh] overflow-y-auto">
                  {quienesSomosLinks.map((link) => (
                    <a key={link.slug} href={`/quienes-somos/${link.slug}`} className="block py-2.5 px-6 text-primary font-semibold text-[0.84rem] transition-all duration-200 border-l-[3px] border-transparent hover:bg-muted hover:border-l-accent hover:pl-8">
                      {link.titulo}
                    </a>
                  ))}
                </div>
              </li>

              <li className="relative group h-full flex items-center">
                <a
                  href="#"
                  className="text-primary font-bold text-[0.85rem] xl:text-[0.92rem] py-2.5 px-4 xl:px-5 transition-all duration-300 rounded-lg hover:bg-accent hover:text-primary hover:-translate-y-[2px]"
                >
                  Niveles Académicos
                </a>
                <div className="absolute top-[85%] left-0 mt-2 bg-white min-w-[280px] shadow-[0_10px_40px_rgba(0,0,0,0.15)] rounded-xl opacity-0 invisible translate-y-4 transition-all duration-300 group-hover:opacity-100 group-hover:visible group-hover:translate-y-0 py-3 border-t-[3px] border-t-accent max-h-[70vh] overflow-y-auto">
                  {nivelesAcademicosLinks.map((link) => (
                    <a key={link.slug} href={`/niveles-academicos/${link.slug}`} className="block py-2.5 px-6 text-primary font-semibold text-[0.84rem] transition-all duration-200 border-l-[3px] border-transparent hover:bg-muted hover:border-l-accent hover:pl-8">
                      {link.titulo}
                    </a>
                  ))}
                </div>
              </li>

              <li className="h-full flex items-center">
                <a
                  href="/noticias"
                  className="text-primary font-bold text-[0.85rem] xl:text-[0.92rem] py-2.5 px-4 xl:px-5 transition-all duration-300 rounded-lg hover:bg-accent hover:text-primary hover:-translate-y-[2px]"
                >
                  Noticias
                </a>
              </li>

              <li className="relative group h-full flex items-center">
                <span className="text-primary font-bold text-[0.85rem] xl:text-[0.92rem] py-2.5 px-4 xl:px-5 transition-all duration-300 rounded-lg hover:bg-accent hover:text-primary cursor-pointer hover:-translate-y-[2px]">
                  Instalaciones
                </span>
                <div className="absolute top-[85%] left-0 mt-2 bg-white min-w-[280px] shadow-[0_10px_40px_rgba(0,0,0,0.15)] rounded-xl opacity-0 invisible translate-y-4 transition-all duration-300 group-hover:opacity-100 group-hover:visible group-hover:translate-y-0 py-3 border-t-[3px] border-t-accent max-h-[70vh] overflow-y-auto">
                  {instalacionesLinks.map((link) => (
                    <a key={link.slug} href={`/instalaciones/${link.slug}`} className="block py-2.5 px-6 text-primary font-semibold text-[0.84rem] transition-all duration-200 border-l-[3px] border-transparent hover:bg-muted hover:border-l-accent hover:pl-8">
                      {link.titulo}
                    </a>
                  ))}
                </div>
              </li>

              <li className="relative group h-full flex items-center">
                <span className="text-primary font-bold text-[0.85rem] xl:text-[0.92rem] py-2.5 px-4 xl:px-5 transition-all duration-300 rounded-lg hover:bg-accent hover:text-primary cursor-pointer hover:-translate-y-[2px]">
                  Nuestros Docentes
                </span>
                <div className="absolute top-[85%] left-0 mt-2 bg-white min-w-[280px] shadow-[0_10px_40px_rgba(0,0,0,0.15)] rounded-xl opacity-0 invisible translate-y-4 transition-all duration-300 group-hover:opacity-100 group-hover:visible group-hover:translate-y-0 py-3 border-t-[3px] border-t-accent max-h-[70vh] overflow-y-auto">
                  {docentesLinks.map((link) => (
                    <a key={link.slug} href={`/nuestros-docentes/${link.slug}`} className="block py-2.5 px-6 text-primary font-semibold text-[0.84rem] transition-all duration-200 border-l-[3px] border-transparent hover:bg-muted hover:border-l-accent hover:pl-8">
                      {link.titulo}
                    </a>
                  ))}
                </div>
              </li>

              <li className="h-full flex items-center">
                <a
                  href="/contacto"
                  className="text-primary font-bold text-[0.85rem] xl:text-[0.92rem] py-2.5 px-4 xl:px-5 transition-all duration-300 rounded-lg hover:bg-accent hover:text-primary hover:-translate-y-[2px]"
                >
                  Contáctenos
                </a>
              </li>
            </ul>
          </nav>

          {/* Mobile Toggle */}
          <div className="lg:hidden flex items-center">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-secondary p-2 rounded-lg hover:bg-muted transition-colors duration-200"
              aria-label={isMobileMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
              aria-expanded={isMobileMenuOpen}
            >
              <svg
                className="w-7 h-7"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                {isMobileMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <div
        ref={mobileMenuRef}
        className={`fixed inset-0 z-[999] lg:hidden transition-all duration-300 ${
          isMobileMenuOpen ? 'visible opacity-100' : 'invisible opacity-0 pointer-events-none'
        }`}
      >
        {/* Backdrop */}
        <div
          className={`absolute inset-0 bg-black/40 backdrop-blur-sm transition-opacity duration-300 ${
            isMobileMenuOpen ? 'opacity-100' : 'opacity-0'
          }`}
          onClick={() => setIsMobileMenuOpen(false)}
        />

        {/* Menu Panel */}
        <div
          className={`absolute top-0 right-0 w-full max-w-[340px] h-full bg-white shadow-2xl transition-transform duration-300 ease-out ${
            isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          {/* Menu Header */}
          <div className="flex items-center justify-between px-5 h-[78px] border-b border-gray-100">
            <span className="text-primary font-bold text-lg">Menú</span>
            <button
              onClick={() => setIsMobileMenuOpen(false)}
              className="text-secondary p-2 rounded-lg hover:bg-muted transition-colors duration-200"
              aria-label="Cerrar menú"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Menu Content */}
          <div className="overflow-y-auto h-[calc(100%-78px)] pb-8">
            <nav className="px-5 py-4">
              <ul className="space-y-1">
                <li>
                  <a
                    href="/"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="block py-3 px-4 text-primary font-bold text-[0.95rem] rounded-xl hover:bg-accent transition-colors duration-200"
                  >
                    Inicio
                  </a>
                </li>

                {/* Quiénes Somos - Accordion */}
                <li>
                  <button
                    onClick={() => setIsQuienesSomosOpen(!isQuienesSomosOpen)}
                    className="w-full flex items-center justify-between py-3 px-4 text-primary font-bold text-[0.95rem] rounded-xl hover:bg-accent transition-colors duration-200"
                    aria-expanded={isQuienesSomosOpen}
                  >
                    <span>Quiénes somos</span>
                    <svg
                      className={`w-5 h-5 transition-transform duration-200 ${isQuienesSomosOpen ? 'rotate-180' : ''}`}
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>
                  <div
                    className={`overflow-hidden transition-all duration-300 ${
                      isQuienesSomosOpen ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'
                    }`}
                  >
                    <ul className="pl-4 py-1 space-y-1">
                      {quienesSomosLinks.map((link) => (
                        <li key={link.slug}>
                          <a
                            href={`/quienes-somos/${link.slug}`}
                            onClick={() => setIsMobileMenuOpen(false)}
                            className="block py-2.5 px-4 text-primary/80 font-semibold text-[0.88rem] rounded-lg hover:bg-muted hover:text-primary transition-all duration-200 border-l-2 border-transparent hover:border-l-accent"
                          >
                            {link.titulo}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                </li>

                {/* Niveles Académicos - Accordion */}
                <li>
                  <button
                    onClick={() => setIsNivelesOpen(!isNivelesOpen)}
                    className="w-full flex items-center justify-between py-3 px-4 text-primary font-bold text-[0.95rem] rounded-xl hover:bg-accent transition-colors duration-200"
                    aria-expanded={isNivelesOpen}
                  >
                    <span>Niveles Académicos</span>
                    <svg
                      className={`w-5 h-5 transition-transform duration-200 ${isNivelesOpen ? 'rotate-180' : ''}`}
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>
                  <div
                    className={`overflow-hidden transition-all duration-300 ${
                      isNivelesOpen ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'
                    }`}
                  >
                    <ul className="pl-4 py-1 space-y-1">
                      {nivelesAcademicosLinks.map((link) => (
                        <li key={link.slug}>
                          <a
                            href={`/niveles-academicos/${link.slug}`}
                            onClick={() => setIsMobileMenuOpen(false)}
                            className="block py-2.5 px-4 text-primary/80 font-semibold text-[0.88rem] rounded-lg hover:bg-muted hover:text-primary transition-all duration-200 border-l-2 border-transparent hover:border-l-accent"
                          >
                            {link.titulo}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                </li>

                <li>
                  <a
                    href="/noticias"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="block py-3 px-4 text-primary font-bold text-[0.95rem] rounded-xl hover:bg-accent transition-colors duration-200"
                  >
                    Noticias
                  </a>
                </li>

                {/* Instalaciones - Accordion */}
                <li>
                  <button
                    onClick={() => setIsInstalacionesOpen(!isInstalacionesOpen)}
                    className="w-full flex items-center justify-between py-3 px-4 text-primary font-bold text-[0.95rem] rounded-xl hover:bg-accent transition-colors duration-200"
                    aria-expanded={isInstalacionesOpen}
                  >
                    <span>Instalaciones</span>
                    <svg
                      className={`w-5 h-5 transition-transform duration-200 ${isInstalacionesOpen ? 'rotate-180' : ''}`}
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>
                  <div
                    className={`overflow-hidden transition-all duration-300 ${
                      isInstalacionesOpen ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'
                    }`}
                  >
                    <ul className="pl-4 py-1 space-y-1">
                      {instalacionesLinks.map((link) => (
                        <li key={link.slug}>
                          <a
                            href={`/instalaciones/${link.slug}`}
                            onClick={() => setIsMobileMenuOpen(false)}
                            className="block py-2.5 px-4 text-primary/80 font-semibold text-[0.88rem] rounded-lg hover:bg-muted hover:text-primary transition-all duration-200 border-l-2 border-transparent hover:border-l-accent"
                          >
                            {link.titulo}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                </li>

                {/* Nuestros Docentes - Accordion */}
                <li>
                  <button
                    onClick={() => setIsDocentesOpen(!isDocentesOpen)}
                    className="w-full flex items-center justify-between py-3 px-4 text-primary font-bold text-[0.95rem] rounded-xl hover:bg-accent transition-colors duration-200"
                    aria-expanded={isDocentesOpen}
                  >
                    <span>Nuestros Docentes</span>
                    <svg
                      className={`w-5 h-5 transition-transform duration-200 ${isDocentesOpen ? 'rotate-180' : ''}`}
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>
                  <div
                    className={`overflow-hidden transition-all duration-300 ${
                      isDocentesOpen ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'
                    }`}
                  >
                    <ul className="pl-4 py-1 space-y-1">
                      {docentesLinks.map((link) => (
                        <li key={link.slug}>
                          <a
                            href={`/nuestros-docentes/${link.slug}`}
                            onClick={() => setIsMobileMenuOpen(false)}
                            className="block py-2.5 px-4 text-primary/80 font-semibold text-[0.88rem] rounded-lg hover:bg-muted hover:text-primary transition-all duration-200 border-l-2 border-transparent hover:border-l-accent"
                          >
                            {link.titulo}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                </li>

                <li>
                  <a
                    href="/contacto"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="block py-3 px-4 text-primary font-bold text-[0.95rem] rounded-xl hover:bg-accent transition-colors duration-200"
                  >
                    Contáctenos
                  </a>
                </li>
              </ul>
            </nav>
          </div>
        </div>
      </div>
    </>
  )
}

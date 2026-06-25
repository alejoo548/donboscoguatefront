interface TarjetaImagenSuperior {
  url: string
  isVideo: boolean
}

interface Props {
  titulo: string
  descripcion: string
  multimedia: TarjetaImagenSuperior[]
}

export default function SeccionPersonalizadaNiveles({ titulo, descripcion, multimedia }: Props) {
  if (!multimedia || multimedia.length === 0) return null

  const cols = multimedia.length === 1
    ? 'grid-cols-1 max-w-md mx-auto'
    : multimedia.length === 2
      ? 'grid-cols-1 md:grid-cols-2'
      : 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'

  return (
    <section className="py-16 md:py-24 w-full">
      <div className="max-w-[1200px] mx-auto px-6 md:px-10">
        <div className={`grid ${cols} gap-8`}>
          {multimedia.map((media, i) => (
            <div
              key={i}
              className="pilar-animate opacity-0 translate-y-10 transition-all duration-[800ms] ease-out bg-white rounded-2xl shadow-[0_8px_30px_rgba(0,0,0,0.06)] border border-gray-100 hover:-translate-y-2 hover:shadow-[0_16px_40px_rgba(0,0,0,0.1)] transition-all duration-300 overflow-hidden"
            >
              {media.isVideo ? (
                <video
                  src={media.url}
                  autoPlay
                  muted
                  loop
                  playsInline
                  className="w-full h-48 object-cover rounded-t-2xl"
                />
              ) : (
                <img
                  src={media.url}
                  alt={titulo}
                  className="w-full h-48 object-cover rounded-t-2xl"
                  loading="lazy"
                />
              )}
              <div className="p-6">
                {titulo && (
                  <h3 className="text-[1.2rem] font-bold text-secondary mb-2 break-words hyphens-auto whitespace-normal min-w-0">
                    {titulo}
                  </h3>
                )}
                {descripcion && (
                  <p className="text-muted-foreground leading-[1.7] text-[0.95rem] break-words hyphens-auto whitespace-normal min-w-0">
                    {descripcion}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

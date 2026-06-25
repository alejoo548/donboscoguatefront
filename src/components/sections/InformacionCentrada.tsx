interface InformacionCentradaProps {
  titulo?: string
  descripcion?: string
}

export default function InformacionCentrada({ titulo, descripcion }: InformacionCentradaProps) {
  if (!titulo && !descripcion) return null

  return (
    <section className="py-16 md:py-24 bg-white w-full">
      <div className="max-w-4xl mx-auto px-6 md:px-10 text-center">

        {titulo && (
          <>
            <h2 className="text-3xl md:text-4xl font-bold text-secondary break-words hyphens-auto whitespace-normal min-w-0">
              {titulo}
            </h2>
            <div className="w-20 h-1 bg-accent rounded-full mx-auto mt-4 mb-10" />
          </>
        )}

        {titulo && descripcion && (
          <p className="text-lg text-[#475569] leading-[1.85] max-w-3xl mx-auto break-words hyphens-auto whitespace-normal min-w-0">
            {descripcion}
          </p>
        )}

        {!titulo && descripcion && (
          <p className="text-lg text-[#475569] leading-[1.85] max-w-3xl mx-auto break-words hyphens-auto whitespace-normal min-w-0">
            {descripcion}
          </p>
        )}

      </div>
    </section>
  )
}

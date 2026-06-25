interface ListaItemProps {
  titulo: string
  descripcion: string
  icono: string | undefined
  color_borde?: string
}

interface ListaObjetivosProps {
  titulo_seccion?: string
  subtitulo_seccion?: string
  items: ListaItemProps[]
}

export default function ListaObjetivos({ titulo_seccion, subtitulo_seccion, items }: ListaObjetivosProps) {
  // Salida limpia si no hay datos utiles
  if (!items || items.length === 0) return null

  return (
    <section className="py-16 md:py-24 bg-[#f8f9fa] w-full">
      <div className="max-w-5xl mx-auto px-4 md:px-8">

        {/* Encabezado */}
        {(titulo_seccion || subtitulo_seccion) && (
          <div className="text-center mb-12">
            {titulo_seccion && (
              <h2 className="text-3xl md:text-4xl font-bold text-secondary break-words hyphens-auto whitespace-normal min-w-0">
                {titulo_seccion}
              </h2>
            )}
            <div className="w-16 h-1 bg-accent mx-auto my-3 rounded-full" />
            {subtitulo_seccion && (
              <p className="text-base md:text-lg text-slate-500 break-words hyphens-auto whitespace-normal min-w-0">
                {subtitulo_seccion}
              </p>
            )}
          </div>
        )}

        {/* Lista de items */}
        <div className="flex flex-col gap-6 mt-12">
          {items.map((item, i) => (
            <div
              key={i}
              className="pilar-animate opacity-0 translate-y-10 transition-all duration-[800ms] ease-out bg-white rounded-2xl shadow-[0_4px_20px_rgba(0,0,0,0.05)] border-l-[6px] p-6 md:p-8 flex flex-col md:flex-row items-center gap-6 md:gap-8 overflow-hidden"
              style={{ borderLeftColor: item.color_borde || '#005088' }}
            >
              {/* Círculo del icono */}
              <div className="w-24 h-24 rounded-full bg-[#005088] border-2 border-[#FFD700]/40 flex items-center justify-center shrink-0 shadow-md">
                {item.icono ? (
                  <img
                    src={item.icono}
                    alt={item.titulo}
                    className="w-12 h-12 object-contain"
                    loading="lazy"
                  />
                ) : (
                  <span className="text-3xl font-bold text-white">
                    {item.titulo.charAt(0).toUpperCase()}
                  </span>
                )}
              </div>

              {/* Bloque de texto */}
              <div className="min-w-0 flex-1 text-center md:text-left">
                <h3 className="text-xl md:text-2xl font-bold text-secondary break-words hyphens-auto whitespace-normal min-w-0">
                  {item.titulo}
                </h3>
                <p className="text-base md:text-lg text-[#475569] leading-relaxed mt-2 break-words hyphens-auto whitespace-normal min-w-0">
                  {item.descripcion}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}

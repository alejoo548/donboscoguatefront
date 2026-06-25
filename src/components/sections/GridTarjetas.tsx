import type { GridTarjetasNormalizado } from '../../types/strapi'

type Props = Omit<GridTarjetasNormalizado, '__component'>

/** Mapa de variantes validas. Cualquier valor desconocido cae en 'con-icono'. */
const VARIANTES_VALIDAS = ['con-icono', 'con-numero', 'con-imagen'] as const

function varianteSegura(raw: string): Props['variante_diseno'] {
  return (VARIANTES_VALIDAS as readonly string[]).includes(raw)
    ? (raw as Props['variante_diseno'])
    : 'con-icono'
}

export default function GridTarjetas({ titulo_seccion, variante_diseno, tarjetas }: Props) {
  // Salida limpia si no hay datos: nada en el DOM
  if (!tarjetas || tarjetas.length === 0) return null

  const variante = varianteSegura(variante_diseno)
  const isIcono = variante === 'con-icono'
  const isNumero = variante === 'con-numero'
  const isImagen = variante === 'con-imagen'

  return (
    <section className="py-16 md:py-24 bg-white w-full">
      <div className="max-w-[1200px] mx-auto px-6 md:px-10">

        {titulo_seccion && (
          <div className="text-center mb-16">
            <h2 className="text-[2rem] md:text-[2.5rem] font-bold text-secondary mb-4 break-words hyphens-auto whitespace-normal min-w-0">
              {titulo_seccion}
            </h2>
            <div className="w-20 h-1 bg-accent rounded-full mx-auto" />
          </div>
        )}

        {isIcono && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {tarjetas.map((tarjeta, i) => (
              <div
                key={i}
                className="pilar-animate opacity-0 translate-y-10 transition-all duration-[800ms] ease-out bg-white rounded-2xl p-8 shadow-[0_8px_30px_rgba(0,0,0,0.06)] border border-gray-100 hover:-translate-y-2 hover:shadow-[0_16px_40px_rgba(0,0,0,0.1)] transition-all duration-300"
              >
                <div
                  className="text-5xl mb-6 min-w-0 break-words whitespace-normal"
                  title={tarjeta.identificador}
                >
                  {tarjeta.identificador}
                </div>
                <h3 className="text-[1.3rem] font-bold text-primary mb-3 break-words hyphens-auto whitespace-normal min-w-0">
                  {tarjeta.titulo}
                </h3>
                <p className="text-muted-foreground leading-[1.7] text-[0.95rem] break-words hyphens-auto whitespace-normal min-w-0">
                  {tarjeta.descripcion}
                </p>
              </div>
            ))}
          </div>
        )}

        {isNumero && (
          <div className="flex flex-col gap-6 max-w-[900px] mx-auto">
            {tarjetas.map((tarjeta, i) => (
              <div
                key={i}
                className="pilar-animate opacity-0 translate-y-10 transition-all duration-[800ms] ease-out flex flex-col gap-4 bg-white rounded-2xl p-8 shadow-[0_5px_25px_rgba(0,0,0,0.05)] border border-gray-100 hover:-translate-y-1 hover:shadow-[0_12px_35px_rgba(0,0,0,0.1)] transition-all duration-300 overflow-hidden"
              >
                <span
                  className="text-4xl md:text-5xl font-extrabold text-secondary leading-none break-all max-w-full"
                  title={tarjeta.identificador}
                >
                  {tarjeta.identificador}
                </span>
                <h3 className="text-[1.3rem] font-bold text-primary break-words hyphens-auto whitespace-normal">
                  {tarjeta.titulo}
                </h3>
                <p className="text-muted-foreground leading-[1.7] text-[0.95rem] break-words hyphens-auto whitespace-normal">
                  {tarjeta.descripcion}
                </p>
              </div>
            ))}
          </div>
        )}

        {isImagen && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-[1200px] mx-auto">
            {tarjetas.map((tarjeta, i) => {
              const imgUrl = tarjeta.imagen
              return (
                <div
                  key={i}
                  className="pilar-animate opacity-0 translate-y-10 transition-all duration-[800ms] ease-out relative group overflow-hidden rounded-[24px] h-[420px] md:h-[480px] shadow-[0_8px_30px_rgba(0,0,0,0.12)] hover:shadow-[0_16px_50px_rgba(0,0,0,0.18)] hover:-translate-y-1 transition-all duration-300"
                >
                  {imgUrl ? (
                    tarjeta.isVideo ? (
                      <video
                        src={imgUrl}
                        autoPlay
                        muted
                        loop
                        playsInline
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    ) : (
                      <img
                        src={imgUrl}
                        alt={tarjeta.titulo}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                        loading="lazy"
                      />
                    )
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
                      <span className="text-6xl min-w-0 break-all px-4" title={tarjeta.identificador}>
                        {tarjeta.identificador}
                      </span>
                    </div>
                  )}
                  {/* Overlay oscuro sólido para legibilidad */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#002366]/95 via-[#002366]/60 to-transparent" />
                  {/* Contenido de texto */}
                  <div className="absolute inset-0 flex flex-col justify-end p-8 md:p-10 text-white">
                    <h3 className="text-[1.4rem] md:text-[1.6rem] font-bold mb-3 break-words hyphens-auto whitespace-normal min-w-0 drop-shadow-lg">
                      {tarjeta.titulo}
                    </h3>
                    <p className="text-[1rem] md:text-[1.05rem] text-white/90 leading-[1.7] break-words hyphens-auto whitespace-normal min-w-0">
                      {tarjeta.descripcion}
                    </p>
                  </div>
                </div>
              )
            })}
          </div>
        )}

      </div>
    </section>
  )
}

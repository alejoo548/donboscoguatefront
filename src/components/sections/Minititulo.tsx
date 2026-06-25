import type { MinitituloNormalizado } from '../../types/strapi'

type Props = Omit<MinitituloNormalizado, '__component'>

export default function Minititulo({ titulo, alineacion }: Props) {
  if (!titulo) return null

  const isCentrado = alineacion === 'centrado'

  return (
    <section className="py-8 md:py-10 w-full">
      <div className={isCentrado ? 'max-w-2xl mx-auto px-6 md:px-10 text-center' : 'max-w-[1200px] mx-auto px-6 md:px-10 text-left'}>
        <h2 className="text-[1.55rem] md:text-[1.75rem] font-extrabold text-secondary tracking-[-0.01em] break-words hyphens-auto whitespace-normal min-w-0">
          {titulo}
        </h2>
        {/* Línea decorativa pequeña (estilo mini de los títulos principales) */}
        <div
          className={`mt-2.5 h-[3px] w-12 bg-accent rounded-full ${isCentrado ? 'mx-auto' : ''}`}
        />
      </div>
    </section>
  )
}

import type { GridObjetivosNormalizado } from '../../types/strapi'

type Props = Omit<GridObjetivosNormalizado, '__component'>

export default function GridObjetivos({ titulo_seccion, objetivos }: Props) {
  // Salida limpia: nada en el DOM si no hay datos utiles
  if (!objetivos || objetivos.length === 0) return null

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

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {objetivos.map((obj, i) => (
            <div
              key={i}
              className="pilar-animate opacity-0 translate-y-10 transition-all duration-[800ms] ease-out bg-white rounded-2xl p-8 shadow-[0_8px_30px_rgba(0,0,0,0.06)] border border-gray-100 hover:-translate-y-2 hover:shadow-[0_16px_40px_rgba(0,0,0,0.1)] transition-all duration-300"
            >
              <div
                className="text-4xl md:text-5xl mb-6 min-w-0 break-words whitespace-normal"
                title={obj.identificador}
              >
                {obj.identificador}
              </div>
              <h3 className="text-[1.15rem] font-bold text-primary mb-3 break-words hyphens-auto whitespace-normal min-w-0">
                {obj.titulo}
              </h3>
              <p className="text-muted-foreground leading-[1.7] text-[0.9rem] break-words hyphens-auto whitespace-normal min-w-0">
                {obj.descripcion}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}

import type { TextoCentradoNormalizado } from '../../types/strapi'
import { sanitizeHtml } from '../../lib/sanitize'

type Props = Omit<TextoCentradoNormalizado, '__component'>

export default function TextoCentrado({ titulo, contenido }: Props) {
  // Si no hay contenido real, no renderiza nada en el DOM
  if (!titulo && !contenido) return null

  const safeContenido = contenido ? sanitizeHtml(contenido) : ''

  return (
    <section className="py-16 md:py-24 bg-white w-full">
      <div className="max-w-[900px] mx-auto px-6 md:px-10 text-center">

        {titulo && (
          <h2 className="text-[2rem] md:text-[2.5rem] font-bold text-secondary mb-8 break-words hyphens-auto whitespace-normal min-w-0">
            {titulo}
          </h2>
        )}

        {safeContenido && (
          <div
            className="prose prose-lg max-w-none text-muted-foreground leading-[1.85] text-left [&_strong]:text-primary break-words hyphens-auto whitespace-normal min-w-0"
            dangerouslySetInnerHTML={{ __html: safeContenido }}
          />
        )}
      </div>
    </section>
  )
}

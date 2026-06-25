interface ItemProps {
  titulo: string
  descripcion: string
  color_borde?: string
}

interface ItemsProps {
  items: ItemProps[]
}

export default function Items({ items }: ItemsProps) {
  if (!items || items.length === 0) return null

  const cols = items.length === 1
    ? 'grid-cols-1 max-w-md mx-auto'
    : items.length === 2
      ? 'grid-cols-1 md:grid-cols-2'
      : 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'

  return (
    <section className="py-16 md:py-24 w-full">
      <div className="max-w-[1200px] mx-auto px-6 md:px-10">
        <div className={`grid ${cols} gap-8`}>
          {items.map((item, i) => (
            <div
              key={i}
              className="pilar-animate opacity-0 translate-y-10 transition-all duration-[800ms] ease-out bg-white rounded-2xl p-8 shadow-[0_8px_30px_rgba(0,0,0,0.06)] border border-gray-100 hover:-translate-y-2 hover:shadow-[0_16px_40px_rgba(0,0,0,0.1)] transition-all duration-300 border-t-[6px]"
              style={{ borderTopColor: item.color_borde || '#005088' }}
            >
              <h3 className="text-[1.3rem] font-bold text-primary mb-3 break-words hyphens-auto whitespace-normal min-w-0">
                {item.titulo}
              </h3>
              <p className="text-muted-foreground leading-[1.7] text-[0.95rem] break-words hyphens-auto whitespace-normal min-w-0">
                {item.descripcion}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

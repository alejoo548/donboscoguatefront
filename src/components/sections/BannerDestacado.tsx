interface BannerDestacadoProps {
  titulo: string
  descripcion: string
  imagen?: string
  isVideo: boolean
}

/**
 * Featured banner section. It stays visually different from page heroes:
 * constrained width, rounded corners, and inner spacing.
 */
export default function BannerDestacado({ titulo, descripcion, imagen, isVideo }: BannerDestacadoProps) {
  return (
    <section className="w-full px-4 md:px-8">
      <div className="pilar-animate opacity-0 translate-y-10 transition-all duration-[800ms] ease-out relative max-w-[1200px] mx-auto h-[360px] md:h-[460px] overflow-hidden rounded-[28px] shadow-[0_16px_50px_rgba(0,0,0,0.14)] border border-white/70">
        {isVideo && imagen ? (
          <video
            src={imagen}
            autoPlay
            muted
            loop
            playsInline
            className="absolute inset-0 w-full h-full object-cover brightness-50"
          />
        ) : (
          <div
            className="absolute inset-0 bg-cover bg-center brightness-50"
            style={{ backgroundImage: imagen ? `url(${imagen})` : undefined }}
          />
        )}
        <div className="absolute inset-0 flex flex-col items-center justify-center text-white text-center px-6 md:px-10 z-10">
          <h2 className="text-[30px] md:text-[48px] font-extrabold mb-4 drop-shadow-lg break-words hyphens-auto whitespace-normal min-w-0">
            {titulo}
          </h2>
          <p className="text-base md:text-xl max-w-2xl leading-relaxed text-white/90 drop-shadow break-words hyphens-auto whitespace-normal min-w-0">
            {descripcion}
          </p>
        </div>
      </div>
    </section>
  )
}

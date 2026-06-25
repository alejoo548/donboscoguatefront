interface SeccionEnfoqueLateralProps {
  titulo: string
  descripcion: string
  imagen?: string
  isVideo: boolean
  reversed: boolean
}

/**
 * Zigzag / lateral focus section (image + text alternating sides).
 * This is one of the most used visual patterns in the site.
 */
export default function SeccionEnfoqueLateral({
  titulo,
  descripcion,
  imagen,
  isVideo,
  reversed,
}: SeccionEnfoqueLateralProps) {
  return (
    <div className="pilar-animate opacity-0 translate-y-10 transition-all duration-[800ms] ease-out grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center bg-white rounded-[25px] p-6 lg:p-10 shadow-[0_10px_40px_rgba(0,0,0,0.08)] hover:-translate-y-1 hover:shadow-[0_18px_50px_rgba(0,0,0,0.14)]">
      <div className={`w-full h-[400px] rounded-[20px] shadow-sm overflow-hidden ${reversed ? 'lg:order-2' : 'lg:order-1'}`}>
        {isVideo && imagen ? (
          <video
            src={imagen}
            autoPlay
            muted
            loop
            playsInline
            className="w-full h-full object-cover"
          />
        ) : (
          <div
            className="w-full h-full bg-cover bg-center"
            style={{ backgroundImage: imagen ? `url(${imagen})` : undefined }}
          />
        )}
      </div>

      <div className={`w-full flex flex-col justify-center ${reversed ? 'lg:order-1' : 'lg:order-2'}`}>
        <h3 className="text-[32px] lg:text-[40px] font-bold text-secondary mb-6 break-words hyphens-auto whitespace-normal min-w-0">
          {titulo}
        </h3>
        <p className="text-[#495057] leading-relaxed text-[16px] lg:text-[18px] break-words hyphens-auto whitespace-normal min-w-0">
          {descripcion}
        </p>
      </div>
    </div>
  )
}

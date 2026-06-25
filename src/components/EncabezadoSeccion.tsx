"use client"

interface EncabezadoProps {
  titulo: string
  mostrarLinea: boolean
  alineacion: "izquierda" | "centrado"
}

export default function EncabezadoSeccion({ titulo, mostrarLinea, alineacion }: EncabezadoProps) {
  const isCentrado = alineacion === "centrado"

  return (
    <div className={`pilar-animate opacity-0 translate-y-10 transition-all duration-[800ms] ease-out my-8 ${isCentrado ? "text-center" : "text-left"}`}>
      <h2 className={`
        text-[40px] md:text-[56px] font-[800] text-secondary relative inline-block pb-4
        ${mostrarLinea ? `
          after:content-[''] after:absolute after:bottom-0 after:w-[100px] after:h-[5px] after:bg-accent
          ${isCentrado ? "after:left-1/2 after:-translate-x-1/2" : "after:left-0"}
        ` : ""}
      `}>
        {titulo}
      </h2>
    </div>
  )
}

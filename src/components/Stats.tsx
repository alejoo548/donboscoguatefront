import { useState, useEffect, useRef } from "react";

interface StatsProps {
  estudiantes: number;
  profesores: number;
  anios: number;
}

function useCountUp(end: number, duration: number, start: boolean) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!start) return;
    let startTime: number | null = null;
    let raf: number;

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const elapsed = timestamp - startTime;
      const progress = Math.min(elapsed / duration, 1);
      setCount(Math.floor(progress * end));
      if (progress < 1) {
        raf = requestAnimationFrame(animate);
      }
    };

    raf = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(raf);
  }, [end, duration, start]);

  return count;
}

export default function Stats({ estudiantes = 650, profesores = 30, anios = 61 }: StatsProps) {
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const animatedEstudiantes = useCountUp(estudiantes, 1500, visible);
  const animatedProfesores = useCountUp(profesores, 1200, visible);
  const animatedAnios = useCountUp(anios, 1200, visible);

  return (
    <section className="bg-[#f0f0f1] py-14 w-full mt-[114px]" ref={ref}>
      <div className="max-w-[1280px] mx-auto px-5 md:px-6">
        <div className="bg-white rounded-2xl shadow-[0_10px_35px_rgba(0,0,0,0.08)] px-7 md:px-12 py-9 md:py-10 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_45px_rgba(0,0,0,0.14)]">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-0 divide-y md:divide-y-0 md:divide-x divide-gray-200">
            <div className="flex flex-col items-center justify-center py-4">
              <div className="text-[56px] font-extrabold text-[#0047ab] leading-none mb-2">
                {animatedEstudiantes}
              </div>
              <div className="text-[16px] text-[#212529] font-medium tracking-wide">Alumnos</div>
            </div>
            <div className="flex flex-col items-center justify-center py-4">
              <div className="text-[56px] font-extrabold text-[#0047ab] leading-none mb-2">
                {animatedProfesores}
              </div>
              <div className="text-[16px] text-[#212529] font-medium tracking-wide">Profesores</div>
            </div>
            <div className="flex flex-col items-center justify-center py-4">
              <div className="text-[56px] font-extrabold text-[#0047ab] leading-none mb-2">
                {animatedAnios}
              </div>
              <div className="text-[16px] text-[#212529] font-medium tracking-wide">Años de Aniversario</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

import { getSocialConfig, type SocialLink } from "../lib/sections/social";

interface FooterLink {
  label?: string
  url?: string
}

interface FooterProps {
  description?: string
  links?: FooterLink[]
  phone?: string
  email?: string
  address?: string
  socialLinks?: SocialLink[]
}

export default function Footer({
  description = "Desde 1960 formando jóvenes con excelencia académica y valores cristianos para servir a la sociedad guatemalteca.",
  links = [
    { label: "Boletín Salesiano", url: "https://www.boletinsalesiano.info/" },
    { label: "Salesianos Centroamérica", url: "https://www.salesianoscentroamerica.org/" },
  ],
  phone = "+502 79516647",
  email = "info@csdonboscocarcha.edu.gt",
  address = "5ta. calle casa 7-68 zona 1, San Pedro Carchá - Alta Verapaz",
  socialLinks = [
    { name: "Facebook", url: "https://www.facebook.com/p/Colegio-Salesiano-Don-Bosco-Carch%C3%A1-100064760764359/" },
    { name: "Instagram", url: "https://www.instagram.com/colegio_don_bosco_23?igsh=MWtyeWZ3NnB0OXU5NA" }
  ],
}: FooterProps) {
  return (
    <footer className="bg-[#24272b] text-white pt-14 pb-6 px-8 md:px-16 w-full">
      <div className="max-w-[1400px] mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-16">
        
        {/* About Section */}
        <div className="flex flex-col items-center md:items-start text-center md:text-left">
          <h3 className="text-[1.6rem] font-bold text-accent mb-6">Colegio Don Bosco Carchá</h3>
          <p className="text-white/85 text-[0.95rem] leading-8 max-w-[400px]">
            {description}
          </p>
          <div className="flex gap-4 mt-8">
            {socialLinks.map(({ name, url }) => {
              const { Icon, bg } = getSocialConfig(name);
              return (
                <a
                  key={url}
                  href={url}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={name}
                  className={`w-11 h-11 rounded-full ${bg} flex items-center justify-center transition-all duration-300 hover:scale-110 hover:shadow-lg`}
                >
                  <Icon className="w-5 h-5 text-white" />
                </a>
              );
            })}
          </div>
        </div>

        {/* Links Section */}
        <div className="flex flex-col items-center md:items-start text-center md:text-left">
          <h4 className="text-[1.5rem] font-bold text-accent mb-6 uppercase tracking-wider">Ver más</h4>
          <ul className="space-y-4 text-[0.95rem] text-white/85">
            {links.map((link, index) => (
              <li key={`${link.url ?? "link"}-${index}`}>
                <a href={link.url ?? "#"} target="_blank" rel="noreferrer" className="hover:text-accent transition-colors underline decoration-white/20 underline-offset-4 hover:decoration-accent">
                  {link.label ?? link.url}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact Section */}
        <div className="flex flex-col items-center md:items-start text-center md:text-left lg:col-span-1">
          <h4 className="text-[1.5rem] font-bold text-accent mb-6 uppercase tracking-wider">Contacto</h4>
          <div className="space-y-4 text-[0.95rem] text-white/85 leading-relaxed max-w-[320px]">
            <div className="flex items-start gap-3 justify-center md:justify-start">
              <span>📍</span>
              <p>{address}</p>
            </div>
            <div className="flex items-center gap-3 justify-center md:justify-start">
              <span>📞</span>
              <p>{phone}</p>
            </div>
            <div className="flex items-center gap-3 justify-center md:justify-start">
              <span>✉️</span>
              <p>{email}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-[1400px] mx-auto mt-20 pt-8 border-t border-white/10 text-center text-[0.85rem] text-white/50 tracking-wide">
        &copy; {new Date().getFullYear()} Colegio Don Bosco Carchá. Todos los derechos reservados.
      </div>
    </footer>
  )
}

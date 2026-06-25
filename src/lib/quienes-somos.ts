export interface WhoWeAreCard {
  icon?: string
  title: string
  text: string
}

export interface WhoWeArePageData {
  slug: string
  menuLabel: string
  heroTitle: string
  heroSubtitle?: string
  heroImage?: string
  themeGradient?: string
  themeColor?: string
  themeBadgeText?: string

  mainContent?: {
    layout: 'centered' | 'image-left'
    badge?: string
    title: string
    text: string
    image?: string
  }

  cardsSection?: {
    title?: string
    subtitle?: string
    layout: 'grid' | 'stacked'
    cards: WhoWeAreCard[]
  }

  gallery?: {
    image: string
    title?: string
    text?: string
  }[]

  bottomSection?: {
    layout: 'image-left' | 'quote'
    image?: string
    badge?: string
    badgeColor?: string
    badgeTextClass?: string
    title?: string
    text?: string
    quoteText?: string
    quoteAuthor?: string
  }
}

export const whoWeArePages: WhoWeArePageData[] = [
  {
    slug: 'comunidad-salesiana',
    menuLabel: 'Comunidad Salesiana',
    heroTitle: 'Comunidad Salesiana',
    heroImage: '/images/1-2-1.webp',
  },
  {
    slug: 'mision-carcha',
    menuLabel: 'Misión',
    heroTitle: 'Nuestra Misión',
    heroSubtitle: 'El compromiso salesiano con la educación',
    heroImage: '/images/mision-2.webp',
    mainContent: {
      layout: 'image-left',
      badge: 'Nuestra Razón de Ser',
      title: 'Misión Institucional',
      text: 'Somos un centro educativo con carisma salesiano en el municipio de San Pedro Carchá de Alta Verapaz, en un contexto multicultural. Promovemos la educación integral y evangelizadora a niños y jóvenes de los niveles de preprimaria, primaria, básico y diversificado. Practicamos el Sistema Preventivo de San Juan Bosco, basado en la amabilidad, la razón y la religión.',
      image: '/images/mision-2.webp',
    },
    cardsSection: {
      layout: 'grid',
      title: 'Los tres pilares de nuestra pedagogía salesiana',
      cards: [
        { icon: '💙', title: 'Amabilidad', text: 'Fomentamos un ambiente de amor, respeto y cercanía entre educadores y estudiantes. La amabilidad crea vínculos de confianza que permiten el desarrollo integral de cada joven.' },
        { icon: '🧠', title: 'Razón', text: 'Promovemos el diálogo, la reflexión y el pensamiento crítico. Educamos para que nuestros estudiantes comprendan el sentido de las normas y actúen con responsabilidad.' },
        { icon: '✝️', title: 'Religión', text: 'Fortalecemos la dimensión espiritual a través de los valores cristianos. Formamos buenos cristianos y honrados ciudadanos comprometidos con su fe y su comunidad.' }
      ]
    }
  },
  {
    slug: 'vision-carcha',
    menuLabel: 'Visión',
    heroTitle: 'Nuestra Visión',
    heroSubtitle: 'Hacia dónde queremos llegar',
    heroImage: '/images/vision.webp',
    mainContent: {
      layout: 'image-left',
      badge: 'Nuestro Futuro',
      title: 'Visión Institucional',
      text: 'Formar una Comunidad Educativo Pastoral con calidad de enseñanza, promoviendo una educación sólida en valores morales y humanos, inspirados en el legado espiritual y pedagógico de San Juan Bosco; involucrando niños y jóvenes en la sociedad, con el fin de que sean buenos cristianos y honrados ciudadanos.',
      image: '/images/vision.webp',
    },
    cardsSection: {
      layout: 'grid',
      title: 'Los pilares que guían nuestro trabajo diario',
      cards: [
        { icon: '1', title: 'Calidad Educativa', text: 'Mantener altos estándares de excelencia académica, con metodologías innovadoras y actualizadas que preparen a nuestros estudiantes para los desafíos del futuro.' },
        { icon: '2', title: 'Valores Cristianos', text: 'Fortalecer la formación en valores morales y humanos basados en el legado de San Juan Bosco, promoviendo la integridad y el compromiso social.' },
        { icon: '3', title: 'Comunidad Pastoral', text: 'Construir una comunidad educativa comprometida con la evangelización y el acompañamiento personalizado de cada estudiante en su crecimiento integral.' },
        { icon: '4', title: 'Ciudadanos Responsables', text: 'Formar jóvenes conscientes de su rol en la sociedad, capaces de contribuir positivamente al desarrollo de su comunidad y su país.' }
      ]
    }
  },
  {
    slug: 'objetivos-carcha',
    menuLabel: 'Objetivos general y específicos',
    heroTitle: 'Nuestros Objetivos',
    heroSubtitle: 'Las metas que guían nuestro trabajo educativo',
    heroImage: '/images/objetivo.webp',
    mainContent: {
      layout: 'image-left',
      title: 'Principal',
      text: 'Fomentar la espiritualidad salesiana en el proceso de enseñanza y aprendizaje de niños, preadolescentes y adolescentes, favoreciendo su inserción en la sociedad.',
      image: '/images/objetivo.webp',
    },
    cardsSection: {
      title: 'Objetivos Específicos',
      subtitle: 'Los caminos para alcanzar nuestra meta',
      layout: 'stacked',
      cards: [
        { icon: '🌱', title: 'Desarrollo Integral', text: 'Impulsar el desarrollo integral del estudiante mediante el acompañamiento personalizado en su madurez afectiva, espiritual y social.' },
        { icon: '📚', title: 'Educación de Calidad', text: 'Formar buenos cristianos y honrados ciudadanos, uniendo la ciencia y el trabajo con el amor a Dios, para que progresen en la vida con dignidad y alegría.' },
        { icon: '✝️', title: 'Formación de Ciudadanos Íntegros', text: 'Forjar ciudadanos íntegros a través de la razón que ilumina la mente, la religión que fortalece el espíritu y el amor que transforma el corazón, para que cada joven sea un bien para la sociedad y una alegría para Dios.' }
      ]
    }
  },
  {
    slug: 'casa-que-acoge-carcha',
    menuLabel: 'Casa que Acoge',
    heroTitle: 'Casa que Acoge',
    heroSubtitle: 'Un ambiente familiar donde cada joven se siente valorado y acompañado',
    heroImage: '/images/casa.webp',
    mainContent: {
      layout: 'image-left',
      badge: 'Primer Pilar Salesiano',
      title: 'Un Hogar para Todos',
      text: 'Crear un ambiente familiar donde los estudiantes se sientan bienvenidos, cuidados y parte de una comunidad. Un espacio que no solo educa, sino que también acompaña, evangeliza y ofrece un lugar de encuentro y amistad para los jóvenes; se aplica el sistema preventivo de Don Bosco para responder a las necesidades de los jóvenes.',
      image: '/images/casa.webp'
    },
    gallery: [
      { image: '/images/casa-ambiente.webp', title: 'Ambiente Familiar', text: 'Espacios cálidos donde los jóvenes se sienten como en casa' },
      { image: '/images/casa-acomp.webp', title: 'Acompañamiento', text: 'Presencia cercana de educadores que guían y apoyan' },
      { image: '/images/casa-comunidad.webp', title: 'Comunidad', text: 'Lazos de fraternidad y pertenencia que perduran' }
    ],
    cardsSection: {
      layout: 'grid',
      cards: [
        { icon: '💙', title: 'Acogida y Cercanía', text: 'Cada estudiante es recibido con cariño y respeto. Promovemos una relación cercana entre educadores y alumnos basada en la confianza mutua y el diálogo constante.' },
        { icon: '🤝', title: 'Acompañamiento Personal', text: 'Seguimos de cerca el desarrollo de cada joven, ofreciendo orientación personalizada y apoyo en su proceso de crecimiento integral, académico, humano y espiritual.' },
        { icon: '👨‍👩‍👧‍👦', title: 'Comunidad Educativa', text: 'Construimos una verdadera familia salesiana donde estudiantes, docentes y padres trabajan juntos en la formación de buenos cristianos y honrados ciudadanos.' },
        { icon: '🛡️', title: 'Sistema Preventivo', text: 'Aplicamos la pedagogía de Don Bosco basada en la razón, la religión y la amabilidad, anticipándonos a las dificultades y respondiendo a las necesidades de los jóvenes.' }
      ]
    }
  },
  {
    slug: 'iglesia-carcha',
    menuLabel: 'Iglesia que Evangeliza',
    heroTitle: 'Iglesia que Evangeliza',
    heroSubtitle: 'Evangelizamos educando y educamos evangelizando',
    heroImage: '/images/iglesia.webp',
    themeGradient: 'rgba(102, 51, 153, 0.85), rgba(102, 51, 153, 0.85)',
    themeColor: '#8a2be2',
    themeBadgeText: 'text-white',
    mainContent: {
      layout: 'centered',
      badge: 'SEGUNDO PILAR SALESIANO',
      title: 'Fe y Educación en Armonía',
      text: 'Espacio donde se celebran los sacramentos, se profundiza en la fe a través de la catequesis y se vive la espiritualidad salesiana con los jóvenes. Donde se evangeliza educando y se educa evangelizando con el objetivo de formar "Buenos cristianos y honrados Ciudadanos".',
    },
    bottomSection: {
      layout: 'image-left',
      image: '/images/iglesia-2.webp',
      badge: 'NUESTRO OBJETIVO',
      badgeColor: '#ffc107',
      badgeTextClass: 'text-[#0047ab]',
      title: 'Buenos Cristianos y Honrados Ciudadanos',
      text: 'Siguiendo el lema de Don Bosco, trabajamos cada día para formar jóvenes que sean testimonio vivo del Evangelio en la sociedad. No basta con ser buenos estudiantes; buscamos formar personas íntegras que vivan su fe con alegría y compromiso.',
    }
  },
  {
    slug: 'patio-carcha',
    menuLabel: 'Patio donde Encontrarse',
    heroTitle: 'Patio donde Encontrarse',
    heroSubtitle: 'El corazón de la experiencia salesiana',
    heroImage: '/images/patio-1.webp',
    themeGradient: 'rgba(40, 167, 69, 0.85), rgba(40, 167, 69, 0.85)',
    themeColor: '#28a745',
    themeBadgeText: 'text-white',
    mainContent: {
      layout: 'centered',
      badge: 'TERCER PILAR SALESIANO',
      title: 'Espacio de Encuentro y Alegría',
      text: 'Es un lema fundamental de la filosofía de San Juan Bosco, como un espacio educativo y de socialización esencial en los centros salesianos de encuentro, alegría y educación. Donde Don Bosco construyó relaciones significativas con los jóvenes para guiarlos y formarlos.',
    },
    bottomSection: {
      layout: 'quote',
      quoteText: 'Sin familiaridad no se demuestra el afecto, y sin esta demostración no puede haber confianza',
      quoteAuthor: 'San Juan Bosco'
    }
  },
]

export const whoWeArePageMap = new Map(
  whoWeArePages.map((page) => [page.slug, page]),
)

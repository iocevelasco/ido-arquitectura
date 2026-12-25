// Contenido de la landing. Los textos se editan acá, no en el JSX.
// Fuente: docs/guion-landing.md (transcripción del Canva) y docs/estructura-visual.md.

export const COMPANY = {
  name: 'IDO Arquitectura',
  tagline: 'Ideas con denominación de origen',
  city: 'Caracas, Venezuela',
  coords: '10°30′N 66°55′O',
  instagram: 'ido.arquitectura',
  // PENDIENTE del cliente (guion §5): falta el correo.
  whatsapp: '584129176403' as string, // formato internacional sin "+"
  email: '' as string,
  year: new Date().getFullYear(),
}

export const instagramUrl = (user: string) => `https://www.instagram.com/${user}/`

/** WhatsApp con mensaje prellenado; null mientras falte el número. */
export function whatsappUrl(message = 'Hola IDO, quiero contarles una idea.'): string | null {
  if (!COMPANY.whatsapp) return null
  return `https://wa.me/${COMPANY.whatsapp}?text=${encodeURIComponent(message)}`
}

// ── Navegación ──────────────────────────────────────────────────────────────
// Los `id` son los anclas de cada sección (orden = orden en App.tsx).
export const NAV = [
  { id: 'nosotros', label: 'Nosotros' },
  { id: 'proceso', label: 'Proceso' },
  { id: 'servicios', label: 'Servicios' },
  { id: 'proyectos', label: 'Proyectos' },
  { id: 'contacto', label: 'Contacto' },
] as const

export type SectionId = (typeof NAV)[number]['id']

// ── Hero ────────────────────────────────────────────────────────────────────
export const HERO = {
  titleStrong: 'Empecemos',
  titleLight: 'una nueva idea',
  intro: 'Arquitectura e interiorismo en Caracas.',
  primaryCta: 'Cuéntanos tu proyecto',
  secondaryCta: 'Ver proyectos',
  accent: { value: '12', label: 'tipologías de proyecto' },
}

// ── Equipo ──────────────────────────────────────────────────────────────────
export interface TeamMember {
  id: string
  name: string
  degree: string
  role: string
  instagram: string
  photo: string
}

export const TEAM = {
  title: { pre: '¡Hola! Bienven-', brand: 'IDO' },
  subtitle: 'Nosotros somos:',
  intro:
    'Somos tres arquitectos formados —y docentes— en la Facultad de Arquitectura y Urbanismo de la UCV.',
  /** En celular este miembro va primero (en escritorio se respeta el orden de `members`). */
  mobileFirst: 'jose-mario-wong',
  members: [
    {
      id: 'adriana-russian',
      name: 'Adriana Russián',
      degree: 'Arquitecta UCV 2017',
      role: 'Profesora de Historia de la Arquitectura en la FAU UCV y facilitadora de programas educativos en la ONG Trazando Espacios.',
      instagram: 'adrrussian',
      photo: 'images/equipo/adriana-russian.webp',
    },
    {
      id: 'jose-mario-wong',
      name: 'José Mario Wong',
      degree: 'Arquitecto UCV 2020',
      role: 'Asistente en el taller de diseño arquitectónico de la UD 00 en la FAU UCV.',
      instagram: 'j.mariowong',
      photo: 'images/equipo/jose-mario-wong.webp',
    },
    {
      id: 'alejandro-lucero',
      name: 'Alejandro Lucero',
      degree: 'Arquitecto UCV 2021',
      role: 'Asistente en el taller de diseño arquitectónico de la UD 00 en la FAU UCV.',
      instagram: 'arq.alr',
      photo: 'images/equipo/alejandro-lucero.webp',
    },
  ] satisfies TeamMember[],
}

// ── Proceso (láminas 3 a 9) ─────────────────────────────────────────────────
export interface ProcessStage {
  title: string
  items: string[]
}

export interface ProcessStep {
  number: string
  title: string
  /** Capa de la axonometría explotada que le corresponde (S3). */
  layer: string
  /** Ilustración isométrica de la capa (public/images/proceso, 800×800). */
  image: { src: string; alt: string }
  points: { strong: string; light?: string }[]
  stages?: ProcessStage[]
}

export const PROCESS: {
  title: string
  /** Celular: vista de un paso a pantalla dividida (texto arriba, imagen abajo). */
  viewer: { open: string; next: string; finish: string; close: string; of: string }
  steps: ProcessStep[]
} = {
  title: 'Cómo trabajamos',
  viewer: {
    open: 'Ver paso',
    next: 'Siguiente paso',
    finish: 'Cuéntanos tu proyecto',
    close: 'Cerrar',
    of: 'de',
  },
  steps: [
    {
      number: '01',
      title: 'Así empezamos',
      layer: 'Terreno',
      image: {
        src: 'images/proceso/01-terreno.webp',
        alt: 'Terreno vacío con la huella de la casa marcada y el arquitecto revisando planos con el cliente',
      },
      points: [
        { strong: 'Solicitud', light: 'definida' },
        { strong: 'Ideas', light: 'base' },
        { strong: 'Alcance', light: 'establecido' },
      ],
      stages: [
        {
          title: 'Nos permite organizar',
          items: ['Plan de trabajo sólido', 'Recursos necesarios', 'Cronograma de entrega'],
        },
      ],
    },
    {
      number: '02',
      title: 'Manos a la obra',
      layer: 'Estructura',
      image: {
        src: 'images/proceso/02-estructura.webp',
        alt: 'Estructura de la casa en obra mientras se mide en sitio, junto a una maqueta y muestras de materiales',
      },
      points: [{ strong: 'Medición en sitio' }, { strong: 'Modelado 3D' }, { strong: 'Diseño' }],
      stages: [
        {
          title: 'Vamos a probar ideas',
          items: ['Organización general', 'Pruebas digitales', 'Pruebas físicas'],
        },
        { title: 'Vamos por buen camino', items: ['Validamos', 'Decidimos', 'Planificamos'] },
      ],
    },
    {
      number: '03',
      title: 'Primero lo primero: la primera entrega',
      layer: 'Interiores',
      image: {
        src: 'images/proceso/03-interiores.webp',
        alt: 'Corte de la casa con los interiores terminados y la carpeta de entrega, el cronograma y el presupuesto',
      },
      points: [{ strong: 'Diseño final' }, { strong: 'Tiempos' }, { strong: 'Presupuesto' }],
    },
    {
      number: '04',
      title: 'Luego, comienza lo bueno',
      layer: 'Terminado',
      image: {
        src: 'images/proceso/04-terminado.webp',
        alt: 'Casa terminada con jardín y terraza, habitada por una familia',
      },
      points: [
        { strong: 'Aquí inicia todo' },
        { strong: 'Pasan muchas cosas' },
        { strong: 'Aquí termina todo' },
      ],
      stages: [{ title: 'Lo seguimos juntos en Luma', items: ['Avances', 'Pagos', 'Planos'] }],
    },
  ],
}

// ── Reel: del plano a la obra (entre Proceso y Tipologías) ──────────────────
export const REEL = {
  titleStrong: 'Llevamos tus ideas',
  titleLight: 'a la realidad',
  intro:
    'Del primer trazo a la obra terminada. Dibujamos, modelamos y construimos cada capa contigo, para que veas tu proyecto antes de que exista.',
  // Las tres etapas que muestra el video, en orden.
  stages: ['Plano', 'Volumen', 'Obra'],
  cta: 'Cuéntanos tu proyecto',
  /**
   * Luma: el sistema de gestión de obra que creó IDO. Se cuenta desde lo que gana el cliente
   * (ver, saber, tener a mano), no como software: el precio y los roles quedan en su sitio.
   */
  luma: {
    titleStrong: 'Confianza y control',
    titleLight: 'en cada etapa de tu obra',
    lead: 'Y mientras se construye, la sigues desde tu celular con',
    name: 'Luma',
    leadEnd: ', el sistema de gestión de obra que creamos en IDO.',
    benefits: ['Ves el avance de tu obra', 'Sabes qué pagaste y qué falta', 'Planos y cambios en un solo lugar'],
    link: { label: 'Conoce Luma', href: 'https://luma-app.site/home' },
    /** Maqueta del panel del cliente: un ejemplo ilustrativo, no datos reales. */
    mockup: {
      label: 'Ejemplo ilustrativo del panel del cliente en Luma',
      project: 'Casa en construcción',
      progressLabel: 'Avance',
      progress: 64,
      milestoneLabel: 'Último hito',
      milestone: 'Losa del segundo nivel vaciada',
      milestoneWhen: 'Hace 2 días',
      paymentsLabel: 'Cuotas pagadas',
      paymentsPaid: 3,
      paymentsTotal: 5,
      docs: 'Planos y documentos',
    },
  },
  video: {
    src: 'video/reel-ideas.mp4',
    poster: 'video/reel-ideas-poster.webp',
    width: 720,
    height: 1280,
    label:
      'Animación: el plano de una casa se levanta en volúmenes y se separa en capas hasta mostrar la obra terminada',
  },
}

// ── Tipologías (lámina 10) ──────────────────────────────────────────────────
export const TYPOLOGIES = {
  title: '¿Qué cosas hemos hecho?',
  items: [
    'Viviendas',
    'Restaurantes',
    'Industrias',
    'Oficinas',
    'Retail',
    'Espacio público',
    'Templos',
    'Supermercados',
    'Co-Working',
    'Cafeterías',
    'Clínicas',
    'Paisajismo',
  ],
}

// ── Proyectos (lámina 12, revista Entre Rayas vol. 147) ─────────────────────
export interface Project {
  id: string
  title: string
  client: string
  work: string
  period: string
  year: string
  location: string
  architects: string
  summary: string
  body: string[]
  /** Fotos del carrusel, en el orden en que se muestran. Vacío = recuadro "Foto pendiente". */
  images: ProjectImage[]
}

/**
 * Foto de proyecto en public/images/proyectos/<id>/. Cada foto existe en dos tamaños WebP:
 * `<nombre>.webp` (lado mayor 1600 px) y `<nombre>-800.webp` (800 px), sin EXIF.
 */
export interface ProjectImage {
  /** Ruta sin extensión ni sufijo: 'images/proyectos/diasa/obra-01'. */
  base: string
  alt: string
  /** Tamaño de la versión de 1600 px (para reservar el espacio y elegir el encuadre). */
  width: number
  height: number
}

const ARCHITECTS = 'Adriana Russián · Alejandro Lucero · José Mario Wong'

export const PROJECTS = {
  title: 'Proyectos destacados',
  // Orden pedido por el cliente: Vecxel primero.
  items: [
    {
      id: 'vecxel',
      title: 'Duplicar la obra sin duplicar recursos',
      client: 'Comercializadora Vecxel',
      work: 'Stand Expo Gráfica 2023 + sede comercial',
      period: 'Octubre – diciembre 2023',
      year: '2023',
      location: 'Caracas',
      architects: ARCHITECTS,
      summary:
        'Remodelamos las oficinas de Vecxel y, con los materiales de esa misma obra, construimos su stand para la Expo Gráfica 2023.',
      body: [
        'En 2023 asumimos el reto de remodelar las oficinas de Vecxel, empresa caraqueña especializada en acrílicos. En pleno proceso surgió un nuevo encargo: diseñar su stand para la Expo Gráfica 2023, con una condición clave: reutilizar materiales de la obra para optimizar recursos.',
        'El resultado fue una estructura expuesta, ensamblada en obra y elevada en grúas hasta la terraza del CC Líder. Perfiles, paneles, piso vinílico, luminarias, tuberías y, por supuesto, acrílico, se transformaron en un espacio que albergó maquinaria de gran formato y zonas de atención al público. El stand reinterpretó el muestrario de Vecxel a escala 1:1, convirtiéndolo en marquesina de entrada, con barandas encastradas y dos pórticos que definían el recorrido.',
        'Tanto en el stand como en las oficinas, el acrílico no está #exhibIDO: se habita. Se convierte en muros, lámparas y superficies que delimitan áreas de trabajo, atención y espera.',
      ],
      images: [
        {
          base: 'images/proyectos/vecxel/obra-15',
          alt: 'Stand de Vecxel terminado: marquesina blanca con el logo, perfiles iluminados y la zona de máquinas al fondo',
          width: 1600,
          height: 1200,
        },
        {
          base: 'images/proyectos/vecxel/obra-13',
          alt: 'Frente del stand con el letrero «Bienvenidos», techo de acrílico espejado y máquinas de corte en exhibición',
          width: 1200,
          height: 1600,
        },
        {
          base: 'images/proyectos/vecxel/obra-11',
          alt: 'Pórtico de entrada al stand con el muestrario de acrílicos de colores suspendido bajo la estructura',
          width: 1200,
          height: 1600,
        },
        {
          base: 'images/proyectos/vecxel/obra-10',
          alt: 'Pórtico blanco iluminado con el logo de Vecxel y el arcoíris de láminas de acrílico colgando',
          width: 1200,
          height: 1600,
        },
        {
          base: 'images/proyectos/vecxel/obra-09',
          alt: 'Láminas de acrílico de todos los colores colgadas en degradado sobre la estructura del stand',
          width: 1200,
          height: 1600,
        },
        {
          base: 'images/proyectos/vecxel/obra-08',
          alt: 'Recepción del stand con el lema de Vecxel en un muro espejado y una cortadora láser en exhibición',
          width: 1200,
          height: 1600,
        },
        {
          base: 'images/proyectos/vecxel/obra-07',
          alt: 'Esquina del stand: columna de perfiles iluminados y panel negro con la marca Vecxel en vertical',
          width: 1200,
          height: 1600,
        },
        {
          base: 'images/proyectos/vecxel/obra-16',
          alt: 'Pantalla y cortadora láser bajo un techo de acrílico espejado que refleja el video',
          width: 1200,
          height: 1600,
        },
        {
          base: 'images/proyectos/vecxel/obra-17',
          alt: 'Perfiles metálicos con luz interior y el muestrario de colores al fondo del recorrido',
          width: 1200,
          height: 1600,
        },
        {
          base: 'images/proyectos/vecxel/obra-18',
          alt: 'Estructura expuesta del stand, perfiles con iluminación y láminas de acrílico translúcido',
          width: 1200,
          height: 1600,
        },
        {
          base: 'images/proyectos/vecxel/obra-01',
          alt: 'Montaje en la feria: pórticos de perfiles metálicos con el muestrario de acrílicos ya colgado',
          width: 1600,
          height: 900,
        },
        {
          base: 'images/proyectos/vecxel/obra-02',
          alt: 'Primera cercha de perfiles galvanizados armada en el piso del taller',
          width: 1200,
          height: 1600,
        },
        {
          base: 'images/proyectos/vecxel/obra-03',
          alt: 'Estructura del stand armada en el taller, con láminas de acrílico negro en primer plano',
          width: 1200,
          height: 1600,
        },
        {
          base: 'images/proyectos/vecxel/obra-04',
          alt: 'Pórtico de perfiles galvanizados en pie dentro del taller',
          width: 1200,
          height: 1600,
        },
        {
          base: 'images/proyectos/vecxel/obra-05',
          alt: 'Estructura completa del stand ensamblada a prueba en el taller',
          width: 1200,
          height: 1600,
        },
        {
          base: 'images/proyectos/vecxel/obra-06',
          alt: 'Recorrido interior de la estructura del stand durante el ensamblaje de prueba',
          width: 1200,
          height: 1600,
        },
        {
          base: 'images/proyectos/vecxel/obra-19',
          alt: 'Oficinas de Vecxel: muros blancos facetados con repisas y plantas, bajo luminarias lineales',
          width: 1200,
          height: 1600,
        },
        {
          base: 'images/proyectos/vecxel/obra-20',
          alt: 'Oficina cerrada con paneles de acrílico amarillo, del piso al techo',
          width: 1200,
          height: 1600,
        },
        {
          base: 'images/proyectos/vecxel/obra-21',
          alt: 'Oficina con muros de acrílico verde translúcido y puerta blanca',
          width: 1200,
          height: 1600,
        },
      ],
    },
    {
      id: 'diasa',
      title: 'Oficinas que respiran identidad de marca',
      client: 'Diasa',
      work: 'Sede comercial La California Norte',
      period: 'Agosto – diciembre 2024',
      year: '2024',
      location: 'Caracas',
      architects: ARCHITECTS,
      summary:
        'Un interiorismo que articula coworking, oficinas, terrazas, showroom y salas de reuniones bajo una misma narrativa espacial, con el acrílico como protagonista.',
      body: [
        'La remodelación de las oficinas de Diasa en Caracas fue una oportunidad para consolidar una imagen industrial fresca, vibrante e innovadora. Luego de intervenir sus sedes en Guatire, diseñamos un interiorismo que articula coworking, oficinas privadas, terrazas de usos múltiples, cocina, comedor, showroom y salas de reuniones, todo bajo una misma narrativa espacial.',
        'El acrílico se convirtió en protagonista: murales, señalética, pizarras y detalles que exploran sus posibilidades mediante corte láser. La obra "Las Velas", suspendida con guayas y tensores, da la bienvenida en la sala de espera del primer piso. El semicuero, la iluminación neutra y cálida, y los aportes gráficos en vinil completan una atmósfera elegante y funcional.',
        'Las terrazas, rebautizadas como "Oasis", integran vegetación como parte esencial del espacio, al igual que en interiores. El resultado: oficinas que no sólo representan a la marca, sino que la habitan.',
      ],
      images: [
        {
          base: 'images/proyectos/diasa/obra-01',
          alt: 'Showroom con muros azul marino, exhibidores blancos y estaciones de trabajo al fondo',
          width: 1600,
          height: 1067,
        },
        {
          base: 'images/proyectos/diasa/obra-02',
          alt: 'Vista amplia del showroom con pantallas, exhibidores iluminados y lámparas sobre riel',
          width: 1600,
          height: 1149,
        },
        {
          base: 'images/proyectos/diasa/obra-03',
          alt: 'Sala de reuniones con mesa de madera, sillas amarillas y paneles acústicos tapizados',
          width: 1600,
          height: 1067,
        },
        {
          base: 'images/proyectos/diasa/obra-04',
          alt: 'Área de trabajo abierta con puestos de oficina, ductos a la vista y muros de color',
          width: 1600,
          height: 1067,
        },
        {
          base: 'images/proyectos/diasa/obra-05',
          alt: 'Sala de espera con paneles colgantes de acrílico en azul, amarillo y blanco, y sillas Barcelona',
          width: 1034,
          height: 1600,
        },
        {
          base: 'images/proyectos/diasa/obra-06',
          alt: 'Terraza Oasis con mesas amarillas, bancas con vegetación y vista a la ciudad',
          width: 1600,
          height: 1067,
        },
        {
          base: 'images/proyectos/diasa/obra-07',
          alt: 'Puestos de trabajo con mural geométrico azul, amarillo y blanco al fondo',
          width: 1600,
          height: 1067,
        },
        {
          base: 'images/proyectos/diasa/obra-08',
          alt: 'Aula de capacitación con cielo raso de paneles de colores y pared amarilla',
          width: 1600,
          height: 1067,
        },
      ],
    },
    {
      id: 'zubr',
      title: 'Una oficina corporativa de ingeniería',
      client: 'Representaciones ZUBR',
      work: 'Oficina corporativa',
      // PENDIENTE del cliente: fecha de obra y año.
      period: 'Por confirmar',
      year: '—',
      location: 'Caracas',
      architects: ARCHITECTS,
      summary:
        'Una oficina que se resume en elegancia, practicidad y comodidad, con un espíritu alegre que contagia a quien la habita.',
      body: [
        '“En Representaciones ZUBR ca, hemos construido una NUEVA oficina corporativa de Ingeniería que se resume en Elegancia, Practicidad, con un alto grado de Comodidad y con un espíritu Alegre que embriaga a todos los trabajadores y visitantes.” — Gerencia, Representaciones ZUBR',
      ],
      images: [
        {
          base: 'images/proyectos/zubr/obra-01',
          alt: 'Área de trabajo abierta con estaciones blancas, muro amarillo con paneles colgantes y ventanales con vista a la montaña',
          width: 1600,
          height: 1066,
        },
        {
          base: 'images/proyectos/zubr/obra-02',
          alt: 'Recepción curva de madera con paneles colgantes verdes, blancos y negros, y una puerta amarilla al costado',
          width: 1600,
          height: 1066,
        },
        {
          base: 'images/proyectos/zubr/obra-03',
          alt: 'Estaciones de trabajo blancas con mamparas de vidrio y sillas negras, con la recepción curva al fondo',
          width: 1280,
          height: 1600,
        },
        {
          base: 'images/proyectos/zubr/obra-04',
          alt: 'Recepción curva de madera con paneles colgantes verdes y blancos, frente a un muro amarillo',
          width: 1600,
          height: 1066,
        },
        {
          base: 'images/proyectos/zubr/obra-05',
          alt: 'Planta en primer plano, con la recepción curva y los paneles colgantes de fondo',
          width: 1067,
          height: 1600,
        },
        {
          base: 'images/proyectos/zubr/obra-06',
          alt: 'Oficina abierta con escritorios blancos, sillas ergonómicas, ventanales y una pared amarilla con texto',
          width: 1600,
          height: 1066,
        },
        {
          base: 'images/proyectos/zubr/obra-07',
          alt: 'Dos sillones de cuero naranja y tela gris frente a un muro de molduras claras, con luz cálida',
          width: 910,
          height: 1600,
        },
      ],
    },
  ] satisfies Project[],
}

// ── Gran escala: video de fotos entre Proyectos y Reseñas ───────────────────
// Fotos de obra en curso: el carrusel avanza solo, como un video corto.
/** Trabajo remoto e internacional: planos y asesoría sin visita obligatoria al sitio. */
export const REMOTE = {
  titleStrong: 'Trabajamos',
  titleLight: 'más allá de la frontera',
  label: 'Asesoría remota e internacional',
  intro:
    'Un proyecto no tiene que estar en Caracas para trabajar con IDO. Desarrollamos planos y damos asesoría a clientes de otros países, con la misma metodología y el mismo rigor de siempre.',
  highlights: ['Proyectos fuera del país', 'Planos a distancia', 'Revisiones por videollamada'],
  services: [
    {
      title: 'Planos a distancia',
      text: 'Anteproyecto, arquitectura y planos de ejecución, con entregas digitales y revisiones por videollamada.',
    },
    {
      title: 'Agregar un plano',
      text: 'Un nivel nuevo, una ampliación o un cambio en un proyecto existente, sin necesidad de visitar el sitio.',
    },
    {
      title: 'Revisión y asesoría',
      text: 'Una segunda mirada a planos ajenos, coordinación técnica y criterios de diseño para decidir con información.',
    },
    {
      title: 'Visitas puntuales',
      text: 'Cuando la obra lo exige, programamos visitas de supervisión y acompañamos el resto del proceso a distancia.',
    },
  ],
  closing:
    'Si tu proyecto está en otra ciudad o en otro país, escríbenos: lo resolvemos con la misma metodología.',
}

export const LARGE_SCALE = {
  titleStrong: 'Construimos',
  titleLight: 'a gran escala',
  intro:
    'No sólo remodelamos. Coordinamos obras desde cero con equipos de gran escala —bombas de concreto, grúas y maquinaria pesada— y manejamos su logística en sitio.',
  label: 'Obras a gran escala',
  highlights: ['Obra desde cero', 'Equipos de gran escala', 'Logística en sitio'],
  video: {
    /** 16:9 para escritorio y 4:5 para celular (docs/guion-video-obra-real.md). */
    src: 'video/gran-escala.mp4',
    poster: 'video/gran-escala-poster.webp',
    mobile: { src: 'video/gran-escala-movil.mp4', poster: 'video/gran-escala-movil-poster.webp' },
    label:
      'Video: la bomba de concreto llega a la obra, la cuadrilla vacía y alisa la losa, levanta los muros, y la losa terminada se ve con Caracas y el Ávila al fondo',
  },
  images: [
    {
      base: 'images/gran-escala/bomba-01',
      alt: 'Camión con bomba de concreto de brazo extendido junto a una obra de dos niveles con estructura metálica en la azotea',
      width: 1600,
      height: 1200,
    },
    {
      base: 'images/gran-escala/bomba-02',
      alt: 'Brazo de la bomba de concreto suspendido sobre la losa mientras la cuadrilla con casco recibe la mezcla',
      width: 1200,
      height: 1600,
    },
    {
      base: 'images/gran-escala/bomba-03',
      alt: 'Brazo articulado de la bomba de concreto sobre la losa metálica de la obra, con obreros con casco',
      width: 1200,
      height: 1600,
    },
  ] satisfies ProjectImage[],
}

// ── Reseñas de Google (entre Gran escala y Prensa) ──────────────────────────
// Texto copiado de las reseñas públicas. Nombres acortados: nombre + inicial.
export interface Review {
  id: string
  author: string
  context: string
  text: string
  photo: { src: string; alt: string }
}

export const REVIEWS = {
  titleStrong: 'Lo que dicen',
  titleLight: 'nuestros clientes',
  rating: '5.0',
  ratingCount: 20,
  items: [
    {
      id: 'ven-juridica',
      author: 'Ven Jurídica',
      context: 'Remodelación de oficinas',
      text: 'Trabajé con IDO Arquitectura desde noviembre del 2022 con la intención de remodelar los espacios de la firma legal Ven Jurídica, el trabajo fue bueno, fresco y actual. Los acabados fueron de primera calidad y todo el equipo se encuentra muy contento con la reestructuración de los espacios.',
      photo: {
        src: 'images/resenas/ven-juridica.webp',
        alt: 'Sala de juntas con mesa de vidrio, sillas blancas y panel de madera en la pared',
      },
    },
    {
      id: 'veronica',
      author: 'Verónica G.',
      context: 'Remodelación de cocina',
      text: 'La empresa de arquitectura IDO hace un impecable trabajo. El año pasado mi esposo y yo acudimos a ellos para planear y ejecutar un proyecto en nuestra casa, la remodelación de la cocina.',
      photo: {
        src: 'images/resenas/veronica-cocina.webp',
        alt: 'Cocina con muebles lacados claros, encimera de granito oscuro y estufa de gas empotrada',
      },
    },
    {
      id: 'zubr',
      author: 'Florencio M.',
      context: 'Gerencia · Representaciones ZUBR',
      text: 'En Representaciones ZUBR ca, hemos construido una NUEVA oficina corporativa de Ingeniería que se resume en Elegancia, Practicidad, con un alto grado de Comodidad y con un espíritu Alegre que embriaga a todos los trabajadores y visitantes.',
      photo: {
        src: 'images/resenas/zubr-oficina.webp',
        alt: 'Oficina corporativa con paneles amarillos, estaciones de trabajo blancas y sillas negras',
      },
    },
    {
      id: 'oxana',
      author: 'Oxana D.',
      context: 'Construcción de vivienda',
      text: 'Excelente grupo de profesionales, 10000% recomendado… Gracias por acompañar a construir sueños.',
      photo: {
        src: 'images/resenas/oxana-casa.webp',
        alt: 'Fachada de piedra de una casa en construcción, con andamios y ventanas enrejadas',
      },
    },
  ] satisfies Review[],
}

// ── Prensa ──────────────────────────────────────────────────────────────────
export const PRESS = {
  titleStrong: 'Nuestras publicaciones',
  titleLight: 'en prensa',
  intro:
    'La revista Entre Rayas incluyó dos obras de IDO en su edición «Panorámica de la Arquitectura Venezolana II».',
  label: 'Publicados en',
  magazine: 'Entre Rayas',
  issue: 'Vol. 147 · Septiembre 2025 · pp. 82–83',
  cover: {
    src: 'images/prensa/portada',
    alt: 'Portada de la revista Entre Rayas número 147, septiembre de 2025: fachada de una casa contemporánea con el título «Panorámica de la Arquitectura Venezolana II»',
  },
  stamp: 'Publicado',
  open: 'Ver la página completa',
  articles: [
    {
      id: 'vecxel',
      page: 'p. 82',
      titleStrong: 'Duplicar la obra',
      titleLight: 'sin duplicar recursos',
      client: 'Vecxel · Stand Expo Gráfica 2023 y sede comercial',
      summary:
        'Remodelamos las oficinas de Vecxel y, con los materiales de esa misma obra, armamos su stand para la Expo Gráfica 2023.',
      image: {
        src: 'images/prensa/vecxel-p82',
        alt: 'Página 82 de Entre Rayas 147: artículo «Duplicar la obra sin duplicar recursos» sobre el stand y la sede de Vecxel, con fotos del stand de acrílicos de colores',
      },
    },
    {
      id: 'diasa',
      page: 'p. 83',
      titleStrong: 'Oficinas que respiran',
      titleLight: 'identidad de marca',
      client: 'Diasa · Sede comercial La California Norte',
      summary:
        'El interiorismo de las oficinas de Diasa en Caracas: coworking, showroom y terrazas «Oasis», con el acrílico como protagonista.',
      image: {
        src: 'images/prensa/diasa-p83',
        alt: 'Página 83 de Entre Rayas 147: artículo «Oficinas que respiran identidad de marca» sobre las oficinas de Diasa, con fotos de salas en azul y amarillo',
      },
    },
  ],
  citation:
    'IDO ARQUITECTURA. (2025). Duplicar la obra sin duplicar recursos. Entre Rayas, Volumen 147, p. 82 // Oficinas que respiran identidad de marca. Entre Rayas, Volumen 147, p. 83.',
}

// ── Contacto (lámina 11) ────────────────────────────────────────────────────
export const CONTACT = {
  titleStrong: '¿Tienes dudas?',
  titleLight: 'Conversemos.',
  intro: 'Cuéntanos qué quieres construir, remodelar o imaginar. Te respondemos personalmente.',
  form: {
    nameLabel: 'Tu nombre',
    typesLabel: 'Tipo de proyecto',
    typesHint: 'Opcional. Puedes marcar varios.',
    messageLabel: 'Cuéntanos tu idea',
    messagePlaceholder: 'Qué quieres hacer, dónde y para cuándo, más o menos.',
    submit: 'Enviar por WhatsApp',
    submitHint: 'Se abre WhatsApp con tu mensaje listo; sólo tienes que darle a enviar.',
    errors: {
      name: 'Dinos cómo te llamas para saber a quién responder.',
      message: 'Cuéntanos al menos un poco de tu idea (10 caracteres o más).',
    },
    success: {
      titleStrong: '¡Listo!',
      titleLight: 'Tu idea ya tiene denominación de origen.',
      body: 'Abrimos WhatsApp con tu mensaje. Si no se abrió, usa el botón de abajo.',
      reopen: 'Abrir WhatsApp de nuevo',
      reset: 'Escribir otro mensaje',
    },
    // Mientras falte COMPANY.whatsapp el formulario no puede enviar: se avisa y se ofrece Instagram.
    pendingNumber:
      'Estamos configurando nuestro WhatsApp. Mientras tanto, escríbenos por Instagram.',
  },
}

/** Texto que llega al WhatsApp del estudio. */
export function contactMessage({
  name,
  types,
  message,
}: {
  name: string
  types: string[]
  message: string
}): string {
  const lines = [`Hola IDO, soy ${name.trim()}.`]
  if (types.length) lines.push(`Proyecto: ${types.join(', ')}.`)
  lines.push('', message.trim())
  return lines.join('\n')
}

import { Txt } from '../core/lang';
import { ArtId } from './art';

export type ChapterId = 'branding' | 'social' | 'presentaciones' | 'fotografia';

export interface Chapter {
  id: ChapterId;
  title: Txt;
  intro: Txt;
}

export interface Project {
  slug: string;
  chapter: ChapterId;
  title: Txt;
  client: string;
  summary: Txt;
  deliverables: Txt;
  year?: string;
  cover: ArtId;
  /** Tono suave sobre el que se monta la portada en la grilla. */
  mat: string;
  /** Filas de la galería: cada fila se justifica a la misma altura. */
  rows: ArtId[][];
}

export const CHAPTERS: Chapter[] = [
  {
    id: 'branding',
    title: { es: 'Branding institucional', en: 'Institutional branding' },
    intro: {
      es: 'Campañas internas, invitaciones, guías y piezas editoriales que hablan con una sola voz de marca.',
      en: 'Internal campaigns, invitations, guidelines and editorial pieces that share one brand voice.',
    },
  },
  {
    id: 'social',
    title: { es: 'Social media', en: 'Social media' },
    intro: {
      es: 'Sistemas de publicaciones y stories pensados para leerse rápido y reconocerse al instante.',
      en: 'Post and story systems made to be read quickly and recognised at once.',
    },
  },
  {
    id: 'presentaciones',
    title: { es: 'Presentaciones corporativas', en: 'Corporate presentations' },
    intro: {
      es: 'Presentaciones para eventos internacionales y encuentros internos, de la portada al cierre.',
      en: 'Decks for international events and internal meetings, from opening slide to closing.',
    },
  },
  {
    id: 'fotografia',
    title: { es: 'Fotografía', en: 'Photography' },
    intro: {
      es: 'Retrato corporativo y cobertura de eventos.',
      en: 'Corporate portraits and event coverage.',
    },
  },
];

export const PROJECTS: Project[] = [
  {
    slug: 'fechas-conmemorativas',
    chapter: 'branding',
    title: { es: 'Fechas conmemorativas', en: 'Commemorative dates' },
    client: 'FONPLATA',
    summary: {
      es: 'Piezas para el Día Internacional de la Mujer, el Día del Trabajador y el Día de las Madres en Uruguay y Brasil. Cada fecha tiene su color; las fotos tipo polaroid del propio equipo las mantienen como una sola familia.',
      en: 'Pieces for International Women’s Day, Labour Day and Mother’s Day in Uruguay and Brazil. Each date has its own colour, while polaroid-style photos of the team keep them in one family.',
    },
    deliverables: { es: 'Campaña interna, 4 piezas', en: 'Internal campaign, 4 pieces' },
    cover: 'dia-mujer',
    mat: '#f4e1ea',
    rows: [
      ['dia-mujer', 'dia-trabajador'],
      ['madres-uruguay', 'maes-brasil'],
    ],
  },
  {
    slug: 'fonplata-en-marcha',
    chapter: 'branding',
    title: { es: 'FONPLATA en Marcha', en: 'FONPLATA en Marcha' },
    client: 'FONPLATA',
    summary: {
      es: 'Invitación y banner para un nuevo espacio de encuentro institucional, transmitido a la sede y a las oficinas país. Dos versiones de color para dos formatos, con la misma jerarquía: qué es, cuándo y a qué hora en cada país.',
      en: 'Invitation and banner for a new institutional gathering, streamed to headquarters and country offices. Two colour versions for two formats with the same hierarchy: what it is, when, and at what time in each country.',
    },
    deliverables: { es: 'Save the date y banner', en: 'Save the date and banner' },
    year: '2026',
    cover: 'marcha-invitacion',
    mat: '#f7e0e0',
    rows: [['marcha-invitacion', 'marcha-banner']],
  },
  {
    slug: 'plataforma-engage',
    chapter: 'branding',
    title: { es: 'Guía de la plataforma Engage', en: 'Engage platform guide' },
    client: 'FONPLATA',
    summary: {
      es: 'Guía de uso de la red interna del Banco. Convierte los lineamientos en páginas de lectura corta: principios, comunidades y qué publicar en cada espacio.',
      en: 'User guide for the Bank’s internal network. It turns guidelines into short-read pages: principles, communities and what to post in each space.',
    },
    deliverables: { es: 'Guía editorial', en: 'Editorial guide' },
    cover: 'engage-portada',
    mat: '#e1ebf8',
    rows: [
      ['engage-portada', 'engage-principios'],
      ['engage-comunidades', 'engage-storyline', 'engage-cierre'],
    ],
  },
  {
    slug: 'agua-alternativa',
    chapter: 'branding',
    title: { es: 'Agua alternativa', en: 'Alternative water' },
    client: 'FONPLATA, IHE Delft',
    summary: {
      es: 'Identidad gráfica del side event sobre estrés hídrico en la Semana del Agua. Azul profundo, líneas de agua y un acento amarillo que se repiten en la pieza central, el panel y las invitaciones.',
      en: 'Graphics for the side event on water stress at Semana del Agua. Deep blue, water lines and a yellow accent run through the key visual, the panel piece and the invitations.',
    },
    deliverables: { es: 'Identidad de evento, 4 piezas', en: 'Event graphics, 4 pieces' },
    cover: 'agua-central',
    mat: '#dfe7ee',
    rows: [
      ['agua-central', 'agua-panel'],
      ['agua-planta', 'agua-manos'],
    ],
  },
  {
    slug: 'hojas-pais',
    chapter: 'branding',
    title: { es: 'Hojas País: Uruguay', en: 'Country Sheets: Uruguay' },
    client: 'FONPLATA',
    summary: {
      es: 'Documento de cuatro páginas que resume la cartera del Banco en Uruguay. Gráficos, cifras clave e íconos ordenados en una retícula para que la información financiera se entienda de un vistazo.',
      en: 'Four-page document summarising the Bank’s portfolio in Uruguay. Charts, key figures and icons sit on a grid so the financial information reads at a glance.',
    },
    deliverables: { es: 'Diseño editorial e infografía', en: 'Editorial design and infographics' },
    year: '2025',
    cover: 'pais-1',
    mat: '#dfeaf0',
    rows: [
      ['pais-1', 'pais-2'],
      ['pais-3', 'pais-4'],
    ],
  },
  {
    slug: 'mercosur-fexpocruz',
    chapter: 'branding',
    title: { es: 'MERCOSUR en la Fexpocruz', en: 'MERCOSUR at Fexpocruz' },
    client: 'FONPLATA, Consulado General de Brasil',
    summary: {
      es: 'Invitación y pantallas para el cóctel «Un brindis por la integración», con las piezas aplicadas en el escenario y el podio del evento.',
      en: 'Invitation and screens for the cocktail “A toast to integration”, with the pieces in use on the event’s stage and podium.',
    },
    deliverables: { es: 'Invitación, pantallas y cobertura', en: 'Invitation, screens and coverage' },
    year: '2025',
    cover: 'mercosur-invitacion',
    mat: '#e4e6f3',
    rows: [
      ['mercosur-invitacion'],
      ['mercosur-pantalla-1', 'mercosur-pantalla-2'],
      ['mercosur-foto-1', 'mercosur-foto-2'],
    ],
  },
  {
    slug: 'trayectorias-que-inspiran',
    chapter: 'branding',
    title: { es: 'Trayectorias que inspiran', en: 'Inspiring careers' },
    client: 'FONPLATA',
    summary: {
      es: 'Afiche para una charla virtual en el marco del 8M. Cuatro retratos en pares, una paleta cálida y un sello de café que invita a una conversación cercana.',
      en: 'Poster for a virtual talk held around International Women’s Day. Four paired portraits, a warm palette and a coffee stamp that invites a close conversation.',
    },
    deliverables: { es: 'Afiche digital', en: 'Digital poster' },
    year: '2026',
    cover: 'trayectorias',
    mat: '#f6e3e6',
    rows: [['trayectorias']],
  },
  {
    slug: '52-anos',
    chapter: 'branding',
    title: { es: '52 años', en: '52 years' },
    client: 'FONPLATA',
    summary: {
      es: 'Gráfica de aniversario e invitación al encuentro. El número se cruza con una palabra manuscrita y unas ondas finas acompañan el lema «Evolucionando juntos para amplificar el futuro».',
      en: 'Anniversary graphic and invitation. The number meets a handwritten word, and fine waves accompany the motto “Evolving together to amplify the future”.',
    },
    deliverables: { es: 'Marca de aniversario e invitación', en: 'Anniversary mark and invitation' },
    year: '2026',
    cover: '52-marca',
    mat: '#f8e1df',
    rows: [['52-marca', '52-encuentro']],
  },
  {
    slug: 'cop30-redes',
    chapter: 'social',
    title: { es: 'COP30 en redes', en: 'COP30 on social' },
    client: 'FONPLATA',
    summary: {
      es: 'Anuncios del side event de FONPLATA en la Zona Azul de la COP30, en Belém. Ponentes y organizaciones aliadas ordenados sobre la imagen del río, en versión vertical y horizontal.',
      en: 'Announcements for FONPLATA’s side event in the COP30 Blue Zone, in Belém. Participants and partner organisations arranged over an image of the river, in vertical and horizontal versions.',
    },
    deliverables: { es: 'Publicaciones, 3 formatos', en: 'Posts, 3 formats' },
    year: '2025',
    cover: 'cop30-vertical',
    mat: '#e3ebe0',
    rows: [['cop30-vertical'], ['cop30-horizontal', 'cop30-panel']],
  },
  {
    slug: 'voceria-institucional',
    chapter: 'social',
    title: { es: 'Vocería institucional', en: 'Institutional voices' },
    client: 'FONPLATA',
    summary: {
      es: 'Piezas para la participación de las autoridades del Banco en el OPEC Fund Development Forum de Viena y en la Semana de la Energía: una de anuncio y otra de cita.',
      en: 'Pieces for the Bank’s leadership at the OPEC Fund Development Forum in Vienna and at Semana de la Energía: one announcement and one quote.',
    },
    deliverables: { es: 'Publicaciones cuadradas', en: 'Square posts' },
    cover: 'opec',
    mat: '#dfe6f5',
    rows: [['opec', 'energia']],
  },
  {
    slug: 'piel-humana',
    chapter: 'social',
    title: { es: 'Piel Humana', en: 'Piel Humana' },
    client: 'Piel Humana, Centro de Atención Psicológica',
    summary: {
      es: 'Sistema de contenidos para un centro de psicología. Amarillo y negro, titulares directos y fotografía cercana para hablar de salud mental sin solemnidad, en el feed y en stories.',
      en: 'Content system for a psychology centre. Yellow and black, direct headlines and approachable photography to talk about mental health without solemnity, in feed and stories.',
    },
    deliverables: { es: 'Feed y stories, 9 piezas', en: 'Feed and stories, 9 pieces' },
    cover: 'piel-lista',
    mat: '#f7f0d2',
    rows: [
      ['piel-lista', 'piel-club'],
      ['piel-agenda', 'piel-pareja', 'piel-taller'],
      ['piel-experiencias', 'piel-ex', 'piel-tcc', 'piel-conversacion'],
    ],
  },
  {
    slug: 'presentacion-agua-alternativa',
    chapter: 'presentaciones',
    title: { es: 'Agua alternativa', en: 'Alternative water' },
    client: 'FONPLATA, IHE Delft',
    summary: {
      es: 'Presentación del side event en la Semana del Agua: portada, bienvenida, panel, separadores por ponente y cierre, con la misma gráfica de las invitaciones.',
      en: 'Deck for the side event at Semana del Agua: opening, welcome, panel, speaker dividers and closing, using the same graphics as the invitations.',
    },
    deliverables: { es: 'Presentación, 7 láminas', en: 'Deck, 7 slides' },
    cover: 'pres-agua-1',
    mat: '#dfe7ee',
    rows: [
      ['pres-agua-1'],
      ['pres-agua-2', 'pres-agua-3'],
      ['pres-agua-4', 'pres-agua-5'],
      ['pres-agua-6', 'pres-agua-7'],
    ],
  },
  {
    slug: 'presentacion-cop30',
    chapter: 'presentaciones',
    title: { es: 'Water Resilience, COP30', en: 'Water Resilience, COP30' },
    client: 'FONPLATA',
    summary: {
      es: 'Presentación en inglés para el side event de la COP30: apertura, dos paneles, perfiles de ponentes y cierre con acceso a la agenda del Banco.',
      en: 'English-language deck for the COP30 side event: opening remarks, two panels, speaker profiles and a closing slide that links to the Bank’s agenda.',
    },
    deliverables: { es: 'Presentación, 7 láminas', en: 'Deck, 7 slides' },
    year: '2025',
    cover: 'pres-cop-1',
    mat: '#e3ebe0',
    rows: [
      ['pres-cop-1'],
      ['pres-cop-2', 'pres-cop-3'],
      ['pres-cop-4', 'pres-cop-5'],
      ['pres-cop-6', 'pres-cop-7'],
    ],
  },
  {
    slug: 'presentacion-en-marcha',
    chapter: 'presentaciones',
    title: { es: 'Visión compartida', en: 'Shared vision' },
    client: 'FONPLATA',
    summary: {
      es: 'Presentación del encuentro FONPLATA en Marcha. Una plantilla para cuatro áreas: encabezado rojo, mensaje principal a la izquierda e ilustración isométrica a la derecha.',
      en: 'Deck for the FONPLATA en Marcha meeting. One template for four departments: red header, key message on the left and isometric illustration on the right.',
    },
    deliverables: { es: 'Presentación, 6 láminas', en: 'Deck, 6 slides' },
    year: '2026',
    cover: 'pres-marcha-1',
    mat: '#f7e0e0',
    rows: [
      ['pres-marcha-1'],
      ['pres-marcha-2', 'pres-marcha-3'],
      ['pres-marcha-4', 'pres-marcha-5'],
      ['pres-marcha-6'],
    ],
  },
  {
    slug: 'retrato-corporativo',
    chapter: 'fotografia',
    title: { es: 'Retrato corporativo', en: 'Corporate portraits' },
    client: 'FONPLATA',
    summary: {
      es: 'Sesión de retrato institucional en tres encuadres: plano medio, sentado y con las banderas de los países miembros.',
      en: 'Institutional portrait session in three framings: medium shot, seated, and with the flags of the member countries.',
    },
    deliverables: { es: 'Sesión fotográfica', en: 'Photo session' },
    cover: 'retrato-2',
    mat: '#ebe8e5',
    rows: [['retrato-2', 'retrato-3'], ['retrato-1']],
  },
  {
    slug: 'cobertura-de-eventos',
    chapter: 'fotografia',
    title: { es: 'Cobertura de eventos', en: 'Event coverage' },
    client: 'DMI',
    summary: {
      es: 'Cobertura del Taller de Planificación de Implantes y Manejo de Software Tomográfico: grupo, interacción y retratos de participantes.',
      en: 'Coverage of a workshop on implant planning and tomography software: group, interaction and participant portraits.',
    },
    deliverables: { es: 'Cobertura fotográfica', en: 'Event photography' },
    cover: 'evento-2',
    mat: '#e4e7ee',
    rows: [
      ['evento-1', 'evento-2'],
      ['evento-3', 'evento-4'],
    ],
  },
];

export const projectsOf = (id: ChapterId): Project[] => PROJECTS.filter((p) => p.chapter === id);

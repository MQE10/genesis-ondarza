import { Txt } from '../core/lang';
import { ArtId } from './art';

export const CONTACT = {
  email: 'genesis.ondarza@gmail.com',
  phone: '+591 65001585',
  phoneHref: 'tel:+59165001585',
  linkedin: 'linkedin.com/in/gondarza',
  linkedinHref: 'https://www.linkedin.com/in/gondarza',
  cv: 'cv-genesis-ondarza.pdf',
};

export const ABOUT: Txt[] = [
  {
    es: 'Mi camino comenzó en la comunicación multimedia y fue llevándome hacia el diseño gráfico, donde encontré una forma de unir dos cosas que disfruto: pensar estratégicamente y crear visualmente.',
    en: 'My journey began in Multimedia Communication and gradually led me toward Graphic Design, where I found a way to bring together two things I truly enjoy: strategic thinking and visual creativity.',
  },
  {
    es: 'A través de mis proyectos exploro el branding, la comunicación visual, el diseño editorial y el contenido digital, buscando que cada pieza tenga una intención detrás de lo que vemos.',
    en: 'Through my work, I explore branding, visual communication, editorial design, and digital content, always looking for the intention behind what we see.',
  },
];

export interface Job {
  dates: Txt;
  org: string;
  role: Txt;
  logo?: ArtId;
  points: Txt[];
  figures?: { value: string; label: Txt }[];
}

export const JOBS: Job[] = [
  {
    dates: { es: '2024 – 2026', en: '2024 – 2026' },
    org: 'FONPLATA, Banco de Desarrollo',
    role: { es: 'Pasante de Comunicación y Diseño Gráfico', en: 'Communications and Graphic Design Intern' },
    logo: 'logo-fonplata',
    figures: [
      { value: '30', label: { es: 'piezas gráficas al mes, en promedio', en: 'graphic pieces a month, on average' } },
      { value: '15', label: { es: 'boletines para 140 funcionarios', en: 'newsletters for 140 employees' } },
      { value: '20', label: { es: 'eventos con foto y video', en: 'events with photo and video' } },
      { value: '5', label: { es: 'países donde opera el Banco', en: 'countries where the Bank operates' } },
    ],
    points: [
      {
        es: 'Campañas internas, eventos corporativos y materiales institucionales alineados con la identidad visual del Banco.',
        en: 'Internal campaigns, corporate events and institutional materials aligned with the Bank’s visual identity.',
      },
      {
        es: 'Diseño multimedia de la campaña «El agua es la clave» para la participación del Banco en la COP30.',
        en: 'Multimedia design for the “El agua es la clave” campaign for the Bank’s participation in COP30.',
      },
    ],
  },
  {
    dates: { es: '2024 – Actualidad', en: '2024 – Present' },
    org: 'Fi.studio, Finance and Tech',
    role: { es: 'Coordinadora de Comunicación', en: 'Communications Coordinator' },
    logo: 'logo-fistudio',
    points: [
      {
        es: 'Estrategia de comunicación, branding y campañas digitales de un programa de educación financiera para mujeres jóvenes, financiado por la Embajada de Estados Unidos en Bolivia.',
        en: 'Communication strategy, branding and digital campaigns for a financial education programme for young women, funded by the U.S. Embassy in Bolivia.',
      },
      {
        es: '3 campañas y 11 eventos y talleres junto a un equipo de 10 profesionales.',
        en: '3 campaigns and 11 events and workshops with a team of 10 professionals.',
      },
    ],
  },
  {
    dates: { es: '2023 – 2024', en: '2023 – 2024' },
    org: 'Federación de Cañeros Santa Cruz',
    role: { es: 'Pasante de Comunicación', en: 'Communications Intern' },
    points: [
      {
        es: 'Línea editorial de la revista El Cañaveral en sus dos primeras versiones, contenido para redes y cobertura de 9 eventos.',
        en: 'Editorial line for the first two editions of El Cañaveral magazine, social content and coverage of 9 events.',
      },
    ],
  },
  {
    dates: { es: '2021 – 2022', en: '2021 – 2022' },
    org: 'FEGASACRUZ, Federación de Ganaderos',
    role: { es: 'Pasante de Comunicación', en: 'Communications Intern' },
    logo: 'logo-fegasacruz',
    points: [
      {
        es: '10 videos institucionales, unas 15 publicaciones al mes y apoyo en 2 campañas digitales.',
        en: '10 institutional videos, around 15 posts a month and support on 2 digital campaigns.',
      },
    ],
  },
  {
    dates: { es: '2020', en: '2020' },
    org: 'Gobierno Autónomo Departamental de Santa Cruz',
    role: { es: 'Pasante de Comunicación', en: 'Communications Intern' },
    logo: 'logo-scz',
    points: [
      {
        es: 'Contenido para redes sociales, monitoreo de noticias y archivo documental.',
        en: 'Social media content, news monitoring and document archives.',
      },
    ],
  },
];

export const SKILLS: { title: Txt; items: Txt[] }[] = [
  {
    title: { es: 'Herramientas', en: 'Tools' },
    items: [
      'Adobe Illustrator',
      'Adobe Photoshop',
      'Adobe InDesign',
      'Figma',
      'Canva',
      'Premiere y CapCut|Premiere and CapCut',
    ].map(pair),
  },
  {
    title: { es: 'Especialidades', en: 'Strengths' },
    items: [
      'Identidad visual|Visual identity',
      'Diseño editorial|Editorial design',
      'Contenido para redes|Social content',
      'Presentaciones|Presentations',
      'Fotografía institucional|Institutional photography',
      'Edición de video|Video editing',
    ].map(pair),
  },
  {
    title: { es: 'Formación', en: 'Education' },
    items: [
      'Diplomado en Diseño Gráfico Digital, UDI, 2026|Diploma in Digital Graphic Design, UDI, 2026',
      'Diplomado en Content & Community Manager, NUR, 2023|Diploma in Content & Community Management, NUR, 2023',
      'Licenciatura en Comunicación Multimedia Estratégica, UEB, 2023|Degree in Strategic Multimedia Communication, UEB, 2023',
    ].map(pair),
  },
  {
    title: { es: 'Idiomas', en: 'Languages' },
    items: [
      'Español|Spanish',
      'Portugués, avanzado|Portuguese, advanced',
      'Inglés, intermedio|English, intermediate',
    ].map(pair),
  },
];

function pair(s: string): Txt {
  const [es, en = es] = s.split('|');
  return { es, en };
}

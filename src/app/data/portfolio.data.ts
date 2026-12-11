// Single source of truth for portfolio content (from the CV, December 2026).
// Components only read from here.

export interface Project {
  title: string;
  /** Name printed on the darkroom test strip. */
  short: string;
  description: string;
  tags: string[];
  category: 'web' | 'fullstack' | 'frontend';
  github?: string;
  demo?: string;
  /** Multi-repo projects (microservices): one link per repo, named by its role. */
  repos?: { label: string; url: string }[];
  /** Screenshot (or video poster) under public/works. */
  shot?: string;
  /** Short muted loop of the project working, played when you stand at the work. */
  video?: string;
}

/** A career stage, shown as a print drying on the line. */
export interface Revision {
  period: string;
  title: string;
  place: string;
  change: string;
  stage: string;
  /** Print caption: big line and small line. */
  short: string;
  sub: string;
}

export interface SkillGroup {
  group: string;
  items: string[];
}

export const profile = {
  name: 'Martina Tahir',
  role: 'Desarrolladora fullstack junior',
  location: 'Córdoba, Argentina',
  email: 'tahirmartinanicole@gmail.com',
  github: 'https://github.com/MartuTahir',
  githubAcademic: 'https://github.com/martinatahir',
  linkedin: 'https://www.linkedin.com/in/martina-tahir',
  summary:
    'Trabajo con Java, Spring Boot, .NET y Angular. Terminé de cursar la Tecnicatura Universitaria en Programación en la UTN FRC y me queda la tesis para recibirme. Uso agentes de IA y estándares de código para automatizar procesos, y busco sumarme a un equipo multidisciplinario donde seguir creciendo.',
};

export const kindLabel: Record<Project['category'], string> = {
  fullstack: 'Full stack',
  web: 'Web',
  frontend: 'Frontend',
};

// Strongest first: the gallery is walked in this order.
export const projects: Project[] = [
  {
    title: 'AulaQuest',
    short: 'AulaQuest',
    description:
      'Plataforma de educación gamificada, proyecto integrador de la UTN FRC: 110 estudiantes en 12 equipos de microservicios. Desarrollé el servicio de usuarios (roles, segundo factor, tokens, outbox sobre Kafka) y el API gateway (JWT con JWKS, rate limiting, circuit breakers), y lideré el equipo de UX/UI en Angular.',
    tags: ['Spring Boot', 'MySQL', 'Redis', 'Kafka', 'Eureka', 'Angular'],
    category: 'fullstack',
    repos: [
      { label: 'Frontend', url: 'https://github.com/MartuTahir/2026-PIV-TPI-FE' },
      { label: 'Usuarios', url: 'https://github.com/MartuTahir/tpi-users' },
      { label: 'API gateway', url: 'https://github.com/MartuTahir/tpi-api-gateway' },
      { label: 'Docker Compose', url: 'https://github.com/MartuTahir/tpi-system-compose' },
    ],
    shot: 'works/aulaquest-poster.jpg',
    video: 'works/aulaquest.mp4',
  },
  {
    title: 'Pokémon TCG',
    short: 'Pokémon TCG',
    description:
      'Juego de cartas para dos jugadores en tiempo real por WebSockets. Motor de reglas aislado en el backend (validación de mazos, daño, estados, turnos y condiciones de victoria), cartas de pokemontcg.io con caché local y tests con JUnit, Mockito y Playwright. Trabajo integrador de Programación III (UTN FRC).',
    tags: ['Java 21', 'Spring Boot', 'Angular', 'PostgreSQL', 'WebSockets'],
    category: 'fullstack',
    github: 'https://github.com/MartuTahir/tpi-pokemon-2w2-04',
    demo: 'https://pokemontcg-live-murc.onrender.com/',
    shot: 'works/pokemon-tcg-poster.jpg',
    video: 'works/pokemon-tcg.mp4',
  },
  {
    title: 'Sistema de administración de cine',
    short: 'Cine',
    description:
      'API REST en .NET para gestión de productos y entradas, con endpoints CRUD e integración con SQL Server. Arquitectura en capas y patrones de diseño.',
    tags: ['C#', '.NET', 'SQL Server', 'Chart.js', 'JWT'],
    category: 'fullstack',
    github: 'https://github.com/MartuTahir/PIPORAMA_FRONTEND',
    shot: 'works/sistema-cine-poster.jpg',
    video: 'works/sistema-cine.mp4',
  },
  {
    title: 'Gestión de pedidos',
    short: 'Pedidos',
    description:
      'API REST en .NET para productos, pedidos, carrito y cola de pedidos en tiempo real, con MongoDB y Redis. Arquitectura en capas y patrones de diseño.',
    tags: ['.NET', 'MongoDB', 'Redis', 'JavaScript', 'Tailwind'],
    category: 'web',
    github: 'https://github.com/421483JMT/CrustaceoCascarudo_Back',
    shot: 'works/gestion-pedidos-poster.jpg',
    video: 'works/gestion-pedidos.mp4',
  },
  {
    title: 'Chat Bot AI',
    short: 'Chat Bot AI',
    description:
      'Chat bot para charlar y hacer preguntas, con integración de IA para respuestas automáticas.',
    tags: ['React', 'JavaScript', 'CSS', 'Node.js'],
    category: 'fullstack',
    github: 'https://github.com/MartuTahir/Chat-Bot-IA',
    demo: 'https://chatbotconia.netlify.app/',
    shot: 'works/chat-bot-ai.jpg',
  },
  {
    title: 'E-commerce Hamburguesería',
    short: 'E-commerce',
    description:
      'Tienda online con catálogo, carrito y orden simulada. Firebase para autenticación y datos.',
    tags: ['React', 'API REST', 'CSS', 'Firebase'],
    category: 'frontend',
    github: 'https://github.com/MartuTahir/e-commerce-hamburgueseria',
    shot: 'works/hamburgueseria-novedades.jpg',
  },
  {
    title: 'Weather App',
    short: 'Weather App',
    description: 'Dashboard del clima con pronóstico extendido de la ubicación que selecciones.',
    tags: ['JavaScript', 'OpenWeather API', 'CSS3', 'React'],
    category: 'web',
    github: 'https://github.com/MartuTahir/Weather-App',
    demo: 'https://clima-app-m.netlify.app/',
    shot: 'works/weather-app.jpg',
  },
];

// Oldest first: exposure, development, fixing, today.
export const revisions: Revision[] = [
  {
    period: '2021–2024',
    title: 'Tecnicatura en Informática',
    place: 'E.S.E.T.P n° 760 “Guardacostas Río Iguazú”',
    change: 'Formación técnica secundaria en informática, en Comodoro Rivadavia.',
    stage: 'EXPONER',
    short: 'Técnica en Informática',
    sub: 'E.S.E.T.P n° 760',
  },
  {
    period: '2022–2023',
    title: 'Desarrollo FrontEnd React Flex',
    place: 'Coderhouse',
    change: 'JavaScript, HTML/CSS y primeros pasos en React.',
    stage: 'REVELAR',
    short: 'Coderhouse',
    sub: 'Frontend React Flex',
  },
  {
    period: '2023–2024',
    title: 'Robótica competitiva y primera pasantía',
    place: 'Club de Robótica · Electrotics',
    change:
      'Lideré un equipo en la planificación y creación de proyectos de robótica competitiva. Pasantía en instalación y mantenimiento de software y hardware.',
    stage: 'REVELAR',
    short: 'Robótica y pasantía',
    sub: 'Club de Robótica · Electrotics',
  },
  {
    period: '2024–2026',
    title: 'Tecnicatura Universitaria en Programación',
    place: 'UTN FRC',
    change: 'Cursada completa. Me queda la tesis para recibirme.',
    stage: 'FIJAR',
    short: 'UTN FRC',
    sub: 'Tecnicatura en Programación',
  },
  {
    period: '2026',
    title: 'Liderar, además de programar',
    place: 'UTN FRC · AulaQuest',
    change:
      'Colaboré en la coordinación de mi equipo de desarrollo y lideré el de UX/UI: organicé las dailies y ceremonias de Scrum, armé sprints, repartí tareas, revisé PRs y fui el nexo con otros equipos.',
    stage: 'HOY',
    short: 'Proyecto Integrador',
    sub: 'Liderazgo y UX/UI',
  },
];

export const skills: SkillGroup[] = [
  { group: 'Backend', items: ['Java', 'Spring Boot', '.NET Core', '.NET Framework', 'APIs REST', 'Microservicios', 'Eureka'] },
  { group: 'Frontend', items: ['Angular', 'TypeScript', 'JavaScript', 'HTML5', 'CSS3', 'React', 'Tailwind'] },
  { group: 'Lenguajes', items: ['Java', 'C#', 'TypeScript', 'JavaScript'] },
  { group: 'Datos y mensajería', items: ['MySQL', 'SQL Server', 'MongoDB', 'Redis', 'Apache Kafka', 'Flyway'] },
  {
    group: 'Seguridad y resiliencia',
    items: ['JWT/JWKS', 'OAuth (GitHub)', 'Segundo factor', 'Rate limiting', 'Circuit breakers', 'Patrón outbox', 'OpenAPI'],
  },
  { group: 'Herramientas', items: ['Git', 'GitHub', 'IA (MCPs, skills, agentes)'] },
];

export const softSkills = [
  'Liderazgo',
  'Trabajo en equipo',
  'Pensamiento analítico',
  'Proactividad',
  'Comunicación',
  'Resolución de problemas',
];

export const languages = 'Español nativo · Inglés intermedio';

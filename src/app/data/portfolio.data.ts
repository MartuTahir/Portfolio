// Single source of truth for portfolio content. Content is placeholder truth:
// it will be rewritten, so components only read from here.

export interface Project {
  title: string;
  description: string;
  tags: string[];
  category: 'web' | 'fullstack' | 'frontend';
  github: string;
  demo?: string;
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

export const profile = {
  name: 'Martina Tahir',
  role: 'Desarrollo de Software',
  location: 'Córdoba, Argentina',
  email: 'tahirmartinanicole@gmail.com',
  github: 'https://github.com/MartuTahir',
  linkedin: 'https://www.linkedin.com/in/martina-tahir-91169a266/',
  summary:
    'Futura programadora apasionada por crear experiencias web únicas y atractivas. Encaminada en aprendizaje continuo y mejora constante.',
};

export const kindLabel: Record<Project['category'], string> = {
  fullstack: 'Full stack',
  web: 'Web',
  frontend: 'Frontend',
};

export const projects: Project[] = [
  {
    title: 'Cine Dashboard',
    description:
      'Panel de administración para cine con gestión de productos, entradas y estadísticas en tiempo real.',
    tags: ['C#', '.NET', 'SQL Server', 'Chart.js', 'JWT'],
    category: 'fullstack',
    github: 'https://github.com/MartuTahir/PIPORAMA_FRONTEND',
  },
  {
    title: 'Gestión de pedidos',
    description:
      'Productos, pedidos, carritos y cola en tiempo real para cocina, con persistencia dual MongoDB + Redis.',
    tags: ['JavaScript', 'Tailwind', '.NET', 'MongoDB', 'Redis'],
    category: 'web',
    github: 'https://github.com/421483JMT/CrustaceoCascarudo_Back',
  },
  {
    title: 'Chat Bot AI',
    description:
      'Chat bot para charlar y hacer preguntas, con integración de IA para respuestas automáticas.',
    tags: ['React', 'JavaScript', 'CSS', 'Node.js'],
    category: 'fullstack',
    github: 'https://github.com/MartuTahir/Chat-Bot-IA',
    demo: 'https://chatbotconia.netlify.app/',
  },
  {
    title: 'E-commerce Hamburguesería',
    description:
      'Tienda online con catálogo, carrito y orden simulada. Firebase para autenticación y datos.',
    tags: ['React', 'API REST', 'CSS', 'Firebase'],
    category: 'frontend',
    github: 'https://github.com/MartuTahir/e-commerce-hamburgueseria',
    demo: 'https://hamburgueseria-44244.firebaseapp.com/',
  },
  {
    title: 'Weather App',
    description: 'Dashboard del clima con pronóstico extendido de la ubicación que selecciones.',
    tags: ['JavaScript', 'OpenWeather API', 'CSS3', 'React'],
    category: 'web',
    github: 'https://github.com/MartuTahir/Weather-App',
    demo: 'https://clima-app-m.netlify.app/',
  },
  {
    title: 'Mundo de Cachorros',
    description: 'Plataforma informativa sobre perros con datos de razas y cuidados.',
    tags: ['JavaScript', 'Bootstrap', 'CSS'],
    category: 'frontend',
    github: 'https://github.com/MartuTahir/DESAFIO',
    demo: 'https://mundodecachorros.netlify.app/#inicio',
  },
  {
    title: 'Portfolio Interactivo',
    description: 'Este portfolio, hecho con Angular 21.',
    tags: ['Angular', 'TypeScript', 'SCSS'],
    category: 'frontend',
    github: 'https://github.com/MartuTahir/Portfolio',
    demo: 'https://portfoliotahirm.netlify.app/',
  },
  {
    title: 'Gif App',
    description: 'Aplicación para buscar gifs animados, con integración de API.',
    tags: ['React', 'API REST', 'CSS'],
    category: 'frontend',
    github: 'https://github.com/MartuTahir/Gif-App',
    demo: 'https://gif-search-app-mt.netlify.app/',
  },
];

// Oldest first: exposure, development, fixing, today.
export const revisions: Revision[] = [
  {
    period: '2022–2023',
    title: 'Desarrollo Web Frontend React Flex',
    place: 'Coderhouse',
    change: 'JavaScript, HTML/CSS y primeros pasos en React.',
    stage: 'EXPONER',
    short: 'Coderhouse',
    sub: 'Frontend React Flex',
  },
  {
    period: '2023–hoy',
    title: 'Proyectos personales',
    place: 'Autodidacta',
    change: 'Apps con React, Angular y C#. Bases de datos y APIs REST.',
    stage: 'REVELAR',
    short: 'Proyectos personales',
    sub: 'React, Angular y C#',
  },
  {
    period: '2024',
    title: 'Introducción a la IA y Prompt Engineering',
    place: 'EducaciónIT',
    change: 'Fundamentos de IA, aprendizaje automático y prompt engineering.',
    stage: 'REVELAR',
    short: 'EducaciónIT',
    sub: 'IA y Prompt Engineering',
  },
  {
    period: '2024–hoy',
    title: 'Tecnicatura en Programación',
    place: 'UTN FRC',
    change: 'Desarrollo de software, algoritmos, estructuras de datos y metodologías.',
    stage: 'FIJAR',
    short: 'UTN FRC',
    sub: 'Tecnicatura en Programación',
  },
  {
    period: '2025',
    title: 'IA como herramienta estratégica para diseñadores de software',
    place: 'UTN FRC',
    change: 'IA para optimizar procesos, mejorar la calidad del código y acelerar proyectos.',
    stage: 'HOY',
    short: 'IA estratégica',
    sub: 'UTN FRC',
  },
];

// Configuración central del sitio jvieradev
export const SITE = {
  author: 'José Viera',
  title: 'José Viera | Ingeniero de Software',
  description: 'Portafolio y Blog.',
  url: 'https://jviera.github.io',
  avatar: '/avatar.jpg',
  role: {
    es: 'Ingeniero de Software',
    en: 'Software Engineer',
  },
  bio: {
    es: 'Autodidacta, pragmático y apasionado por la tecnología, con un interés particular en el análisis, diseño y desarrollo de software.',
    en: 'Self-taught, pragmatic, technology enthusiast deeply interested in Software Engineering, data architecture, DevOps automation, and high-performance backend systems.',
  },
  location: 'Toluca, México / Remoto',
  social: {
    github: 'https://github.com/jviera',
    linkedin: 'https://www.linkedin.com/in/jvieradev/',
    twitter: 'https://x.com/jvieradev',
    email: 'mailto:jviera.dev@gmail.com',
  },
  // Configuración de comentarios con Giscus (GitHub Discussions)
  giscus: {
    repo: 'jviera/jviera.github.io',
    repoId: 'R_kgDOV3EqSA',
    category: 'Announcements',
    categoryId: 'DIC_kwDOV3EqSM4DLrqP',
    mapping: 'pathname',
    reactionsEnabled: '1',
    emitMetadata: '0',
    inputPosition: 'bottom',
    theme: 'preferred_color_scheme',
    lang: 'es',
  },
};

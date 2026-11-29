// Configuración central del sitio jvieradev
export const SITE = {
  author: 'José Viera',
  title: 'José Viera | Ingeniero de Software',
  description: 'Portafolio, Blog, CV y pensamientos sobre ingeniería de software, arquitectura y bases de datos.',
  url: 'https://jviera.github.io',
  avatar: '/avatar.jpg',
  role: {
    es: 'Software Engineer · DevOps & Full Stack',
    en: 'Software Engineer · DevOps & Full Stack',
  },
  bio: {
    es: 'Autodidacta y pragmático. Ingeniero en Sistemas Computacionales (ITToluca) con especialidad en Bases de Datos y amplia experiencia en Java, DevOps, Kubernetes y Docker.',
    en: 'Self-taught and pragmatic Software Engineer (ITToluca) specialized in Databases, with extensive experience in Java, DevOps, Kubernetes, and Docker.',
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

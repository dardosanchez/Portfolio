import type { Profile, Project } from '../types/portfolio';

export const FALLBACK_PROFILE: Profile = {
  id: 1,
  name: 'Dardo Sanchez',
  cargo: 'Desarrollador Full Stack',
  email: 'dardosanchez2000@gmail.com',
  imagen: 'https://res.cloudinary.com/dptiml2aw/image/upload/v1798086310/tfbbahewhsokivkaosmf.jpg',
  imageAbout: 'https://res.cloudinary.com/dptiml2aw/image/upload/v1783731411/esgko9gummqwxw3ed251.png',
  github: 'https://github.com/dardosanchez',
  linkedin: 'https://www.linkedin.com/in/dardosanchez/',
  curriculum: 'https://res.cloudinary.com/dptiml2aw/image/upload/v1796678896/tmdvfkscp1ctxsuqt03c.pdf',
};

export const FALLBACK_PROJECTS: Project[] = [
  {
    id: 6,
    nombre: 'Fesana',
    imagen: 'https://res.cloudinary.com/dptiml2aw/image/upload/v1783988292/ym3sjpau8egyqxzsd2bf.jpg',
    github: 'https://github.com/dardosanchez/fesana',
    liveDemo: 'https://fesana.dardosanchez.com.ar/',
    descripcion:
      'Plataforma segura e integral para digitalizar y gestionar una federación de natación. Diseñada bajo una arquitectura escalable de microservicios',
    stack:
      'Spring Boot, Microservicios, Spring Cloud (Eureka, API Gateway), Spring Security, JWT, MySQL, React, Docker',
  },
  {
    id: 1,
    nombre: 'Portfolio Web',
    imagen: 'https://res.cloudinary.com/dptiml2aw/image/upload/v1783731745/evlbp84jlgbix7bwgyol.png',
    github: 'https://github.com/dardosanchez/Portfolio',
    liveDemo: 'https://www.dardosanchez.com.ar',
    descripcion: 'Web personal dinámica SPA con CMS propio y autenticación JWT',
    stack: 'React, TypeScript, Tailwind CSS, Java Spring Boot, MySQL',
  },
  {
    id: 5,
    nombre: 'Secure Blog API',
    imagen: 'https://res.cloudinary.com/dptiml2aw/image/upload/v1783731903/ldfbbu67wddwvrgyonj5.jpg',
    github: 'https://github.com/dardosanchez/Py-Spring-Security',
    liveDemo: '',
    descripcion:
      'API REST contenerizada con Docker. Sistema de autenticación dual (JWT + OAuth2) y gestión granular de permisos de usuario',
    stack: 'Java, Spring Security, MySQL, Docker',
  },
  {
    id: 3,
    nombre: 'Spring Bank API',
    imagen: 'https://res.cloudinary.com/dptiml2aw/image/upload/v1783731837/cr3l8ts6xtzbszr2hrd5.jpg',
    github: 'https://github.com/LNPoly/homebankingSpringBoot',
    liveDemo: '',
    descripcion:
      'Proyecto grupal de simulación bancaria. Servicios backend, encriptación y manejo de cuentas',
    stack: 'Spring Boot, JPA, Spring Security',
  },
  {
    id: 4,
    nombre: 'Bazar API REST',
    imagen: 'https://res.cloudinary.com/dptiml2aw/image/upload/v1783731867/dml94cg7q1z05hoxahwb.jpg',
    github: 'https://github.com/dardosanchez/API-REST_Bazar',
    liveDemo: '',
    descripcion:
      'API REST para la automatización de ventas e inventario. Arquitectura escalable con soporte multi-plataforma',
    stack: 'Java, Spring Boot, MySQL',
  },
  {
    id: 2,
    nombre: 'Conferencia BsAs',
    imagen: 'https://res.cloudinary.com/dptiml2aw/image/upload/v1783731794/dssydhqyqvkpgn1b68wo.jpg',
    github: 'https://github.com/dardosanchez/TP-CaC',
    liveDemo: 'https://dardosanchez.github.io/TP-CaC/',
    descripcion: 'Landing page responsive para eventos tecnológicos',
    stack: 'HTML, CSS, Bootstrap, JS',
  },
];

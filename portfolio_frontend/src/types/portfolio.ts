export interface Profile {
  id: number;
  name: string;
  cargo: string;
  email: string;
  imagen: string;
  imageAbout: string;
  github: string;
  linkedin: string;
  curriculum: string;
}

export interface Project {
  id: number;
  nombre: string;
  imagen: string;
  github: string;
  liveDemo: string;
  descripcion: string;
  stack: string;
}

export type Theme = 'dark' | 'light';

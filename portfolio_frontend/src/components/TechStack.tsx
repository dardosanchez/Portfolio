import { Code2, Database, Wrench } from 'lucide-react';
import type { ReactNode } from 'react';

interface StackCategory {
  title: string;
  subtitle: string;
  icon: ReactNode;
  accentClass: string;
  skills: string[];
}

const STACK_CATEGORIES: StackCategory[] = [
  {
    title: 'Backend & Arquitectura',
    subtitle: 'APIs robustas, seguridad y microservicios',
    icon: <Database className="h-5 w-5" />,
    accentClass: 'bg-sky-500/10 text-sky-600 dark:text-sky-400 border-sky-500/20',
    skills: [
      'Java',
      'Spring Boot',
      'Spring Security',
      'JWT / OAuth2',
      'Spring Cloud',
      'Eureka / Gateway',
      'Microservicios',
      'MySQL / JPA',
      'API REST',
    ],
  },
  {
    title: 'Frontend & UI',
    subtitle: 'Interfaces rápidas, tipadas y responsive',
    icon: <Code2 className="h-5 w-5" />,
    accentClass: 'bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 border-cyan-500/20',
    skills: [
      'React',
      'TypeScript',
      'JavaScript',
      'Tailwind CSS',
      'HTML5 / CSS3',
      'Vite',
      'Bootstrap',
    ],
  },
  {
    title: 'DevOps & Infraestructura',
    subtitle: 'Contenedores, Linux y despliegue real',
    icon: <Wrench className="h-5 w-5" />,
    accentClass: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20',
    skills: [
      'Docker & Compose',
      'Linux (Ubuntu)',
      'Nginx & SSL',
      'WireGuard VPN',
      'Git / GitHub',
      'Maven',
      'Postman',
      'Vercel',
    ],
  },
];

export default function TechStack() {
  return (
    <section id="stack" className="scroll-mt-20 py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10">
          <p className="font-mono text-xs font-medium uppercase tracking-widest text-sky-600 dark:text-sky-400">
            02 / Stack Tecnológico
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl dark:text-white">
            Herramientas que uso en producción
          </h2>
        </div>

        <div className="grid gap-5 lg:grid-cols-3">
          {STACK_CATEGORIES.map((category) => (
            <div
              key={category.title}
              className="flex flex-col rounded-2xl border border-zinc-200 bg-white p-6 shadow-xs transition hover:border-zinc-300 dark:border-zinc-800/80 dark:bg-zinc-900/60 dark:hover:border-zinc-700"
            >
              <div className="flex items-center gap-3">
                <span
                  className={`flex h-10 w-10 items-center justify-center rounded-xl border ${category.accentClass}`}
                >
                  {category.icon}
                </span>
                <div>
                  <h3 className="text-base font-semibold text-zinc-900 dark:text-zinc-100">
                    {category.title}
                  </h3>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400">{category.subtitle}</p>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-lg border border-zinc-200/90 bg-zinc-50 px-3 py-1.5 font-mono text-xs font-medium text-zinc-700 transition hover:border-zinc-300 dark:border-zinc-800 dark:bg-zinc-950/70 dark:text-zinc-300 dark:hover:border-zinc-700"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

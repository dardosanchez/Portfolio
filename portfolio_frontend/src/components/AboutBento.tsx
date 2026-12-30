import { Briefcase, GraduationCap, Server, ShieldCheck } from 'lucide-react';
import type { Profile } from '../types/portfolio';
import { optimizeCloudinaryUrl } from '../utils/cloudinary';

interface AboutBentoProps {
  data: Profile;
}

export default function AboutBento({ data }: AboutBentoProps) {
  return (
    <section id="about" className="scroll-mt-20 py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10">
          <p className="font-mono text-xs font-medium uppercase tracking-widest text-sky-600 dark:text-sky-400">
            01 / Sobre mí
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl dark:text-white">
            Ingeniería, código limpio e infraestructura real
          </h2>
        </div>

        {/* Bento Grid */}
        <div className="grid gap-4 md:grid-cols-12">
          {/* Bio Card */}
          <div className="flex flex-col justify-between gap-6 rounded-2xl border border-zinc-200 bg-white p-6 shadow-xs sm:flex-row sm:items-center sm:p-8 md:col-span-8 dark:border-zinc-800/80 dark:bg-zinc-900/60">
            <div className="shrink-0">
              <img
                src={optimizeCloudinaryUrl(data.imageAbout, 500)}
                alt="Retrato de Dardo Sanchez"
                loading="lazy"
                className="h-32 w-32 rounded-2xl object-cover ring-1 ring-zinc-200 sm:h-40 sm:w-40 dark:ring-zinc-800"
              />
            </div>
            <div className="space-y-3">
              <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">
                Full Stack con foco en Backend y Arquitectura
              </h3>
              <p className="text-sm leading-relaxed text-zinc-600 sm:text-base dark:text-zinc-400">
                Soy estudiante de{' '}
                <span className="font-medium text-zinc-900 dark:text-zinc-200">
                  Ingeniería en Sistemas
                </span>{' '}
                y Desarrollador Full Stack. Me especializo en diseñar APIs REST y sistemas de
                microservicios con{' '}
                <span className="font-medium text-zinc-900 dark:text-zinc-200">
                  Java y Spring Boot
                </span>
                , integrados con frontends modernos en{' '}
                <span className="font-medium text-zinc-900 dark:text-zinc-200">
                  React y TypeScript
                </span>
                .
              </p>
              <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                Disfruto llevar los proyectos de principio a fin: desde el modelado de datos y la
                seguridad con JWT/OAuth2 hasta el despliegue contenerizado en producción.
              </p>
            </div>
          </div>

          {/* Metrics & Education Stack */}
          <div className="grid gap-4 md:col-span-4">
            <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-xs dark:border-zinc-800/80 dark:bg-zinc-900/60">
              <div className="flex items-center justify-between">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-500/10 text-sky-600 dark:text-sky-400">
                  <Briefcase className="h-5 w-5" />
                </span>
                <span className="font-mono text-2xl font-bold text-zinc-950 dark:text-white">
                  +3 años
                </span>
              </div>
              <h3 className="mt-4 text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                Experiencia en Desarrollo
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                Construyendo aplicaciones Full Stack, APIs empresariales y plataformas en producción.
              </p>
            </div>

            <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-xs dark:border-zinc-800/80 dark:bg-zinc-900/60">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                <GraduationCap className="h-5 w-5" />
              </span>
              <h3 className="mt-4 text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                Formación Académica
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                Ingeniería en Sistemas (En curso) · Técnico en Computación.
              </p>
            </div>
          </div>

          {/* Differentiator: Production Infrastructure & Homelab */}
          <div className="rounded-2xl border border-zinc-200 bg-gradient-to-br from-white to-zinc-100/80 p-6 shadow-xs sm:p-7 md:col-span-7 dark:border-zinc-800/80 dark:from-zinc-900/80 dark:to-zinc-950">
            <div className="flex items-start gap-4">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-sky-500/20 bg-sky-500/10 text-sky-600 dark:text-sky-400">
                <Server className="h-5 w-5" />
              </span>
              <div>
                <h3 className="text-base font-semibold text-zinc-900 dark:text-zinc-100">
                  Despliegue e Infraestructura Propia (VPS + Homelab)
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                  Administro servidores Ubuntu en producción con Docker Compose, Nginx con SSL
                  automático (Certbot), bases MySQL contenerizadas, túneles VPN con WireGuard y
                  redes privadas entre mi VPS y mi servidor local.
                </p>
              </div>
            </div>
          </div>

          {/* Security & Best Practices Card */}
          <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-xs sm:p-7 md:col-span-5 dark:border-zinc-800/80 dark:bg-zinc-900/60">
            <div className="flex items-start gap-4">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-emerald-500/20 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                <ShieldCheck className="h-5 w-5" />
              </span>
              <div>
                <h3 className="text-base font-semibold text-zinc-900 dark:text-zinc-100">
                  Seguridad y Buenas Prácticas
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                  Autenticación stateless con JWT y OAuth2, roles granulares, aislamiento de puertos
                  internos, rotación de logs y arquitecturas desacopladas listas para crecer.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

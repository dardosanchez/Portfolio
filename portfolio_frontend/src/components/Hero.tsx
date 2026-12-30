import { useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  Download,
  Mail,
  MapPin,
  Pencil,
} from 'lucide-react';
import type { Profile } from '../types/portfolio';
import { optimizeCloudinaryUrl } from '../utils/cloudinary';
import { GitHubIcon, LinkedInIcon } from './BrandIcons';

interface HeroProps {
  data: Profile;
  isAdmin: boolean;
  onEditProfile: () => void;
}

export default function Hero({ data, isAdmin, onEditProfile }: HeroProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(data.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${data.email}`;
    }
  };

  return (
    <section id="profile" className="relative pt-14 pb-20 sm:pt-20 sm:pb-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left column: Editorial intro */}
          <div className="order-2 text-center lg:order-1 lg:col-span-7 lg:text-left">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3.5 py-1.5 text-xs font-medium text-emerald-700 dark:text-emerald-300">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              Disponible para proyectos y oportunidades Full Stack
            </div>

            <h1 className="text-4xl font-extrabold tracking-tight text-zinc-950 sm:text-5xl lg:text-6xl dark:text-white">
              Hola, soy{' '}
              <span className="bg-gradient-to-r from-sky-600 via-cyan-500 to-emerald-500 bg-clip-text text-transparent dark:from-sky-400 dark:via-cyan-300 dark:to-emerald-400">
                {data.name}
              </span>
            </h1>

            <p className="mt-4 font-mono text-base font-medium text-zinc-600 sm:text-lg dark:text-zinc-300">
              {data.cargo} · Java / Spring Boot · React / TypeScript
            </p>

            <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-zinc-600 sm:text-lg lg:mx-0 dark:text-zinc-400">
              Estudiante de Ingeniería en Sistemas enfocado en diseñar{' '}
              <span className="font-medium text-zinc-900 dark:text-zinc-200">
                arquitecturas escalables, APIs seguras y microservicios
              </span>
              , conectados a interfaces modernas y desplegados en infraestructura Linux + Docker.
            </p>

            {/* Primary CTAs */}
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-xl bg-zinc-900 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-zinc-800 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200"
              >
                Ver Proyectos
                <ArrowUpRight className="h-4 w-4" />
              </a>

              <a
                href={data.curriculum}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-zinc-300 bg-white px-5 py-3 text-sm font-semibold text-zinc-800 transition hover:border-zinc-400 hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:border-zinc-700 dark:hover:bg-zinc-800"
              >
                <Download className="h-4 w-4" />
                Descargar CV
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2 rounded-xl border border-zinc-200 bg-transparent px-4 py-3 text-sm font-medium text-zinc-600 transition hover:border-zinc-300 hover:bg-zinc-100 hover:text-zinc-900 dark:border-zinc-800 dark:text-zinc-400 dark:hover:border-zinc-700 dark:hover:bg-zinc-900 dark:hover:text-zinc-100"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-emerald-500" />
                    <span className="text-emerald-600 dark:text-emerald-400">Email copiado</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" />
                    Copiar email
                  </>
                )}
              </button>

              {isAdmin && (
                <button
                  type="button"
                  onClick={onEditProfile}
                  className="inline-flex items-center gap-2 rounded-xl border border-sky-500/40 bg-sky-500/10 px-4 py-3 text-sm font-semibold text-sky-600 transition hover:bg-sky-500/20 dark:text-sky-400"
                >
                  <Pencil className="h-4 w-4" />
                  Editar Perfil
                </button>
              )}
            </div>

            {/* Social links */}
            <div className="mt-7 flex items-center justify-center gap-4 lg:justify-start">
              <a
                href={data.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Perfil de GitHub"
                className="inline-flex items-center gap-2 text-sm font-medium text-zinc-500 transition hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white"
              >
                <GitHubIcon className="h-5 w-5" />
                <span>GitHub</span>
              </a>
              <span className="text-zinc-300 dark:text-zinc-700">·</span>
              <a
                href={data.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Perfil de LinkedIn"
                className="inline-flex items-center gap-2 text-sm font-medium text-zinc-500 transition hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white"
              >
                <LinkedInIcon className="h-5 w-5" />
                <span>LinkedIn</span>
              </a>
              <span className="text-zinc-300 dark:text-zinc-700">·</span>
              <a
                href={`mailto:${data.email}`}
                aria-label="Enviar correo electrónico"
                className="inline-flex items-center gap-2 text-sm font-medium text-zinc-500 transition hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white"
              >
                <Mail className="h-4 w-4" />
                <span className="hidden sm:inline">{data.email}</span>
                <span className="sm:hidden">Email</span>
              </a>
            </div>
          </div>

          {/* Right column: Framed portrait */}
          <div className="order-1 flex justify-center lg:order-2 lg:col-span-5 lg:justify-end">
            <div className="relative">
              <div className="pointer-events-none absolute -inset-1 rounded-3xl bg-gradient-to-tr from-sky-500/25 via-cyan-500/10 to-emerald-500/25 blur-xl dark:from-sky-500/20 dark:to-emerald-500/20" />
              <div className="relative w-60 overflow-hidden rounded-3xl border border-zinc-200 bg-zinc-100 shadow-xl sm:w-72 lg:w-80 dark:border-zinc-800 dark:bg-zinc-900">
                <img
                  src={optimizeCloudinaryUrl(data.imagen, 700)}
                  alt={`Foto de perfil de ${data.name}`}
                  className="aspect-square w-full object-cover"
                  fetchPriority="high"
                />
                <div className="flex items-center justify-between border-t border-zinc-200/80 bg-white/90 px-4 py-3 text-xs backdrop-blur-sm dark:border-zinc-800 dark:bg-zinc-950/90">
                  <span className="inline-flex items-center gap-1.5 font-medium text-zinc-700 dark:text-zinc-300">
                    <MapPin className="h-3.5 w-3.5 text-sky-500" />
                    Santa Fe, Argentina
                  </span>
                  <span className="font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
                    UTC-3
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

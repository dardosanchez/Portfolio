import { useState } from 'react';
import { ArrowUpRight, Check, Copy, Download, Mail } from 'lucide-react';
import type { Profile } from '../types/portfolio';
import { GitHubIcon, LinkedInIcon } from './BrandIcons';

interface ContactProps {
  data: Profile;
}

export default function Contact({ data }: ContactProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(data.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${data.email}`;
    }
  };

  return (
    <section id="contact" className="scroll-mt-20 py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl border border-zinc-200 bg-white p-8 text-center shadow-sm sm:p-12 dark:border-zinc-800/80 dark:bg-zinc-900/70">
          <div className="pointer-events-none absolute inset-x-0 -top-24 mx-auto h-48 w-96 rounded-full bg-sky-500/15 blur-3xl dark:bg-sky-500/10" />

          <p className="relative font-mono text-xs font-medium uppercase tracking-widest text-sky-600 dark:text-sky-400">
            04 / Contacto
          </p>
          <h2 className="relative mt-2 text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl dark:text-white">
            ¿Charlamos sobre un proyecto o rol?
          </h2>
          <p className="relative mx-auto mt-3 max-w-xl text-sm leading-relaxed text-zinc-600 sm:text-base dark:text-zinc-400">
            Estoy abierto a oportunidades como Desarrollador Full Stack / Backend y proyectos donde
            pueda aportar en arquitectura, APIs y producto.
          </p>

          {/* Email copy box */}
          <div className="relative mx-auto mt-8 flex max-w-md flex-col items-center justify-between gap-3 rounded-2xl border border-zinc-200 bg-zinc-50 p-2 sm:flex-row sm:pl-4 dark:border-zinc-800 dark:bg-zinc-950">
            <a
              href={`mailto:${data.email}`}
              className="inline-flex items-center gap-2 font-mono text-xs font-medium text-zinc-800 hover:text-sky-600 sm:text-sm dark:text-zinc-200 dark:hover:text-sky-400"
            >
              <Mail className="h-4 w-4 text-sky-500" />
              {data.email}
            </a>
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-zinc-900 px-4 py-2 text-xs font-semibold text-white transition hover:bg-zinc-800 sm:w-auto dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-400 dark:text-emerald-600" />
                  ¡Copiado!
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  Copiar
                </>
              )}
            </button>
          </div>

          {/* Secondary social actions */}
          <div className="relative mt-6 flex flex-wrap items-center justify-center gap-3">
            <a
              href={data.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-zinc-200 bg-white px-4 py-2.5 text-xs font-semibold text-zinc-800 transition hover:border-zinc-300 hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200 dark:hover:border-zinc-700 dark:hover:bg-zinc-900"
            >
              <LinkedInIcon className="h-4 w-4" />
              LinkedIn
              <ArrowUpRight className="h-3.5 w-3.5 text-zinc-400" />
            </a>

            <a
              href={data.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-zinc-200 bg-white px-4 py-2.5 text-xs font-semibold text-zinc-800 transition hover:border-zinc-300 hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200 dark:hover:border-zinc-700 dark:hover:bg-zinc-900"
            >
              <GitHubIcon className="h-4 w-4" />
              GitHub
              <ArrowUpRight className="h-3.5 w-3.5 text-zinc-400" />
            </a>

            <a
              href={data.curriculum}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-zinc-200 bg-white px-4 py-2.5 text-xs font-semibold text-zinc-800 transition hover:border-zinc-300 hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200 dark:hover:border-zinc-700 dark:hover:bg-zinc-900"
            >
              <Download className="h-4 w-4" />
              Currículum PDF
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

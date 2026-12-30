import { useMemo, useState } from 'react';
import {
  ExternalLink,
  Layers,
  Pencil,
  Plus,
  Sparkles,
  Trash2,
  X,
} from 'lucide-react';
import type { Project } from '../types/portfolio';
import { optimizeCloudinaryUrl } from '../utils/cloudinary';
import { GitHubIcon } from './BrandIcons';

interface ProjectsProps {
  data: Project[];
  isAdmin: boolean;
  onAddProject: () => void;
  onEditProject: (project: Project) => void;
  onDeleteProject: (id: number) => void;
}

type CategoryFilter = 'all' | 'fullstack' | 'backend';

function getProjectCategory(project: Project): 'fullstack' | 'backend' {
  const text = `${project.nombre} ${project.stack} ${project.descripcion}`.toLowerCase();
  const hasFrontend =
    text.includes('react') ||
    text.includes('html') ||
    text.includes('bootstrap') ||
    text.includes('tailwind') ||
    text.includes('landing') ||
    text.includes('spa');
  const hasBackend =
    text.includes('spring') ||
    text.includes('java') ||
    text.includes('api') ||
    text.includes('mysql') ||
    text.includes('microservicios');
  if (hasBackend && !hasFrontend) return 'backend';
  return 'fullstack';
}

function parseStack(stack: string): string[] {
  if (!stack) return [];
  return stack
    .split(/,(?![^(]*\))/)
    .map((item) => item.trim())
    .filter(Boolean);
}

function getPriorityScore(project: Project): number {
  const name = project.nombre.toLowerCase();
  if (name.includes('fesana')) return 100;
  if (name.includes('portfolio')) return 90;
  if (name.includes('secure')) return 80;
  if (name.includes('bank')) return 70;
  if (name.includes('bazar')) return 60;
  if (name.includes('conferencia')) return 20;
  return 85;
}

export default function Projects({
  data,
  isAdmin,
  onAddProject,
  onEditProject,
  onDeleteProject,
}: ProjectsProps) {
  const [filter, setFilter] = useState<CategoryFilter>('all');
  const [detailProject, setDetailProject] = useState<Project | null>(null);

  const sortedProjects = useMemo(() => {
    return [...(data || [])].sort((a, b) => getPriorityScore(b) - getPriorityScore(a));
  }, [data]);

  const filteredProjects = useMemo(() => {
    if (filter === 'all') return sortedProjects;
    return sortedProjects.filter((p) => getProjectCategory(p) === filter);
  }, [sortedProjects, filter]);

  const featuredProject =
    filter !== 'backend' && filteredProjects.length > 0 && filteredProjects[0].nombre.toLowerCase().includes('fesana')
      ? filteredProjects[0]
      : null;

  const gridProjects = featuredProject ? filteredProjects.slice(1) : filteredProjects;

  return (
    <section id="projects" className="scroll-mt-20 py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Header + Filters */}
        <div className="mb-10 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-xs font-medium uppercase tracking-widest text-sky-600 dark:text-sky-400">
              03 / Proyectos
            </p>
            <div className="mt-2 flex flex-wrap items-center gap-4">
              <h2 className="text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl dark:text-white">
                Trabajo destacado
              </h2>
              {isAdmin && (
                <button
                  type="button"
                  onClick={onAddProject}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-sky-600 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-sky-500"
                >
                  <Plus className="h-4 w-4" />
                  Agregar Proyecto
                </button>
              )}
            </div>
          </div>

          <div
            role="tablist"
            aria-label="Filtrar proyectos"
            className="inline-flex self-start rounded-xl border border-zinc-200 bg-white p-1 dark:border-zinc-800 dark:bg-zinc-900/80"
          >
            {(
              [
                { id: 'all', label: 'Todos' },
                { id: 'fullstack', label: 'Full Stack & Web' },
                { id: 'backend', label: 'Backend / APIs' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={filter === tab.id}
                onClick={() => setFilter(tab.id)}
                className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition ${
                  filter === tab.id
                    ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-950'
                    : 'text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Featured Project Spotlight */}
        {featuredProject && (
          <article className="mb-8 overflow-hidden rounded-3xl border border-zinc-200 bg-white shadow-sm transition hover:border-sky-500/40 dark:border-zinc-800/90 dark:bg-zinc-900/70 dark:hover:border-sky-500/40">
            <div className="grid lg:grid-cols-12">
              <div className="relative overflow-hidden bg-zinc-100 lg:col-span-6 dark:bg-zinc-950">
                <img
                  src={optimizeCloudinaryUrl(featuredProject.imagen, 1000)}
                  alt={featuredProject.nombre}
                  loading="lazy"
                  className="h-64 w-full object-cover transition duration-500 hover:scale-105 lg:h-full"
                />
              </div>
              <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-6">
                <div>
                  <div className="inline-flex items-center gap-1.5 rounded-full border border-sky-500/25 bg-sky-500/10 px-3 py-1 font-mono text-[11px] font-medium text-sky-700 dark:text-sky-300">
                    <Sparkles className="h-3.5 w-3.5" />
                    Proyecto Destacado · Producción
                  </div>

                  <h3 className="mt-4 text-2xl font-bold tracking-tight text-zinc-950 dark:text-white">
                    {featuredProject.nombre}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-zinc-600 sm:text-base dark:text-zinc-400">
                    {featuredProject.descripcion}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {parseStack(featuredProject.stack).map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-zinc-200 bg-zinc-50 px-2.5 py-1 font-mono text-[11px] font-medium text-zinc-700 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-zinc-200/80 pt-5 dark:border-zinc-800">
                  {featuredProject.liveDemo && (
                    <a
                      href={featuredProject.liveDemo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl bg-zinc-900 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-zinc-800 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      Sitio en vivo
                    </a>
                  )}
                  {featuredProject.github && (
                    <a
                      href={featuredProject.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl border border-zinc-300 bg-white px-4 py-2.5 text-xs font-semibold text-zinc-800 transition hover:bg-zinc-100 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800"
                    >
                      <GitHubIcon className="h-4 w-4" />
                      Código en GitHub
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => setDetailProject(featuredProject)}
                    className="ml-auto text-xs font-medium text-sky-600 transition hover:underline dark:text-sky-400"
                  >
                    Ver ficha
                  </button>
                </div>

                {isAdmin && (
                  <div className="mt-4 flex gap-2 border-t border-zinc-200 pt-4 dark:border-zinc-800">
                    <button
                      type="button"
                      onClick={() => onEditProject(featuredProject)}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-300 px-3 py-1.5 text-xs font-medium text-zinc-700 hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800"
                    >
                      <Pencil className="h-3.5 w-3.5" />
                      Editar
                    </button>
                    <button
                      type="button"
                      onClick={() => onDeleteProject(featuredProject.id)}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-rose-500/30 bg-rose-500/10 px-3 py-1.5 text-xs font-medium text-rose-600 hover:bg-rose-500/20 dark:text-rose-400"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      Eliminar
                    </button>
                  </div>
                )}
              </div>
            </div>
          </article>
        )}

        {/* Projects Grid */}
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {gridProjects.map((proyecto) => {
            const stackItems = parseStack(proyecto.stack);
            const category = getProjectCategory(proyecto);

            return (
              <article
                key={proyecto.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-xs transition hover:-translate-y-0.5 hover:border-zinc-300 hover:shadow-md dark:border-zinc-800/80 dark:bg-zinc-900/60 dark:hover:border-zinc-700"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-zinc-100 dark:bg-zinc-950">
                  <img
                    src={optimizeCloudinaryUrl(proyecto.imagen, 700)}
                    alt={proyecto.nombre}
                    loading="lazy"
                    className="h-full w-full object-cover object-center transition duration-500 group-hover:scale-105"
                  />
                  <span className="absolute top-3 left-3 rounded-md border border-white/15 bg-zinc-950/75 px-2.5 py-1 font-mono text-[10px] font-medium text-zinc-200 backdrop-blur-sm">
                    {category === 'backend' ? 'Backend / API' : 'Full Stack'}
                  </span>
                </div>

                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <h3 className="text-lg font-bold tracking-tight text-zinc-950 dark:text-white">
                      {proyecto.nombre}
                    </h3>
                    <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                      {proyecto.descripcion}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {stackItems.slice(0, 4).map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-zinc-200 bg-zinc-50 px-2 py-0.5 font-mono text-[11px] text-zinc-700 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300"
                        >
                          {tech}
                        </span>
                      ))}
                      {stackItems.length > 4 && (
                        <span className="rounded-md border border-zinc-200 bg-zinc-50 px-2 py-0.5 font-mono text-[11px] text-zinc-500 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-400">
                          +{stackItems.length - 4}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="mt-5">
                    <div className="flex flex-wrap items-center gap-2 border-t border-zinc-200/80 pt-4 dark:border-zinc-800">
                      {proyecto.github && (
                        <a
                          href={proyecto.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-300 bg-white px-3 py-1.5 text-xs font-semibold text-zinc-800 transition hover:bg-zinc-100 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800"
                        >
                          <GitHubIcon className="h-3.5 w-3.5" />
                          GitHub
                        </a>
                      )}
                      {proyecto.liveDemo && (
                        <a
                          href={proyecto.liveDemo}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-lg bg-zinc-900 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-zinc-200"
                        >
                          <ExternalLink className="h-3.5 w-3.5" />
                          Demo
                        </a>
                      )}
                      <button
                        type="button"
                        onClick={() => setDetailProject(proyecto)}
                        className="ml-auto text-xs font-medium text-zinc-500 transition hover:text-sky-600 dark:text-zinc-400 dark:hover:text-sky-400"
                      >
                        Detalles
                      </button>
                    </div>

                    {isAdmin && (
                      <div className="mt-3 flex gap-2 border-t border-zinc-200 pt-3 dark:border-zinc-800">
                        <button
                          type="button"
                          onClick={() => onEditProject(proyecto)}
                          className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-zinc-300 px-2.5 py-1.5 text-xs font-medium text-zinc-700 hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800"
                        >
                          <Pencil className="h-3.5 w-3.5" />
                          Editar
                        </button>
                        <button
                          type="button"
                          onClick={() => onDeleteProject(proyecto.id)}
                          className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-rose-500/30 bg-rose-500/10 px-2.5 py-1.5 text-xs font-medium text-rose-600 hover:bg-rose-500/20 dark:text-rose-400"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                          Eliminar
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {filteredProjects.length === 0 && (
          <div className="rounded-2xl border border-dashed border-zinc-300 p-12 text-center text-sm text-zinc-500 dark:border-zinc-800 dark:text-zinc-400">
            No hay proyectos en esta categoría.
          </div>
        )}
      </div>

      {/* Project Detail Modal */}
      {detailProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
          onClick={() => setDetailProject(null)}
        >
          <div
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-zinc-200 bg-white shadow-2xl dark:border-zinc-800 dark:bg-zinc-950"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-56 bg-zinc-100 sm:h-64 dark:bg-zinc-900">
              <img
                src={optimizeCloudinaryUrl(detailProject.imagen, 900)}
                alt={detailProject.nombre}
                className="h-full w-full object-cover"
              />
              <button
                type="button"
                onClick={() => setDetailProject(null)}
                aria-label="Cerrar detalle"
                className="absolute top-4 right-4 flex h-9 w-9 items-center justify-center rounded-full bg-zinc-950/75 text-white backdrop-blur-sm transition hover:bg-zinc-900"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="p-6 sm:p-8">
              <h3 className="text-2xl font-bold text-zinc-950 dark:text-white">
                {detailProject.nombre}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-zinc-600 sm:text-base dark:text-zinc-400">
                {detailProject.descripcion}
              </p>

              <div className="mt-6">
                <p className="mb-2.5 flex items-center gap-1.5 font-mono text-xs font-medium uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                  <Layers className="h-3.5 w-3.5" />
                  Stack Tecnológico
                </p>
                <div className="flex flex-wrap gap-2">
                  {parseStack(detailProject.stack).map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-1 font-mono text-xs font-medium text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-7 flex flex-wrap gap-3 border-t border-zinc-200 pt-5 dark:border-zinc-800">
                {detailProject.liveDemo && (
                  <a
                    href={detailProject.liveDemo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-zinc-900 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-zinc-800 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200"
                  >
                    <ExternalLink className="h-4 w-4" />
                    Abrir Sitio Web
                  </a>
                )}
                {detailProject.github && (
                  <a
                    href={detailProject.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-zinc-300 bg-white px-4 py-2.5 text-sm font-semibold text-zinc-800 transition hover:bg-zinc-100 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800"
                  >
                    <GitHubIcon className="h-4 w-4" />
                    Ver Repositorio
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

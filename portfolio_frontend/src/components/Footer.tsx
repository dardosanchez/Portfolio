import type { Profile } from '../types/portfolio';

interface FooterProps {
  data: Profile;
  isAdmin: boolean;
  onLogout: () => void;
}

export default function Footer({ data, isAdmin, onLogout }: FooterProps) {
  return (
    <footer className="border-t border-zinc-200/80 py-10 dark:border-zinc-800/80">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 text-xs text-zinc-500 sm:flex-row sm:px-6 lg:px-8 dark:text-zinc-400">
        <p className="flex items-center gap-2">
          <span>
            © {new Date().getFullYear()} {data.name}. Construido con React, TypeScript &amp; Spring
            Boot.
          </span>
          {isAdmin && (
            <>
              <span>·</span>
              <button
                type="button"
                onClick={onLogout}
                className="font-medium text-rose-500 underline hover:text-rose-400"
              >
                Salir Admin
              </button>
            </>
          )}
        </p>

        <nav aria-label="Enlaces de pie de página">
          <ul className="flex items-center gap-5">
            <li>
              <a href="#about" className="transition hover:text-zinc-900 dark:hover:text-zinc-100">
                Sobre mí
              </a>
            </li>
            <li>
              <a href="#stack" className="transition hover:text-zinc-900 dark:hover:text-zinc-100">
                Stack
              </a>
            </li>
            <li>
              <a
                href="#projects"
                className="transition hover:text-zinc-900 dark:hover:text-zinc-100"
              >
                Proyectos
              </a>
            </li>
            <li>
              <a href="#contact" className="transition hover:text-zinc-900 dark:hover:text-zinc-100">
                Contacto
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </footer>
  );
}

import { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AboutBento from './components/AboutBento';
import TechStack from './components/TechStack';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';
import LoginModal from './components/LoginModal';
import ProfileModal from './components/ProfileModal';
import ProjectModal from './components/ProjectModal';
import { API_URL } from './config';
import type { Profile, Project, Theme } from './types/portfolio';
import { FALLBACK_PROFILE, FALLBACK_PROJECTS } from './utils/fallbackData';

function getInitialTheme(): Theme {
  if (typeof window === 'undefined') return 'dark';
  return localStorage.getItem('theme') === 'light' ? 'light' : 'dark';
}

export default function App() {
  const [theme, setTheme] = useState<Theme>(getInitialTheme);
  const [perfil, setPerfil] = useState<Profile | null>(null);
  const [proyectos, setProyectos] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);

  const [isAdmin, setIsAdmin] = useState(() => Boolean(localStorage.getItem('token')));
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isProjectOpen, setIsProjectOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem('theme', theme);
  }, [theme]);

  useEffect(() => {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 6000);

    Promise.all([
      fetch(`${API_URL}/profile/all`, { signal: controller.signal }).then((res) => {
        if (!res.ok) throw new Error('Error al obtener perfil');
        return res.json() as Promise<Profile[]>;
      }),
      fetch(`${API_URL}/proyect/all`, { signal: controller.signal }).then((res) => {
        if (!res.ok) throw new Error('Error al obtener proyectos');
        return res.json() as Promise<Project[]>;
      }),
    ])
      .then(([perfilData, proyectosData]) => {
        setPerfil(perfilData && perfilData.length > 0 ? perfilData[0] : FALLBACK_PROFILE);
        setProyectos(
          Array.isArray(proyectosData) && proyectosData.length > 0
            ? proyectosData
            : FALLBACK_PROJECTS
        );
        setLoading(false);
      })
      .catch((err) => {
        console.warn('API no disponible, usando datos locales de respaldo:', err);
        setPerfil(FALLBACK_PROFILE);
        setProyectos(FALLBACK_PROJECTS);
        setLoading(false);
      })
      .finally(() => {
        clearTimeout(timeoutId);
      });

    return () => {
      clearTimeout(timeoutId);
      controller.abort();
    };
  }, []);

  // Hidden Admin Access: /admin, #admin, or Ctrl + Shift + A
  useEffect(() => {
    const checkAdminRoute = () => {
      const path = window.location.pathname.toLowerCase();
      const hash = window.location.hash.toLowerCase();
      if (path === '/admin' || path === '/admin/' || hash === '#admin') {
        if (!localStorage.getItem('token')) {
          setIsLoginOpen(true);
        }
        if (path.startsWith('/admin')) {
          window.history.replaceState(null, '', '/');
        }
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.ctrlKey && e.shiftKey && e.key.toLowerCase() === 'a') {
        e.preventDefault();
        if (!localStorage.getItem('token')) {
          setIsLoginOpen(true);
        }
      }
    };

    checkAdminRoute();
    window.addEventListener('hashchange', checkAdminRoute);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('hashchange', checkAdminRoute);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const handleToggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    setIsAdmin(false);
  };

  const handleProjectUpdate = (project: Project, isEdit: boolean) => {
    if (isEdit) {
      setProyectos((prev) => prev.map((p) => (p.id === project.id ? project : p)));
    } else {
      setProyectos((prev) => [...prev, project]);
    }
  };

  const handleDeleteProject = async (id: number) => {
    if (!window.confirm('¿Estás seguro de que deseas eliminar este proyecto?')) return;
    const token = localStorage.getItem('token');
    try {
      const response = await fetch(`${API_URL}/proyect/delete/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!response.ok) throw new Error('Error al eliminar el proyecto');
      setProyectos((prev) => prev.filter((p) => p.id !== id));
    } catch (err) {
      alert(err instanceof Error ? err.message : 'Error de conexión');
    }
  };

  if (loading || !perfil) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-zinc-50 dark:bg-[#09090b]">
        <div className="h-10 w-10 animate-spin rounded-full border-2 border-zinc-300 border-t-sky-500 dark:border-zinc-800 dark:border-t-sky-400" />
        <p className="mt-4 font-mono text-xs text-zinc-500 dark:text-zinc-400">
          Cargando portfolio...
        </p>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen bg-zinc-50 text-zinc-900 transition-colors duration-200 dark:bg-[#09090b] dark:text-zinc-100">
      {/* Subtle architectural backdrop */}
      <div className="bg-tech-grid pointer-events-none fixed inset-0 opacity-70 [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_80%)]" />
      <div className="pointer-events-none fixed inset-x-0 top-0 h-[520px] bg-[radial-gradient(ellipse_75%_50%_at_50%_-15%,rgba(14,165,233,0.14),transparent)] dark:bg-[radial-gradient(ellipse_75%_50%_at_50%_-15%,rgba(56,189,248,0.14),transparent)]" />

      <div className="relative z-10">
        <Navbar
          theme={theme}
          onToggleTheme={handleToggleTheme}
          isAdmin={isAdmin}
          onLogout={handleLogout}
        />

        <main>
          <Hero
            data={perfil}
            isAdmin={isAdmin}
            onEditProfile={() => setIsProfileOpen(true)}
          />
          <AboutBento data={perfil} />
          <TechStack />
          <Projects
            data={proyectos}
            isAdmin={isAdmin}
            onAddProject={() => {
              setSelectedProject(null);
              setIsProjectOpen(true);
            }}
            onEditProject={(project) => {
              setSelectedProject(project);
              setIsProjectOpen(true);
            }}
            onDeleteProject={handleDeleteProject}
          />
          <Contact data={perfil} />
        </main>

        <Footer data={perfil} isAdmin={isAdmin} onLogout={handleLogout} />
      </div>

      {/* Admin Modals */}
      <LoginModal
        isOpen={isLoginOpen}
        onClose={() => setIsLoginOpen(false)}
        onLoginSuccess={() => setIsAdmin(true)}
      />

      <ProfileModal
        isOpen={isProfileOpen}
        onClose={() => setIsProfileOpen(false)}
        profileData={perfil}
        onUpdate={setPerfil}
      />

      <ProjectModal
        isOpen={isProjectOpen}
        onClose={() => setIsProjectOpen(false)}
        projectData={selectedProject}
        onUpdate={handleProjectUpdate}
      />
    </div>
  );
}

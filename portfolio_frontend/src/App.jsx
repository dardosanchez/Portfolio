import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';
import LoginModal from './components/LoginModal';
import ProfileModal from './components/ProfileModal';
import ProjectModal from './components/ProjectModal';
import { API_URL } from './config';
import { FALLBACK_PROFILE, FALLBACK_PROJECTS } from './utils/fallbackData';
import './style.css';
import './mediaqueries.css';

function App() {
  const [perfil, setPerfil] = useState(null);
  const [proyectos, setProyectos] = useState([]);
  const [loading, setLoading] = useState(true);

  // Administration state
  const [isAdmin, setIsAdmin] = useState(!!localStorage.getItem('token'));
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isProjectOpen, setIsProjectOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);

  useEffect(() => {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 6000);

    Promise.all([
      fetch(`${API_URL}/profile/all`, { signal: controller.signal }).then((res) => {
        if (!res.ok) throw new Error('Error al obtener perfil');
        return res.json();
      }),
      fetch(`${API_URL}/proyect/all`, { signal: controller.signal }).then((res) => {
        if (!res.ok) throw new Error('Error al obtener proyectos');
        return res.json();
      }),
    ])
      .then(([perfilData, proyectosData]) => {
        if (perfilData && perfilData.length > 0) {
          setPerfil(perfilData[0]);
        } else {
          setPerfil(FALLBACK_PROFILE);
        }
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

  // Acceso oculto al panel Admin: ruta /admin, hash #admin o atajo Ctrl + Shift + A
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

    const handleKeyDown = (e) => {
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

  const handleLogout = () => {
    localStorage.removeItem('token');
    setIsAdmin(false);
  };

  const handleProfileUpdate = (updatedProfile) => {
    setPerfil(updatedProfile);
  };

  const handleProjectUpdate = (project, isEdit) => {
    if (isEdit) {
      setProyectos(proyectos.map((p) => (p.id === project.id ? project : p)));
    } else {
      setProyectos([...proyectos, project]);
    }
  };

  const handleDeleteProject = async (id) => {
    if (!window.confirm('¿Estás seguro de que deseas eliminar este proyecto?')) return;
    const token = localStorage.getItem('token');
    try {
      const response = await fetch(`${API_URL}/proyect/delete/${id}`, {
        method: 'DELETE',
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      if (!response.ok) throw new Error('Error al eliminar el proyecto');
      setProyectos(proyectos.filter((p) => p.id !== id));
    } catch (err) {
      alert(err.message || 'Error de conexión');
    }
  };

  if (loading || !perfil) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
        <p className="loading-text">Cargando Portfolio...</p>
      </div>
    );
  }

  return (
    <div className="App">
      <Navbar isAdmin={isAdmin} onLogout={handleLogout} />

      <main>
        <Hero
          data={perfil}
          isAdmin={isAdmin}
          onEditProfile={() => setIsProfileOpen(true)}
        />

        <About data={perfil} />

        <Experience />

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
        onUpdate={handleProfileUpdate}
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

export default App;

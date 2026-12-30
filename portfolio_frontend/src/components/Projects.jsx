import PropTypes from 'prop-types';
import { optimizeCloudinaryUrl } from '../utils/cloudinary';

const Projects = ({ data, isAdmin, onAddProject, onEditProject, onDeleteProject }) => {
  return (
    <section id="projects">
      <p className="section__text__p1">Explorá mis últimos</p>
      <h2 className="title projects-heading">
        Proyectos
        {isAdmin && (
          <button
            type="button"
            onClick={onAddProject}
            className="btn btn-color-1"
            style={{ width: 'auto', padding: '0.6rem 1.2rem', fontSize: '1rem' }}
          >
            + Agregar
          </button>
        )}
      </h2>

      <div className="experience-details-container">
        <div className="about-containers">
          {data &&
            data.map((proyecto) => (
              <div key={proyecto.id} className="details-container color-container project-card">
                <div>
                  <div className="article-container">
                    <img
                      src={optimizeCloudinaryUrl(proyecto.imagen, 800)}
                      alt={proyecto.nombre}
                      className="project-img"
                      loading="lazy"
                    />
                  </div>
                  <h3 className="experience-sub-title project-title">{proyecto.nombre}</h3>

                  <p className="project-stack">
                    {proyecto.descripcion}
                    {proyecto.stack && (
                      <>
                        <br />
                        <b>Stack:</b> {proyecto.stack}
                      </>
                    )}
                  </p>
                </div>

                <div>
                  <div className="btn-container">
                    {proyecto.github && (
                      <a
                        href={proyecto.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-color-2 project-btn"
                      >
                        GitHub
                      </a>
                    )}

                    {proyecto.liveDemo && (
                      <a
                        href={proyecto.liveDemo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-color-2 project-btn"
                      >
                        Sitio Web
                      </a>
                    )}
                  </div>

                  {isAdmin && (
                    <div
                      className="btn-container"
                      style={{
                        marginTop: '1rem',
                        borderTop: '1px solid #ccc',
                        paddingTop: '1rem',
                        width: '100%',
                      }}
                    >
                      <button
                        type="button"
                        className="btn btn-color-1"
                        style={{ width: '6rem', padding: '0.5rem', background: '#353535' }}
                        onClick={() => onEditProject(proyecto)}
                      >
                        Editar
                      </button>

                      <button
                        type="button"
                        className="btn btn-color-2"
                        style={{
                          width: '6rem',
                          padding: '0.5rem',
                          borderColor: '#ff4d4d',
                          color: '#ff4d4d',
                        }}
                        onClick={() => onDeleteProject(proyecto.id)}
                      >
                        Eliminar
                      </button>
                    </div>
                  )}
                </div>
              </div>
            ))}

          {(!data || data.length === 0) && (
            <p className="text-center w-100">No hay proyectos cargados.</p>
          )}
        </div>
      </div>
    </section>
  );
};

Projects.propTypes = {
  data: PropTypes.array,
  isAdmin: PropTypes.bool,
  onAddProject: PropTypes.func,
  onEditProject: PropTypes.func,
  onDeleteProject: PropTypes.func,
};

export default Projects;

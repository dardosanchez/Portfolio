import PropTypes from 'prop-types';
import { optimizeCloudinaryUrl } from '../utils/cloudinary';

const Hero = ({ data, isAdmin, onEditProfile }) => {
  return (
    <section id="profile">
      <div className="section__pic-container">
        <img
          src={optimizeCloudinaryUrl(data.imagen, 600)}
          alt={`Foto de perfil de ${data.name}`}
          className="hero-img"
          fetchPriority="high"
        />
      </div>
      <div className="section__text">
        <p className="section__text__p1">Hola, soy</p>
        <h1 className="title">{data.name}</h1>
        <p className="section__text__p2">{data.cargo}</p>

        <div className="btn-container">
          <a
            href={data.curriculum}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-color-2"
          >
            Descargar CV
          </a>

          <a href="#contact" className="btn btn-color-1">
            Contacto
          </a>

          {isAdmin && (
            <button
              type="button"
              onClick={onEditProfile}
              className="btn btn-color-1 admin-edit-btn"
            >
              Editar Perfil
            </button>
          )}
        </div>

        <div id="socials-container">
          <a
            href={data.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Perfil de LinkedIn"
            className="social-link"
          >
            <img src="/assets/linkedin.png" alt="LinkedIn" className="icon" />
          </a>
          <a
            href={data.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Perfil de GitHub"
            className="social-link"
          >
            <img src="/assets/github.png" alt="GitHub" className="icon" />
          </a>
        </div>
      </div>
    </section>
  );
};

Hero.propTypes = {
  data: PropTypes.shape({
    imagen: PropTypes.string,
    name: PropTypes.string,
    cargo: PropTypes.string,
    curriculum: PropTypes.string,
    linkedin: PropTypes.string,
    github: PropTypes.string,
  }).isRequired,
  isAdmin: PropTypes.bool,
  onEditProfile: PropTypes.func,
};

export default Hero;

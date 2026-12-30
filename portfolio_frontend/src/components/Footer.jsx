import PropTypes from 'prop-types';

const Footer = ({ data, isAdmin, onLogout }) => {
  return (
    <footer>
      <nav aria-label="Navegación pie de página">
        <div className="nav-links-container">
          <ul className="nav-links">
            <li><a href="#about">Sobre mí</a></li>
            <li><a href="#experience">Experiencia</a></li>
            <li><a href="#projects">Proyectos</a></li>
            <li><a href="#contact">Contacto</a></li>
          </ul>
        </div>
      </nav>
      <p className="footer-copy">
        Copyright &#169; {new Date().getFullYear()} {data.name}
        {isAdmin && (
          <>
            <span>•</span>
            <button type="button" onClick={onLogout} className="footer-logout-btn">
              Salir
            </button>
          </>
        )}
      </p>
    </footer>
  );
};

Footer.propTypes = {
  data: PropTypes.shape({
    name: PropTypes.string,
  }).isRequired,
  isAdmin: PropTypes.bool,
  onLogout: PropTypes.func,
};

export default Footer;

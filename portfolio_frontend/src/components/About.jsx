import PropTypes from 'prop-types';
import { optimizeCloudinaryUrl } from '../utils/cloudinary';

const About = ({ data }) => {
  return (
    <section id="about">
      <p className="section__text__p1">Conocé un poco más</p>
      <h2 className="title">Sobre mí</h2>
      <div className="section-container">
        <div className="section__pic-container">
          <img
            src={optimizeCloudinaryUrl(data.imageAbout, 600)}
            alt="Foto sobre mí de Dardo Sanchez"
            className="about-pic"
            loading="lazy"
          />
        </div>

        <div className="about-details-container">
          <div className="about-containers">
            <div className="details-container">
              <img src="/assets/experience.png" alt="Experiencia" className="icon" />
              <h3>Experiencia</h3>
              <p>Más de 3 años <br />Desarrollador Full Stack</p>
            </div>
            <div className="details-container">
              <img src="/assets/education.png" alt="Educación" className="icon" />
              <h3>Educación</h3>
              <p>Ing. en Sistemas (En curso)<br />Técnico en Computación</p>
            </div>
          </div>
          <div className="text-container">
            <p>
              Soy estudiante de Ingeniería en Sistemas y Desarrollador Full Stack.
              Mi especialidad es construir arquitecturas escalables y APIs robustas con <b>Java y Spring Boot</b>,
              integrándolas con interfaces dinámicas y modernas en <b>React</b>.
            </p>
          </div>
        </div>
      </div>
      <a href="#experience" aria-label="Ir a Experiencia" className="arrow-link">
        <img src="/assets/arrow.png" alt="" className="icon arrow" />
      </a>
    </section>
  );
};

About.propTypes = {
  data: PropTypes.shape({
    imageAbout: PropTypes.string,
  }).isRequired,
};

export default About;

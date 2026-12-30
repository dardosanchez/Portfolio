const SKILL_GROUPS = [
  {
    title: 'Frontend',
    items: ['HTML / CSS', 'React', 'JavaScript', 'Bootstrap'],
  },
  {
    title: 'Backend',
    items: [
      'Java',
      'Spring Boot',
      'Spring Security / JWT',
      'MySQL / JPA',
      'Microservicios',
      'API REST',
    ],
  },
  {
    title: 'DevOps & Tools',
    items: ['Git / GitHub', 'Docker', 'Linux', 'Postman', 'Maven'],
  },
];

const Experience = () => {
  return (
    <section id="experience">
      <p className="section__text__p1">Explorá mi</p>
      <h2 className="title">Experiencia</h2>
      <div className="experience-details-container">
        <div className="about-containers">
          {SKILL_GROUPS.map((group) => (
            <div key={group.title} className="details-container">
              <h3 className="experience-sub-title">{group.title}</h3>
              <div className="article-container">
                {group.items.map((skill) => (
                  <article key={skill}>
                    <img src="/assets/checkmark.png" alt="" className="icon" />
                    <div>
                      <h4>{skill}</h4>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
      <a href="#projects" aria-label="Ir a Proyectos" className="arrow-link">
        <img src="/assets/arrow.png" alt="" className="icon arrow" />
      </a>
    </section>
  );
};

export default Experience;

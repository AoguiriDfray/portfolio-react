import "./Services.css";

export default function Services() {
  const services = [
    {
      icon: "fa-code",
      title: "Développement Front-End",
      text: "Création d’interfaces modernes, performantes et responsive avec HTML, CSS, JavaScript et React.",
    },
    {
      icon: "fa-database",
      title: "Développement Back-End",
      text: "Mise en place d’API, de bases de données et d’applications robustes avec Node.js et Express.",
    },
    {
      icon: "fa-paint-brush",
      title: "Design Web",
      text: "Création d’expériences utilisateurs intuitives et esthétiques avec Figma et les standards du web design.",
    },
    {
      icon: "fa-mobile-alt",
      title: "Responsive Design",
      text: "Adaptation des sites web à tous types d’appareils pour une expérience fluide sur mobile et desktop.",
    },
    {
      icon: "fa-gamepad",
      title: "Développement Jeu Vidéo",
      text: "Apprentissage des fondamentaux du développement de jeux avec Unity et JavaScript.",
    },
    {
      icon: "fa-robot",
      title: "Intelligence Artificielle",
      text: "Exploration des bases de l’IA et de l’automatisation appliquées aux projets web.",
    },
  ];

  return (
    <section className="services py-5 bg-light">
      <div className="container text-center">
        <h2 className="fw-bold mb-5">Mes Services</h2>
        <div className="row g-4">
          {services.map((service, index) => (
            <div key={index} className="col-12 col-md-6 col-lg-4">
              <div className="card h-100 shadow-sm border-0">
                <div className="card-body">
                  <i className={`fa ${service.icon} fa-3x text-primary mb-3`}></i>
                  <h5 className="card-title mb-3">{service.title}</h5>
                  <p className="card-text">{service.text}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

import "./Works.css";
import portfolioImg from "../assets/img/portfolio.png";
import todoImg from "../assets/img/todo.png";
import landingImg from "../assets/img/landing.png";

export default function Works() {
const projects = [
  {
    title: "Portfolio Personnel",
    image: portfolioImg,               //  utilisation de la variable importée
    description: "Mon propre site portfolio, développé avec React et Bootstrap.",
    link: "https://aoguiridfray.github.io/portfolio-vue/",
  },
  {
    title: "Application To-Do List", //peut etre changer ça apres pour faire quelque chose de plus cali
    image: todoImg,                     
    description: "Une application web simple pour gérer des tâches, réalisée en JavaScript.",
    link: "https://aoguiridfray.github.io/Devoir-FInal-Cahier-de-charge/",
  },
  {
    title: "Landing Page Responsive", //peut etre changer ça apres pour faire quelque chose de plus cali
    image: landingImg,                 
    description: "Une page d’accueil responsive pour une startup fictive.",
    link: "https://github.com/AoguiriDfray/probeats-figma",
  },
];


  return (
    <section className="works py-5 bg-light">
      <div className="container text-center">
        <h2 className="fw-bold mb-5">Mes Projets</h2>
        <div className="row g-4">
          {projects.map((project, index) => (
            <div key={index} className="col-12 col-md-6 col-lg-4">
              <div className="card h-100 shadow-sm border-0">
                <img
                  src={project.image}
                  className="card-img-top"
                  alt={project.title}
                />
                <div className="card-body">
                  <h5 className="card-title">{project.title}</h5>
                  <p className="card-text">{project.description}</p>
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-outline-primary"
                  >
                    Voir le projet
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

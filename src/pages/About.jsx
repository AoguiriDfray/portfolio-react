import "./About.css";
import { Link } from "react-router-dom";
import profileImg from "../assets/img/profile.png"; //à changer une fois fini

export default function About() {
  return (
    <section className="about py-5 bg-light text-dark">
      <div className="container">
        <div className="row align-items-center">
          {/* Image */}
          <div className="col-md-4 text-center mb-4 mb-md-0">
       <img src={profileImg} alt="Photo de profil"
        className="img-fluid rounded-circle shadow"
         width="250" height="250" />

          </div>

          {/* Texte */}
          <div className="col-md-8">
            <h2 className="fw-bold mb-3">À propos de moi</h2>
            <p className="lead">
              Je suis un développeur web passionné, actuellement en formation au Centre Européen
              de Formation. J’aime concevoir des interfaces modernes et dynamiques, en combinant
              créativité et logique.
            </p>
            <p>
              Mon objectif est de devenir développeur spécialisé en jeu vidéo ou en intelligence
              artificielle, en continuant à apprendre chaque jour.
            </p>

            <h4 className="mt-4">Compétences :</h4>
            <ul className="list-inline">
              <li className="list-inline-item badge bg-primary m-1">HTML</li>
              <li className="list-inline-item badge bg-secondary m-1">CSS</li>
              <li className="list-inline-item badge bg-success m-1">JavaScript</li>
              <li className="list-inline-item badge bg-info text-dark m-1">React</li>
              <li className="list-inline-item badge bg-warning text-dark m-1">Vue.js</li>
            </ul>

            <Link to="/contact" className="btn btn-outline-primary mt-3">
              Me contacter
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

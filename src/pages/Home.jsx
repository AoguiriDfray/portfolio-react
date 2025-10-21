import { Link } from "react-router-dom";
import "./Home.css";

export default function Home() {
  return (
    <header className="hero d-flex align-items-center justify-content-center text-center text-light"> 
      <div className="overlay"></div>
      <div className="container position-relative">
        <h1 className="display-4 fw-bold">Bienvenue sur mon portfolio</h1>
        <p className="lead mb-4">
          Je suis développeur web passionné par la création d’expériences numériques uniques.
        </p>
        <Link to="/about" className="btn btn-primary btn-lg">
          En savoir plus
        </Link>
      </div>
    </header>
  );
}
// changer la photo après le devoir 
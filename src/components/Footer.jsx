export default function Footer() {
  return (
    <footer className="bg-dark text-light text-center py-3 mt-auto fixed-bottom">
      <div className="container text-center">
        <div className="row">
          <div className="col-md-4 mb-3">
            <h5>Mon Portfolio</h5>
            <p>Développeur Web & Passionné de Technologie</p>
          </div>

          <div className="col-md-4 mb-3">
            <h5>Navigation</h5>
            <ul className="list-unstyled">
              <li><a href="/" className="text-decoration-none text-light">Accueil</a></li>
              <li><a href="/about" className="text-decoration-none text-light">À propos</a></li>
              <li><a href="/works" className="text-decoration-none text-light">Projets</a></li>
              <li><a href="/contact" className="text-decoration-none text-light">Contact</a></li>
            </ul>
          </div>

          <div className="col-md-4 mb-3">
            <h5>Suivez-moi</h5>
            <a href="https://github.com/AoguiriDfray" target="_blank" className="text-light me-3">
              <i className="fab fa-github fa-lg"></i>
            </a>
            <a href="https://linkedin.com/" target="_blank" className="text-light me-3">
              <i className="fab fa-linkedin fa-lg"></i>
            </a>
            <a href="https://twitter.com/" target="_blank" className="text-light">
              <i className="fab fa-twitter fa-lg"></i>
            </a>
          </div>
        </div>

        <hr className="border-light" />
        <p className="mb-0">
          © {new Date().getFullYear()} Mon Portfolio — Tous droits réservés.
        </p>
      </div>
 


    </footer>
  );
}


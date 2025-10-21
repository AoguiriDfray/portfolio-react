import "./Contact.css";
import { useState } from "react";

export default function Contact() {
  const [sending, setSending] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault(); // on empêchera l’envoi pour l’instant
    // Ici tu brancheras EmailJS/Netlify Forms plus tard
    setSending(true);
    setTimeout(() => setSending(false), 1200); // feedback visuel
  };

  return (
    <section className="contact py-5">
      <div className="container">
        <h2 className="fw-bold mb-4 text-center">Me contacter</h2>

        <div className="row g-4">
          {/* Formulaire */}
          <div className="col-12 col-lg-7">
            <form className="needs-validation" noValidate onSubmit={handleSubmit}>
              <div className="mb-3">
                <label htmlFor="name" className="form-label">Nom</label>
                <input type="text" id="name" name="name" className="form-control" required />
                <div className="invalid-feedback">Ton nom est requis.</div>
              </div>

              <div className="mb-3">
                <label htmlFor="email" className="form-label">Email</label>
                <input type="email" id="email" name="email" className="form-control" required />
                <div className="invalid-feedback">Un email valide est requis.</div>
              </div>

              <div className="mb-3">
                <label htmlFor="subject" className="form-label">Sujet</label>
                <input type="text" id="subject" name="subject" className="form-control" required />
                <div className="invalid-feedback">Le sujet est requis.</div>
              </div>

              <div className="mb-3">
                <label htmlFor="message" className="form-label">Message</label>
                <textarea id="message" name="message" rows="5" className="form-control" required />
                <div className="invalid-feedback">Merci d’écrire un message.</div>
              </div>

              <button className="btn btn-primary" type="submit" disabled={sending}>
                {sending ? "Envoi..." : "Envoyer"}
              </button>
            </form>
          </div>

          {/* Coordonnées + Carte */}
          <div className="col-12 col-lg-5">
            <div className="p-4 bg-light rounded shadow-sm h-100">
              <h5 className="mb-3">Coordonnées</h5>
              <ul className="list-unstyled mb-4">
                <li className="mb-2"><i className="fa fa-location-dot me-2"></i> Nice, France</li>
                <li className="mb-2"><i className="fa fa-envelope me-2"></i> ferhales1001@gmail.com</li>
                <li className="mb-2"><i className="fa fa-phone me-2"></i> 06.11.18.34.45</li>
              </ul>

              <div className="ratio ratio-4x3 rounded overflow-hidden">
                <iframe
                  title="map"
                  src="https://www.google.com/maps?q=Paris&output=embed"
                  loading="lazy"
                  allowFullScreen
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

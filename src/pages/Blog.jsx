export default function Blog() {
  const posts = [
    { id: 1, title: "Comprendre React Router", excerpt: "Bases, routes et NavLink…", date: "2025-10-01", link: "#" },
    { id: 2, title: "CSS : BEM en pratique", excerpt: "Organisation des classes…", date: "2025-09-20", link: "#" },
    { id: 3, title: "Sass : mixins & extends", excerpt: "Factoriser le style…", date: "2025-09-05", link: "#" },
    { id: 4, title: "Bootstrap 5 : grille", excerpt: "12 colonnes, breakpoints…", date: "2025-08-28", link: "#" },
    { id: 5, title: "Performance front", excerpt: "Images, lazy, bundle…", date: "2025-08-10", link: "#" },
    { id: 6, title: "Accessibilité rapide", excerpt: "Alt, contrastes, focus…", date: "2025-08-01", link: "#" },
  ];
  return (
    <section className="py-5 bg-light">
      <div className="container">
        <h2 className="fw-bold mb-4 text-center">Derniers articles</h2>
        <div className="row g-4">
          {posts.map(p => (
            <div key={p.id} className="col-12 col-md-6 col-lg-4">
              <div className="card h-100 shadow-sm">
                <div className="card-body">
                  <h5 className="card-title">{p.title}</h5>
                  <p className="text-muted mb-2">{p.date}</p>
                  <p className="card-text">{p.excerpt}</p>
                  <a href={p.link} className="btn btn-outline-primary btn-sm">Lire</a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

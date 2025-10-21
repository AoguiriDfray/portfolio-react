import { useEffect, useState } from "react";

export default function Github() {
  const USER = "AoguiriDfray";
  const URL  = `https://api.github.com/users/${USER}`;
  const profileUrl = `https://github.com/${USER}`;

  const [data, setData]   = useState(null);
  const [state, setState] = useState({ loading: true, error: null });

  useEffect(() => {
    let ignore = false;
    setState({ loading: true, error: null });

    fetch(URL)
      .then(r => { if (!r.ok) throw new Error(`HTTP ${r.status}`); return r.json(); })
      .then(json => { if (!ignore) { setData(json); setState({ loading: false, error: null }); }})
      .catch(err => { if (!ignore) setState({ loading: false, error: err.message }); });

    return () => { ignore = true; };
  }, [URL]);

  if (state.loading) return <div className="container py-5">Chargement…</div>;
  if (state.error)   return <div className="container py-5 text-danger">Erreur : {state.error}</div>;

  return (
    <section className="py-5">
      <div className="container d-flex justify-content-center">
        <div className="card shadow-sm" style={{ maxWidth: 540 }}>
          <div className="row g-0 align-items-center">
            <div className="col-4 p-3 text-center">
              <img src={data.avatar_url} alt={data.login} className="img-fluid rounded-circle" />
            </div>
            <div className="col-8">
              <div className="card-body">
                <h5 className="card-title mb-1">{data.name ?? data.login}</h5>
                <p className="text-muted">@{data.login}</p>
                {data.bio && <p className="card-text">{data.bio}</p>}
                <p className="mb-2">
                  <strong>Repos :</strong> {data.public_repos} &nbsp;·&nbsp;
                  <strong>Followers :</strong> {data.followers} &nbsp;·&nbsp;
                  <strong>Following :</strong> {data.following}
                </p>
                <a
                  href={data?.html_url ?? profileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary btn-sm"
                >
                  Voir sur GitHub
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

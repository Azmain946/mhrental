import { Link } from 'react-router-dom'
import { STATS } from '../data/demo'

export function About() {
  return (
    <div className="about-page">
      <section className="about-hero">
        <div className="container">
          <span className="section-kicker">About MHRent</span>
          <h1>A calmer way to rent cars in Bangladesh</h1>
          <p>
            MHRent is a quote-first rental experience: riders request a trip, admins publish a fare,
            and confirmation happens only when the price is clear.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container story">
          <div>
            <h2>Why quote-first?</h2>
            <p>
              Long-distance and airport trips shouldn’t feel like a gamble. Drawing inspiration from
              modern travel products like ShareTrip and GoZayaan — and the service mix of platforms
              like Garibook — MHRent puts the fare conversation at the center of the product.
            </p>
          </div>
          <div className="stat-stack">
            {STATS.map((s) => (
              <div key={s.label}>
                <strong>{s.value}</strong>
                <span>{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section band">
        <div className="container cta">
          <div>
            <h2>Try the full demo flow</h2>
            <p>Book on the homepage, watch the admin price appear, then confirm.</p>
          </div>
          <Link to="/" className="btn btn-primary">
            Start booking
          </Link>
        </div>
      </section>

      <style>{`
        .about-hero {
          padding: 3.5rem 0 2rem;
          background:
            linear-gradient(135deg, rgba(11,79,108,0.08), transparent 50%),
            var(--page);
        }
        .about-hero h1 {
          font-size: clamp(2rem, 4vw, 3.2rem);
          max-width: 16ch;
          margin-bottom: 0.8rem;
        }
        .about-hero p {
          max-width: 52ch;
          color: var(--ink-soft);
          font-size: 1.08rem;
          line-height: 1.55;
        }
        .story {
          display: grid;
          grid-template-columns: 1.2fr 0.8fr;
          gap: 1.5rem;
          align-items: start;
        }
        .story h2 { font-size: 1.8rem; margin-bottom: 0.7rem; }
        .story p { color: var(--ink-soft); line-height: 1.6; }
        .stat-stack {
          display: grid;
          gap: 0.75rem;
        }
        .stat-stack > div {
          background: white;
          border-radius: 16px;
          padding: 1rem 1.1rem;
          box-shadow: var(--shadow-soft);
        }
        .stat-stack strong {
          display: block;
          font-family: var(--font-display);
          font-size: 1.4rem;
        }
        .stat-stack span { color: var(--muted); }
        .band .cta {
          display: flex;
          justify-content: space-between;
          gap: 1rem;
          flex-wrap: wrap;
          align-items: center;
          background: linear-gradient(120deg, #0b4f6c, #0f6b8f);
          color: white;
          border-radius: 22px;
          padding: 1.5rem 1.6rem;
        }
        .band p { color: rgba(255,255,255,0.78); margin-top: 0.35rem; }
        @media (max-width: 800px) {
          .story { grid-template-columns: 1fr; }
        }
      `}</style>
    </div>
  )
}

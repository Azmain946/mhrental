import { Link } from 'react-router-dom'
import { CARS, SERVICES } from '../data/demo'

export function Services() {
  return (
    <div className="services-page">
      <div className="container">
        <header className="head">
          <span className="section-kicker">Services</span>
          <h1>Intercity, airport, and hourly hire</h1>
          <p>Every request follows the same MHRent path: book → admin price → confirm.</p>
        </header>

        <div className="service-list">
          {SERVICES.map((service) => (
            <article key={service.id}>
              <img src={service.image} alt="" />
              <div>
                <h2>{service.title}</h2>
                <p>{service.copy}</p>
              </div>
            </article>
          ))}
        </div>

        <section className="fleet">
          <h2>Fleet types</h2>
          <div className="fleet-grid">
            {CARS.map((car) => (
              <article key={car.id}>
                <img src={car.image} alt={car.name} />
                <h3>{car.name}</h3>
                <p>
                  {car.seats} seats · {car.tagline}
                </p>
              </article>
            ))}
          </div>
          <Link to="/" className="btn btn-primary">
            Book with a car type
          </Link>
        </section>
      </div>
      <style>{`
        .services-page { padding: 2.5rem 0 4rem; }
        .head { margin-bottom: 1.75rem; max-width: 42rem; }
        .head h1 {
          font-size: clamp(1.9rem, 3.4vw, 2.8rem);
          margin-bottom: 0.5rem;
        }
        .head p { color: var(--ink-soft); font-size: 1.05rem; }
        .service-list { display: grid; gap: 1rem; }
        .service-list article {
          display: grid;
          grid-template-columns: 280px 1fr;
          gap: 1rem;
          background: white;
          border-radius: 20px;
          overflow: hidden;
          box-shadow: var(--shadow-soft);
        }
        .service-list img {
          width: 100%;
          height: 100%;
          min-height: 180px;
          object-fit: cover;
        }
        .service-list h2 { margin-bottom: 0.4rem; }
        .service-list p, .fleet p {
          color: var(--ink-soft);
          line-height: 1.5;
        }
        .service-list > article > div { padding: 1.25rem 1.25rem 1.25rem 0.25rem; }
        .fleet { margin-top: 3rem; }
        .fleet h2 { font-size: 1.8rem; margin-bottom: 1rem; }
        .fleet-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 0.9rem;
          margin-bottom: 1.25rem;
        }
        .fleet-grid article {
          background: white;
          border-radius: 18px;
          overflow: hidden;
          box-shadow: var(--shadow-soft);
        }
        .fleet-grid img { height: 150px; width: 100%; object-fit: cover; }
        .fleet-grid h3, .fleet-grid p { padding: 0 1rem; }
        .fleet-grid h3 { margin-top: 0.85rem; margin-bottom: 0.25rem; }
        .fleet-grid p { padding-bottom: 1rem; }
        @media (max-width: 860px) {
          .service-list article { grid-template-columns: 1fr; }
          .service-list > article > div { padding: 1rem 1.1rem 1.2rem; }
          .fleet-grid { grid-template-columns: 1fr 1fr; }
        }
        @media (max-width: 560px) {
          .fleet-grid { grid-template-columns: 1fr; }
        }
      `}</style>
    </div>
  )
}

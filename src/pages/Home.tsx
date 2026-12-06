import { motion } from 'framer-motion'
import { ArrowUpRight, ShieldCheck, Sparkles, Timer } from 'lucide-react'
import { Link } from 'react-router-dom'
import { BookingWidget } from '../components/BookingWidget'
import { SERVICES, STATS, STEPS, TESTIMONIALS } from '../data/demo'

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.35 },
  transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] as const },
}

export function Home() {
  return (
    <div className="home">
      <section className="hero">
        <div className="hero-media" aria-hidden>
          <img
            src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=2000&q=80"
            alt=""
          />
          <div className="hero-wash" />
        </div>

        <div className="container hero-content">
          <motion.div
            className="hero-copy"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="brand-hero">MHRent</p>
            <h1>Quote-first car travel across Bangladesh</h1>
            <p className="hero-sub">
              Book a trip, wait for an admin fare, then confirm when the price feels right.
            </p>
          </motion.div>

          <BookingWidget />
        </div>
      </section>

      <section className="section trust">
        <div className="container trust-grid">
          {STATS.map((stat, i) => (
            <motion.div key={stat.label} {...fadeUp} transition={{ ...fadeUp.transition, delay: i * 0.06 }}>
              <strong>{stat.value}</strong>
              <span>{stat.label}</span>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="container split">
          <motion.div {...fadeUp}>
            <span className="section-kicker">How MHRent works</span>
            <h2 className="section-title">Three calm steps from request to road</h2>
            <p className="section-copy">
              Inspired by modern travel booking flows — with a transparent ops quote before you
              commit.
            </p>
          </motion.div>
          <div className="steps">
            {STEPS.map((step, index) => (
              <motion.article key={step.title} className="step" {...fadeUp} transition={{ ...fadeUp.transition, delay: index * 0.08 }}>
                <span>{String(index + 1).padStart(2, '0')}</span>
                <h3>{step.title}</h3>
                <p>{step.copy}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="section services-band">
        <div className="container">
          <motion.div {...fadeUp}>
            <span className="section-kicker">Services</span>
            <h2 className="section-title">Built for the trips you actually take</h2>
          </motion.div>
          <div className="service-rows">
            {SERVICES.map((service, index) => (
              <motion.article
                key={service.id}
                className={`service-row ${index % 2 ? 'flip' : ''}`}
                {...fadeUp}
              >
                <div className="service-copy">
                  <h3>{service.title}</h3>
                  <p>{service.copy}</p>
                  <Link to="/services" className="text-link">
                    Explore services <ArrowUpRight size={16} />
                  </Link>
                </div>
                <div className="service-visual">
                  <img src={service.image} alt="" />
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="section promises">
        <div className="container promise-grid">
          {[
            {
              icon: ShieldCheck,
              title: 'Confirm only after price',
              copy: 'No blind bookings. Admin sets the fare, you decide.',
            },
            {
              icon: Timer,
              title: 'Fast ops response',
              copy: 'Demo quotes arrive in seconds so you can feel the full flow.',
            },
            {
              icon: Sparkles,
              title: 'Smooth modern UX',
              copy: 'Soft motion, clear hierarchy, and a booking panel that stays in control.',
            },
          ].map((item, i) => (
            <motion.div key={item.title} className="promise" {...fadeUp} transition={{ ...fadeUp.transition, delay: i * 0.07 }}>
              <item.icon size={22} />
              <h3>{item.title}</h3>
              <p>{item.copy}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="container">
          <motion.div {...fadeUp}>
            <span className="section-kicker">Riders say</span>
            <h2 className="section-title">Stories from the road</h2>
          </motion.div>
          <div className="quotes">
            {TESTIMONIALS.map((t, i) => (
              <motion.blockquote key={t.name} {...fadeUp} transition={{ ...fadeUp.transition, delay: i * 0.08 }}>
                <p>“{t.quote}”</p>
                <footer>
                  <strong>{t.name}</strong>
                  <span>{t.role}</span>
                </footer>
              </motion.blockquote>
            ))}
          </div>
        </div>
      </section>

      <section className="cta-band">
        <div className="container cta-inner">
          <div>
            <h2>Ready when you are</h2>
            <p>Start on the homepage, get a quote, confirm your ride.</p>
          </div>
          <a href="#top" className="btn btn-primary" onClick={(e) => {
            e.preventDefault()
            window.scrollTo({ top: 0, behavior: 'smooth' })
          }}>
            Book a trip
          </a>
        </div>
      </section>

      <style>{`
        .hero {
          position: relative;
          min-height: 100vh;
          color: white;
          display: grid;
          align-items: end;
          padding: calc(var(--nav-h) + 1.5rem) 0 3.5rem;
          overflow: hidden;
        }
        .hero-media {
          position: absolute;
          inset: 0;
        }
        .hero-media img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transform: scale(1.04);
          animation: heroDrift 18s ease-in-out infinite alternate;
        }
        .hero-wash {
          position: absolute;
          inset: 0;
          background:
            linear-gradient(180deg, rgba(6, 24, 34, 0.55) 0%, rgba(6, 24, 34, 0.28) 38%, rgba(6, 24, 34, 0.78) 100%),
            linear-gradient(90deg, rgba(8, 38, 52, 0.55), transparent 55%);
        }
        .hero-content {
          position: relative;
          z-index: 1;
          display: grid;
          gap: 1.75rem;
        }
        .brand-hero {
          font-family: var(--font-display);
          font-size: clamp(2.6rem, 7vw, 5.4rem);
          font-weight: 800;
          letter-spacing: -0.05em;
          line-height: 0.92;
          margin-bottom: 0.55rem;
        }
        .brand-hero::after {
          content: '';
          display: inline-block;
          width: 0.55em;
          height: 0.55em;
          margin-left: 0.18em;
          border-radius: 0.18em;
          background: var(--accent);
          transform: translateY(-0.08em);
        }
        .hero-copy h1 {
          font-size: clamp(1.35rem, 2.8vw, 2rem);
          font-weight: 650;
          max-width: 18ch;
          line-height: 1.15;
          color: rgba(255,255,255,0.94);
        }
        .hero-sub {
          margin-top: 0.7rem;
          max-width: 34ch;
          color: rgba(255,255,255,0.78);
          font-size: 1.05rem;
          line-height: 1.5;
        }
        .trust {
          padding-top: 0;
          margin-top: -1.5rem;
          position: relative;
          z-index: 2;
        }
        .trust-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 0.85rem;
          background: white;
          border-radius: 22px;
          padding: 1.25rem;
          box-shadow: var(--shadow-soft);
          border: 1px solid rgba(16,35,45,0.05);
        }
        .trust-grid strong {
          display: block;
          font-family: var(--font-display);
          font-size: 1.55rem;
          letter-spacing: -0.03em;
        }
        .trust-grid span {
          color: var(--muted);
          font-size: 0.9rem;
        }
        .split {
          display: grid;
          grid-template-columns: 0.9fr 1.1fr;
          gap: 2rem;
          align-items: start;
        }
        .steps { display: grid; gap: 0.9rem; }
        .step {
          background: white;
          border-radius: 18px;
          padding: 1.2rem 1.25rem;
          border: 1px solid rgba(16,35,45,0.06);
          box-shadow: var(--shadow-soft);
        }
        .step span {
          font-family: var(--font-display);
          color: var(--brand);
          font-weight: 800;
          font-size: 1.1rem;
        }
        .step h3 { margin: 0.35rem 0 0.4rem; font-size: 1.2rem; }
        .step p { color: var(--ink-soft); line-height: 1.5; }
        .services-band {
          background:
            linear-gradient(180deg, transparent, rgba(11,79,108,0.05)),
            var(--page);
        }
        .service-rows { margin-top: 2rem; display: grid; gap: 1.5rem; }
        .service-row {
          display: grid;
          grid-template-columns: 1fr 1.1fr;
          gap: 1.25rem;
          align-items: center;
        }
        .service-row.flip .service-copy { order: 2; }
        .service-copy h3 {
          font-size: clamp(1.5rem, 2.5vw, 2rem);
          margin-bottom: 0.55rem;
        }
        .service-copy p {
          color: var(--ink-soft);
          line-height: 1.55;
          max-width: 36ch;
          margin-bottom: 0.9rem;
        }
        .text-link {
          display: inline-flex;
          align-items: center;
          gap: 0.3rem;
          font-weight: 700;
          color: var(--brand);
        }
        .service-visual {
          border-radius: 22px;
          overflow: hidden;
          min-height: 240px;
          box-shadow: var(--shadow-soft);
        }
        .service-visual img {
          width: 100%;
          height: 100%;
          min-height: 240px;
          object-fit: cover;
        }
        .promise-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1rem;
        }
        .promise {
          padding: 1.35rem;
          border-radius: 20px;
          background: linear-gradient(160deg, #0b4f6c, #083546);
          color: white;
          min-height: 180px;
        }
        .promise svg { color: var(--accent); margin-bottom: 0.85rem; }
        .promise h3 { margin-bottom: 0.45rem; font-size: 1.2rem; }
        .promise p { color: rgba(255,255,255,0.75); line-height: 1.5; }
        .quotes {
          margin-top: 1.75rem;
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1rem;
        }
        .quotes blockquote {
          margin: 0;
          background: white;
          border-radius: 18px;
          padding: 1.25rem;
          border-top: 4px solid var(--accent);
          box-shadow: var(--shadow-soft);
        }
        .quotes p { line-height: 1.55; margin-bottom: 1rem; }
        .quotes footer { display: grid; gap: 0.15rem; }
        .quotes span { color: var(--muted); font-size: 0.88rem; }
        .cta-band {
          padding: 2.5rem 0 4rem;
        }
        .cta-inner {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 1rem;
          flex-wrap: wrap;
          padding: 1.6rem 1.7rem;
          border-radius: 24px;
          background:
            radial-gradient(500px 180px at 10% 0%, rgba(245,179,1,0.35), transparent 60%),
            linear-gradient(120deg, #0b4f6c, #0f6b8f);
          color: white;
        }
        .cta-inner h2 {
          font-size: clamp(1.5rem, 3vw, 2.1rem);
          margin-bottom: 0.35rem;
        }
        .cta-inner p { color: rgba(255,255,255,0.78); }
        @keyframes heroDrift {
          from { transform: scale(1.04) translateY(0); }
          to { transform: scale(1.08) translateY(-1.5%); }
        }
        @media (max-width: 900px) {
          .trust-grid, .promise-grid, .quotes { grid-template-columns: 1fr 1fr; }
          .split, .service-row, .service-row.flip .service-copy { grid-template-columns: 1fr; }
          .service-row.flip .service-copy { order: 0; }
        }
        @media (max-width: 640px) {
          .trust-grid, .promise-grid, .quotes { grid-template-columns: 1fr; }
          .hero { align-items: start; padding-top: calc(var(--nav-h) + 1.1rem); }
        }
      `}</style>
    </div>
  )
}

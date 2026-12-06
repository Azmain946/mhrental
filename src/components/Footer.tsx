import { Link } from 'react-router-dom'

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div>
          <div className="footer-brand">MHRent</div>
          <p>
            Bangladesh’s quote-first car rental. Request a trip, receive an admin fare, then confirm
            when it feels right.
          </p>
        </div>
        <div>
          <h4>Explore</h4>
          <Link to="/">Book a trip</Link>
          <Link to="/services">Services</Link>
          <Link to="/bookings">My trips</Link>
          <Link to="/about">About</Link>
        </div>
        <div>
          <h4>Ops</h4>
          <Link to="/admin">Admin pricing</Link>
          <Link to="/login">Sign in</Link>
          <a href="mailto:hello@mhrent.demo">hello@mhrent.demo</a>
          <span>+880 96 0000 0000</span>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} MHRent · demo frontend</span>
        <span>Built for smooth booking UX</span>
      </div>
      <style>{`
        .site-footer {
          margin-top: auto;
          background:
            linear-gradient(160deg, #062636 0%, #0b4f6c 55%, #0a3d54 100%);
          color: rgba(255,255,255,0.86);
          padding: 3.5rem 0 1.5rem;
        }
        .footer-grid {
          display: grid;
          gap: 2rem;
          grid-template-columns: 1.4fr 1fr 1fr;
          padding-bottom: 2rem;
          border-bottom: 1px solid rgba(255,255,255,0.12);
        }
        .footer-brand {
          font-family: var(--font-display);
          font-size: 1.8rem;
          font-weight: 800;
          letter-spacing: -0.04em;
          color: white;
          margin-bottom: 0.75rem;
        }
        .site-footer p {
          max-width: 34ch;
          line-height: 1.55;
          color: rgba(255,255,255,0.72);
        }
        .site-footer h4 {
          color: white;
          margin-bottom: 0.85rem;
          font-size: 0.95rem;
        }
        .site-footer a,
        .site-footer span {
          display: block;
          margin-bottom: 0.55rem;
          color: rgba(255,255,255,0.72);
        }
        .site-footer a:hover { color: var(--accent); }
        .footer-bottom {
          display: flex;
          justify-content: space-between;
          gap: 1rem;
          flex-wrap: wrap;
          padding-top: 1.25rem;
          font-size: 0.88rem;
          color: rgba(255,255,255,0.55);
        }
        @media (max-width: 768px) {
          .footer-grid { grid-template-columns: 1fr; }
        }
      `}</style>
    </footer>
  )
}

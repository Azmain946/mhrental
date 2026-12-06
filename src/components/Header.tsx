import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { useBookings } from '../context/BookingContext'

const links = [
  { to: '/', label: 'Book' },
  { to: '/services', label: 'Services' },
  { to: '/bookings', label: 'My trips' },
  { to: '/admin', label: 'Admin' },
  { to: '/about', label: 'About' },
]

export function Header() {
  const { user, logout } = useBookings()
  const [open, setOpen] = useState(false)
  const location = useLocation()
  const overHero = location.pathname === '/'

  return (
    <header className={`site-header ${overHero ? 'on-hero' : ''}`}>
      <div className="container header-inner">
        <Link to="/" className="brand" aria-label="MHRent home">
          <span className="brand-mark" aria-hidden>
            MH
          </span>
          <span className="brand-text">
            MH<span>Rent</span>
          </span>
        </Link>

        <nav className="desktop-nav" aria-label="Primary">
          {links.map((link) => (
            <NavLink key={link.to} to={link.to} end={link.to === '/'}>
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="header-actions">
          {user ? (
            <>
              <span className="user-chip">
                {user.role === 'admin' ? 'Admin' : user.name.split(' ')[0]}
              </span>
              <button type="button" className="btn btn-ghost header-btn" onClick={logout}>
                Sign out
              </button>
            </>
          ) : (
            <Link to="/login" className="btn btn-brand header-btn">
              Sign in
            </Link>
          )}
          <button
            type="button"
            className="menu-toggle"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            className="mobile-nav"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
          >
            {links.map((link) => (
              <NavLink key={link.to} to={link.to} end={link.to === '/'} onClick={() => setOpen(false)}>
                {link.label}
              </NavLink>
            ))}
            {!user && (
              <Link to="/login" className="btn btn-primary" onClick={() => setOpen(false)}>
                Sign in
              </Link>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        .site-header {
          position: sticky;
          top: 0;
          z-index: 40;
          height: var(--nav-h);
          backdrop-filter: blur(16px);
          background: rgba(238, 243, 246, 0.82);
          border-bottom: 1px solid rgba(16, 35, 45, 0.06);
        }
        .site-header.on-hero {
          position: absolute;
          inset: 0 0 auto;
          background: linear-gradient(180deg, rgba(8, 30, 40, 0.55), transparent);
          border-bottom: 0;
          color: white;
        }
        .header-inner {
          height: var(--nav-h);
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 1rem;
        }
        .brand {
          display: inline-flex;
          align-items: center;
          gap: 0.65rem;
          font-family: var(--font-display);
          font-weight: 800;
          font-size: 1.35rem;
          letter-spacing: -0.04em;
        }
        .brand-mark {
          width: 2.2rem;
          height: 2.2rem;
          border-radius: 0.7rem;
          display: grid;
          place-items: center;
          background: var(--accent);
          color: var(--accent-ink);
          font-size: 0.78rem;
        }
        .on-hero .brand-text span { color: var(--accent); }
        .brand-text span { color: var(--brand); }
        .desktop-nav {
          display: none;
          gap: 0.25rem;
        }
        .desktop-nav a {
          padding: 0.55rem 0.85rem;
          border-radius: 999px;
          font-weight: 600;
          color: inherit;
          opacity: 0.82;
        }
        .desktop-nav a.active,
        .desktop-nav a:hover {
          opacity: 1;
          background: rgba(255,255,255,0.14);
        }
        .site-header:not(.on-hero) .desktop-nav a.active,
        .site-header:not(.on-hero) .desktop-nav a:hover {
          background: rgba(11, 79, 108, 0.08);
          color: var(--brand-deep);
        }
        .header-actions {
          display: flex;
          align-items: center;
          gap: 0.55rem;
        }
        .user-chip {
          display: none;
          padding: 0.4rem 0.75rem;
          border-radius: 999px;
          background: rgba(255,255,255,0.16);
          font-size: 0.85rem;
          font-weight: 600;
        }
        .site-header:not(.on-hero) .user-chip {
          background: var(--brand-soft);
          color: var(--brand-deep);
        }
        .header-btn {
          padding: 0.65rem 1rem;
          font-size: 0.92rem;
        }
        .on-hero .btn-ghost {
          border-color: rgba(255,255,255,0.28);
          color: white;
        }
        .menu-toggle {
          display: grid;
          place-items: center;
          width: 2.5rem;
          height: 2.5rem;
          border: 1px solid rgba(16,35,45,0.12);
          border-radius: 999px;
          background: rgba(255,255,255,0.7);
        }
        .on-hero .menu-toggle {
          border-color: rgba(255,255,255,0.28);
          background: rgba(255,255,255,0.12);
          color: white;
        }
        .mobile-nav {
          position: absolute;
          left: 1rem;
          right: 1rem;
          top: calc(var(--nav-h) + 0.4rem);
          display: grid;
          gap: 0.35rem;
          padding: 1rem;
          border-radius: 18px;
          background: white;
          color: var(--ink);
          box-shadow: var(--shadow);
        }
        .mobile-nav a {
          padding: 0.85rem 0.9rem;
          border-radius: 12px;
          font-weight: 600;
        }
        .mobile-nav a.active {
          background: var(--brand-soft);
          color: var(--brand-deep);
        }
        @media (min-width: 920px) {
          .desktop-nav { display: flex; }
          .menu-toggle { display: none; }
          .user-chip { display: inline-flex; }
          .mobile-nav { display: none !important; }
        }
      `}</style>
    </header>
  )
}

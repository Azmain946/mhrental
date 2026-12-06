import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useBookings } from '../context/BookingContext'

export function Login() {
  const { loginAs } = useBookings()
  const navigate = useNavigate()
  const [role, setRole] = useState<'rider' | 'admin'>('rider')
  const [name, setName] = useState('Demo Rider')
  const [phone, setPhone] = useState('+8801712345678')

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    loginAs(role, name, phone)
    navigate(role === 'admin' ? '/admin' : '/bookings')
  }

  return (
    <div className="login-page">
      <div className="container">
        <form className="card" onSubmit={onSubmit}>
          <span className="section-kicker">Welcome</span>
          <h1>Sign in to MHRent</h1>
          <p>Demo auth only — choose a rider or admin session to explore the full flow.</p>

          <div className="segmented">
            <button type="button" className={role === 'rider' ? 'active' : ''} onClick={() => setRole('rider')}>
              Rider
            </button>
            <button type="button" className={role === 'admin' ? 'active' : ''} onClick={() => setRole('admin')}>
              Admin
            </button>
          </div>

          <div className="field">
            <label htmlFor="name">Name</label>
            <input id="name" value={name} onChange={(e) => setName(e.target.value)} required />
          </div>
          <div className="field">
            <label htmlFor="phone">Phone</label>
            <input id="phone" value={phone} onChange={(e) => setPhone(e.target.value)} required />
          </div>

          <button type="submit" className="btn btn-primary">
            Continue
          </button>
        </form>
      </div>
      <style>{`
        .login-page {
          min-height: calc(100vh - var(--nav-h));
          display: grid;
          align-items: center;
          padding: 2rem 0 3rem;
        }
        .card {
          max-width: 460px;
          margin: 0 auto;
          background: white;
          border-radius: 24px;
          padding: 1.75rem;
          display: grid;
          gap: 0.9rem;
          box-shadow: var(--shadow);
        }
        .card h1 { font-size: 2rem; }
        .card > p { color: var(--ink-soft); line-height: 1.5; }
        .segmented {
          display: inline-flex;
          gap: 0.35rem;
          padding: 0.3rem;
          border-radius: 999px;
          background: #eef3f6;
          width: fit-content;
        }
        .segmented button {
          border: 0;
          background: transparent;
          border-radius: 999px;
          padding: 0.55rem 0.95rem;
          font-weight: 700;
        }
        .segmented button.active {
          background: var(--brand);
          color: white;
        }
      `}</style>
    </div>
  )
}

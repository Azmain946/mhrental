import { AnimatePresence, motion } from 'framer-motion'
import { ArrowLeft, CheckCircle2, Clock3, MapPinned, Sparkles } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { StatusBadge } from '../components/StatusBadge'
import { useBookings } from '../context/BookingContext'
import { formatBdt, getCar } from '../data/demo'

export function TripDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { getBooking, confirmBooking, cancelBooking, simulateAdminQuote } = useBookings()
  const booking = getBooking(id || '')
  const car = booking ? getCar(booking.carTypeId) : undefined
  const [confirming, setConfirming] = useState(false)
  const [pulse, setPulse] = useState(0)

  useEffect(() => {
    if (!booking || booking.status !== 'awaiting_price') return
    const t = window.setInterval(() => setPulse((p) => p + 1), 700)
    return () => clearInterval(t)
  }, [booking])

  useEffect(() => {
    if (booking?.status === 'awaiting_price') {
      // Safety: if user refreshed mid-wait, resume simulated quote
      simulateAdminQuote(booking.id, 1800)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [booking?.id])

  const tripLabel = useMemo(() => {
    if (!booking) return ''
    if (booking.tripType === 'hourly') return `Hourly · ${booking.hours}h`
    if (booking.tripType === 'round') return 'Round way'
    return booking.service === 'airport' ? 'Airport transfer' : 'One way'
  }, [booking])

  if (!booking) {
    return (
      <div className="container missing">
        <h1>Trip not found</h1>
        <p>This booking may have been cleared from demo storage.</p>
        <Link to="/" className="btn btn-brand">
          Back home
        </Link>
        <style>{`.missing{padding:6rem 0;display:grid;gap:1rem;}`}</style>
      </div>
    )
  }

  const onConfirm = async () => {
    setConfirming(true)
    await new Promise((r) => setTimeout(r, 450))
    confirmBooking(booking.id)
    setConfirming(false)
  }

  return (
    <div className="trip-page">
      <div className="container">
        <button type="button" className="back" onClick={() => navigate(-1)}>
          <ArrowLeft size={16} /> Back
        </button>

        <div className="trip-layout">
          <section className="trip-main">
            <div className="title-row">
              <div>
                <span className="section-kicker">Trip {booking.id}</span>
                <h1>{car?.name || 'Car'} booking</h1>
              </div>
              <StatusBadge status={booking.status} />
            </div>

            <AnimatePresence mode="wait">
              {booking.status === 'awaiting_price' && (
                <motion.div
                  key="waiting"
                  className="panel waiting"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                >
                  <div className="orbit" aria-hidden>
                    <span />
                    <span />
                    <span />
                  </div>
                  <h2>Waiting for admin price</h2>
                  <p>
                    MHRent ops is reviewing your route
                    {pulse % 3 === 0 ? '…' : pulse % 3 === 1 ? '..' : '.'}
                  </p>
                  <div className="skeleton-price" />
                </motion.div>
              )}

              {booking.status === 'priced' && (
                <motion.div
                  key="priced"
                  className="panel priced"
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ type: 'spring', stiffness: 260, damping: 22 }}
                >
                  <div className="price-chip">
                    <Sparkles size={16} /> Admin quote ready
                  </div>
                  <p className="price-label">Your fare</p>
                  <p className="price-value">{formatBdt(booking.adminPrice || 0)}</p>
                  {booking.adminNote && <p className="price-note">{booking.adminNote}</p>}
                  <div className="actions">
                    <button
                      type="button"
                      className="btn btn-primary"
                      disabled={confirming}
                      onClick={onConfirm}
                    >
                      {confirming ? 'Confirming…' : 'Confirm booking'}
                      <CheckCircle2 size={18} />
                    </button>
                    <button
                      type="button"
                      className="btn btn-ghost"
                      onClick={() => cancelBooking(booking.id)}
                    >
                      Decline
                    </button>
                  </div>
                </motion.div>
              )}

              {booking.status === 'confirmed' && (
                <motion.div
                  key="confirmed"
                  className="panel confirmed"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  <CheckCircle2 size={28} />
                  <h2>Booking confirmed</h2>
                  <p>
                    You’re locked in at <strong>{formatBdt(booking.adminPrice || 0)}</strong>. Track
                    it anytime under My trips.
                  </p>
                  <div className="actions">
                    <Link to="/bookings" className="btn btn-brand">
                      View my trips
                    </Link>
                    <Link to="/" className="btn btn-ghost">
                      Book another
                    </Link>
                  </div>
                </motion.div>
              )}

              {(booking.status === 'cancelled' || booking.status === 'completed') && (
                <motion.div key="done" className="panel muted" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                  <h2>{booking.status === 'cancelled' ? 'Trip declined' : 'Trip completed'}</h2>
                  <p>
                    {booking.adminPrice
                      ? `Final recorded fare: ${formatBdt(booking.adminPrice)}.`
                      : 'No fare was accepted for this request.'}
                  </p>
                  <Link to="/" className="btn btn-brand">
                    Book a new trip
                  </Link>
                </motion.div>
              )}
            </AnimatePresence>
          </section>

          <aside className="trip-side">
            {car && (
              <div className="car-card">
                <img src={car.image} alt={car.name} />
                <div>
                  <h3>{car.name}</h3>
                  <p>
                    {car.seats} seats · {car.tagline}
                  </p>
                </div>
              </div>
            )}

            <div className="meta-card">
              <h3>Trip details</h3>
              <ul>
                <li>
                  <MapPinned size={16} />
                  <div>
                    <strong>Pickup</strong>
                    <span>{booking.pickup}</span>
                  </div>
                </li>
                <li>
                  <MapPinned size={16} />
                  <div>
                    <strong>Drop-off</strong>
                    <span>{booking.dropoff}</span>
                  </div>
                </li>
                <li>
                  <Clock3 size={16} />
                  <div>
                    <strong>{tripLabel}</strong>
                    <span>
                      {new Date(booking.pickupAt).toLocaleString('en-GB', {
                        dateStyle: 'medium',
                        timeStyle: 'short',
                      })}
                    </span>
                  </div>
                </li>
              </ul>
              <p className="rider">
                Rider · {booking.passengerName} · {booking.phone}
              </p>
            </div>
          </aside>
        </div>
      </div>

      <style>{`
        .trip-page { padding: 2rem 0 4rem; }
        .back {
          border: 0;
          background: transparent;
          display: inline-flex;
          align-items: center;
          gap: 0.35rem;
          font-weight: 650;
          color: var(--ink-soft);
          margin-bottom: 1.25rem;
          padding: 0;
        }
        .trip-layout {
          display: grid;
          grid-template-columns: 1.25fr 0.85fr;
          gap: 1.25rem;
          align-items: start;
        }
        .title-row {
          display: flex;
          justify-content: space-between;
          gap: 1rem;
          align-items: start;
          margin-bottom: 1.1rem;
        }
        .title-row h1 {
          font-size: clamp(1.7rem, 3vw, 2.4rem);
        }
        .panel {
          background: white;
          border-radius: 24px;
          padding: 1.5rem;
          box-shadow: var(--shadow-soft);
          border: 1px solid rgba(16,35,45,0.06);
        }
        .waiting {
          background:
            radial-gradient(500px 180px at 0% 0%, rgba(245,179,1,0.16), transparent 55%),
            white;
          text-align: center;
          padding: 2rem 1.5rem;
        }
        .waiting h2, .confirmed h2, .muted h2 { margin: 0.7rem 0 0.4rem; }
        .waiting p, .confirmed p, .muted p, .price-note {
          color: var(--ink-soft);
          line-height: 1.5;
        }
        .orbit {
          width: 64px;
          height: 64px;
          margin: 0 auto;
          border-radius: 50%;
          border: 3px solid var(--brand-soft);
          border-top-color: var(--brand);
          animation: spin 0.9s linear infinite;
        }
        .skeleton-price {
          margin: 1.25rem auto 0;
          width: min(220px, 70%);
          height: 3rem;
          border-radius: 14px;
          background: linear-gradient(90deg, #eef3f6, #f8fbfd, #eef3f6);
          background-size: 200% 100%;
          animation: shimmer 1.2s ease infinite;
        }
        .priced {
          background:
            linear-gradient(160deg, rgba(11,79,108,0.05), transparent 40%),
            white;
        }
        .price-chip {
          display: inline-flex;
          align-items: center;
          gap: 0.4rem;
          background: var(--brand-soft);
          color: var(--brand-deep);
          border-radius: 999px;
          padding: 0.4rem 0.75rem;
          font-weight: 700;
          font-size: 0.85rem;
        }
        .price-label {
          margin-top: 1rem;
          color: var(--muted);
          text-transform: uppercase;
          letter-spacing: 0.08em;
          font-size: 0.75rem;
          font-weight: 700;
        }
        .price-value {
          font-family: var(--font-display);
          font-size: clamp(2.4rem, 5vw, 3.4rem);
          letter-spacing: -0.04em;
          margin: 0.15rem 0 0.45rem;
        }
        .actions {
          display: flex;
          flex-wrap: wrap;
          gap: 0.65rem;
          margin-top: 1.25rem;
        }
        .confirmed {
          background: linear-gradient(160deg, #dff5ea, white 55%);
        }
        .confirmed svg { color: var(--success); }
        .car-card, .meta-card {
          background: white;
          border-radius: 22px;
          overflow: hidden;
          box-shadow: var(--shadow-soft);
          border: 1px solid rgba(16,35,45,0.06);
          margin-bottom: 1rem;
        }
        .car-card img {
          width: 100%;
          height: 180px;
          object-fit: cover;
        }
        .car-card > div, .meta-card { padding: 1.1rem 1.15rem; }
        .car-card p, .meta-card span, .rider {
          color: var(--ink-soft);
          font-size: 0.92rem;
        }
        .meta-card ul {
          list-style: none;
          margin: 0.9rem 0;
          padding: 0;
          display: grid;
          gap: 0.85rem;
        }
        .meta-card li {
          display: grid;
          grid-template-columns: auto 1fr;
          gap: 0.65rem;
          align-items: start;
        }
        .meta-card li svg { color: var(--brand); margin-top: 0.15rem; }
        .meta-card strong { display: block; }
        @keyframes spin { to { transform: rotate(360deg); } }
        @keyframes shimmer {
          0% { background-position: 100% 0; }
          100% { background-position: -100% 0; }
        }
        @media (max-width: 900px) {
          .trip-layout { grid-template-columns: 1fr; }
        }
      `}</style>
    </div>
  )
}

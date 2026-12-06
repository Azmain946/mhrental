import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { StatusBadge } from '../components/StatusBadge'
import { useBookings } from '../context/BookingContext'
import { formatBdt, getCar } from '../data/demo'

export function Bookings() {
  const { bookings, user } = useBookings()
  const mine = user
    ? bookings.filter((b) => b.phone === user.phone || user.role === 'admin')
    : bookings

  return (
    <div className="bookings-page">
      <div className="container">
        <div className="head">
          <div>
            <span className="section-kicker">My trips</span>
            <h1>Your MHRent bookings</h1>
            <p>Follow quotes, confirm fares, and revisit past rides.</p>
          </div>
          <Link to="/" className="btn btn-primary">
            Book a trip
          </Link>
        </div>

        {mine.length === 0 ? (
          <div className="empty">
            <h2>No trips yet</h2>
            <p>Start from the homepage booking panel.</p>
          </div>
        ) : (
          <div className="list">
            {mine.map((booking, i) => {
              const car = getCar(booking.carTypeId)
              return (
                <motion.article
                  key={booking.id}
                  className="row"
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.04 }}
                >
                  <div className="thumb">
                    {car && <img src={car.image} alt="" />}
                  </div>
                  <div className="info">
                    <div className="top">
                      <h2>
                        {car?.name} · {booking.id}
                      </h2>
                      <StatusBadge status={booking.status} />
                    </div>
                    <p>
                      {booking.pickup} → {booking.dropoff}
                    </p>
                    <p className="meta">
                      {new Date(booking.pickupAt).toLocaleString('en-GB', {
                        dateStyle: 'medium',
                        timeStyle: 'short',
                      })}
                      {booking.adminPrice ? ` · ${formatBdt(booking.adminPrice)}` : ' · awaiting quote'}
                    </p>
                  </div>
                  <Link to={`/trip/${booking.id}`} className="btn btn-soft">
                    Open
                  </Link>
                </motion.article>
              )
            })}
          </div>
        )}
      </div>
      <style>{`
        .bookings-page { padding: 2.5rem 0 4rem; }
        .head {
          display: flex;
          justify-content: space-between;
          gap: 1rem;
          align-items: end;
          margin-bottom: 1.5rem;
          flex-wrap: wrap;
        }
        .head h1 {
          font-size: clamp(1.8rem, 3vw, 2.6rem);
          margin-bottom: 0.35rem;
        }
        .head p { color: var(--ink-soft); }
        .list { display: grid; gap: 0.85rem; }
        .row {
          display: grid;
          grid-template-columns: 120px 1fr auto;
          gap: 1rem;
          align-items: center;
          background: white;
          border-radius: 18px;
          padding: 0.85rem;
          box-shadow: var(--shadow-soft);
          border: 1px solid rgba(16,35,45,0.05);
        }
        .thumb {
          border-radius: 14px;
          overflow: hidden;
          height: 88px;
          background: var(--page-deep);
        }
        .thumb img { width: 100%; height: 100%; object-fit: cover; }
        .top {
          display: flex;
          gap: 0.65rem;
          flex-wrap: wrap;
          align-items: center;
          margin-bottom: 0.25rem;
        }
        .info h2 { font-size: 1.1rem; }
        .info p { color: var(--ink-soft); }
        .meta { font-size: 0.9rem; margin-top: 0.25rem; }
        .empty {
          background: white;
          border-radius: 18px;
          padding: 2rem;
          text-align: center;
        }
        @media (max-width: 720px) {
          .row { grid-template-columns: 1fr; }
          .thumb { height: 140px; }
        }
      `}</style>
    </div>
  )
}

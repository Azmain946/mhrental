import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { StatusBadge } from '../components/StatusBadge'
import { useBookings } from '../context/BookingContext'
import { formatBdt, getCar, suggestAdminPrice } from '../data/demo'

export function Admin() {
  const { bookings, user, loginAs, setAdminPrice } = useBookings()
  const [drafts, setDrafts] = useState<Record<string, { price: string; note: string }>>({})

  const queue = useMemo(
    () =>
      [...bookings].sort(
        (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
      ),
    [bookings],
  )

  const awaiting = queue.filter((b) => b.status === 'awaiting_price')

  if (!user || user.role !== 'admin') {
    return (
      <div className="admin-gate">
        <div className="container">
          <div className="gate-card">
            <span className="section-kicker">Admin</span>
            <h1>Price trips for riders</h1>
            <p>
              Enter the demo admin console to review requests and publish fares. Riders confirm only
              after your quote appears.
            </p>
            <button type="button" className="btn btn-brand" onClick={() => loginAs('admin')}>
              Continue as admin
            </button>
          </div>
        </div>
        <style>{`
          .admin-gate { padding: 4rem 0; }
          .gate-card {
            max-width: 560px;
            background: white;
            border-radius: 24px;
            padding: 2rem;
            box-shadow: var(--shadow-soft);
          }
          .gate-card h1 { font-size: 2rem; margin-bottom: 0.55rem; }
          .gate-card p { color: var(--ink-soft); margin-bottom: 1.25rem; line-height: 1.55; }
        `}</style>
      </div>
    )
  }

  return (
    <div className="admin-page">
      <div className="container">
        <div className="head">
          <div>
            <span className="section-kicker">Ops desk</span>
            <h1>Admin pricing</h1>
            <p>
              {awaiting.length} trip{awaiting.length === 1 ? '' : 's'} waiting for a fare.
            </p>
          </div>
        </div>

        <div className="queue">
          {queue.map((booking) => {
            const car = getCar(booking.carTypeId)
            const draft = drafts[booking.id] || {
              price: String(booking.adminPrice || suggestAdminPrice(booking)),
              note: booking.adminNote || 'Quoted by MHRent ops · includes fuel & driver',
            }
            return (
              <article key={booking.id} className="item">
                <div className="item-top">
                  <div>
                    <h2>
                      {booking.id} · {car?.name}
                    </h2>
                    <p>
                      {booking.pickup} → {booking.dropoff}
                    </p>
                  </div>
                  <StatusBadge status={booking.status} />
                </div>
                <div className="item-meta">
                  <span>
                    {new Date(booking.pickupAt).toLocaleString('en-GB', {
                      dateStyle: 'medium',
                      timeStyle: 'short',
                    })}
                  </span>
                  <span>
                    {booking.passengerName} · {booking.phone}
                  </span>
                  {booking.adminPrice != null && <span>Current: {formatBdt(booking.adminPrice)}</span>}
                </div>

                {(booking.status === 'awaiting_price' || booking.status === 'priced') && (
                  <div className="price-form">
                    <div className="field">
                      <label>Admin price (BDT)</label>
                      <input
                        type="number"
                        min={500}
                        step={50}
                        value={draft.price}
                        onChange={(e) =>
                          setDrafts((prev) => ({
                            ...prev,
                            [booking.id]: { ...draft, price: e.target.value },
                          }))
                        }
                      />
                    </div>
                    <div className="field">
                      <label>Note</label>
                      <input
                        value={draft.note}
                        onChange={(e) =>
                          setDrafts((prev) => ({
                            ...prev,
                            [booking.id]: { ...draft, note: e.target.value },
                          }))
                        }
                      />
                    </div>
                    <button
                      type="button"
                      className="btn btn-primary"
                      onClick={() => setAdminPrice(booking.id, Number(draft.price), draft.note)}
                    >
                      {booking.status === 'priced' ? 'Update price' : 'Publish price'}
                    </button>
                  </div>
                )}

                <Link to={`/trip/${booking.id}`} className="open-link">
                  Open rider view
                </Link>
              </article>
            )
          })}
        </div>
      </div>
      <style>{`
        .admin-page { padding: 2.5rem 0 4rem; }
        .head { margin-bottom: 1.4rem; }
        .head h1 { font-size: clamp(1.8rem, 3vw, 2.5rem); margin-bottom: 0.3rem; }
        .head p { color: var(--ink-soft); }
        .queue { display: grid; gap: 0.9rem; }
        .item {
          background: white;
          border-radius: 20px;
          padding: 1.15rem 1.2rem;
          box-shadow: var(--shadow-soft);
          border: 1px solid rgba(16,35,45,0.05);
        }
        .item-top {
          display: flex;
          justify-content: space-between;
          gap: 1rem;
          align-items: start;
        }
        .item-top h2 { font-size: 1.15rem; margin-bottom: 0.25rem; }
        .item-top p, .item-meta { color: var(--ink-soft); }
        .item-meta {
          display: flex;
          flex-wrap: wrap;
          gap: 0.75rem;
          margin: 0.75rem 0 1rem;
          font-size: 0.9rem;
        }
        .price-form {
          display: grid;
          grid-template-columns: 160px 1fr auto;
          gap: 0.75rem;
          align-items: end;
        }
        .open-link {
          display: inline-block;
          margin-top: 0.85rem;
          font-weight: 700;
          color: var(--brand);
        }
        @media (max-width: 800px) {
          .price-form { grid-template-columns: 1fr; }
        }
      `}</style>
    </div>
  )
}

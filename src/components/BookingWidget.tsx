import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, CarFront, Plane } from 'lucide-react'
import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useBookings } from '../context/BookingContext'
import { AIRPORTS, CARS, type ServiceTab, type TripType } from '../data/demo'
import { PlaceSuggest } from './PlaceSuggest'

type Errors = Partial<Record<'carTypeId' | 'pickup' | 'dropoff' | 'pickupAt' | 'returnAt' | 'hours', string>>

function defaultPickupAt() {
  const d = new Date()
  d.setDate(d.getDate() + 1)
  d.setHours(9, 0, 0, 0)
  const pad = (n: number) => String(n).padStart(2, '0')
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`
}

export function BookingWidget() {
  const navigate = useNavigate()
  const { createBooking, simulateAdminQuote, user, loginAs } = useBookings()

  const [service, setService] = useState<ServiceTab>('car')
  const [tripType, setTripType] = useState<TripType>('one_way')
  const [airportMode, setAirportMode] = useState<'from_airport' | 'from_home'>('from_home')
  const [carTypeId, setCarTypeId] = useState('')
  const [pickup, setPickup] = useState('')
  const [dropoff, setDropoff] = useState('')
  const [pickupAt, setPickupAt] = useState(defaultPickupAt)
  const [returnAt, setReturnAt] = useState('')
  const [hours, setHours] = useState(2)
  const [errors, setErrors] = useState<Errors>({})
  const [submitting, setSubmitting] = useState(false)

  const selectedCar = useMemo(() => CARS.find((c) => c.id === carTypeId), [carTypeId])

  const validate = () => {
    const next: Errors = {}
    if (!carTypeId) next.carTypeId = 'Please select a car type.'
    if (!pickup.trim()) next.pickup = 'Please enter pickup location.'
    if (tripType !== 'hourly' && !dropoff.trim()) next.dropoff = 'Please enter drop-off location.'
    if (!pickupAt) next.pickupAt = 'Please select date & time.'
    if (tripType === 'round' && !returnAt) next.returnAt = 'Please select return date & time.'
    if (tripType === 'hourly' && hours < 2) next.hours = 'Minimum 2 hours is required.'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!validate()) return
    setSubmitting(true)

    if (!user) loginAs('rider')

    const resolvedDropoff =
      tripType === 'hourly'
        ? pickup
        : service === 'airport' && airportMode === 'from_airport'
          ? dropoff
          : dropoff

    const booking = createBooking({
      service,
      tripType: service === 'airport' ? 'one_way' : tripType,
      carTypeId,
      pickup,
      dropoff: resolvedDropoff,
      pickupAt: new Date(pickupAt).toISOString(),
      returnAt: tripType === 'round' && returnAt ? new Date(returnAt).toISOString() : undefined,
      hours: tripType === 'hourly' ? hours : undefined,
    })

    simulateAdminQuote(booking.id, 2400)
    await new Promise((r) => setTimeout(r, 280))
    navigate(`/trip/${booking.id}`)
  }

  return (
    <motion.section
      className="booking-widget"
      initial={{ opacity: 0, y: 28 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="tabs" role="tablist">
        <button
          type="button"
          role="tab"
          aria-selected={service === 'car'}
          className={service === 'car' ? 'active' : ''}
          onClick={() => setService('car')}
        >
          <CarFront size={16} /> Car rental
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={service === 'airport'}
          className={service === 'airport' ? 'active' : ''}
          onClick={() => {
            setService('airport')
            setTripType('one_way')
          }}
        >
          <Plane size={16} /> Airport
        </button>
      </div>

      <form className="widget-body" onSubmit={onSubmit} noValidate>
        <div className="trip-row">
          {service === 'car' ? (
            <div className="segmented" role="radiogroup" aria-label="Trip type">
              {(
                [
                  ['one_way', 'One way'],
                  ['round', 'Round way'],
                  ['hourly', 'Hourly'],
                ] as const
              ).map(([id, label]) => (
                <button
                  key={id}
                  type="button"
                  className={tripType === id ? 'active' : ''}
                  onClick={() => setTripType(id)}
                >
                  {label}
                </button>
              ))}
            </div>
          ) : (
            <div className="segmented" role="radiogroup" aria-label="Airport direction">
              <button
                type="button"
                className={airportMode === 'from_home' ? 'active' : ''}
                onClick={() => setAirportMode('from_home')}
              >
                From home
              </button>
              <button
                type="button"
                className={airportMode === 'from_airport' ? 'active' : ''}
                onClick={() => setAirportMode('from_airport')}
              >
                From airport
              </button>
            </div>
          )}
        </div>

        <div className="grid-fields">
          <div className={`field ${errors.carTypeId ? 'error' : ''}`}>
            <label htmlFor="carType">Choose a car</label>
            <select
              id="carType"
              value={carTypeId}
              onChange={(e) => setCarTypeId(e.target.value)}
            >
              <option value="">Select car type</option>
              {CARS.map((car) => (
                <option key={car.id} value={car.id}>
                  {car.name} · {car.seats} seats
                </option>
              ))}
            </select>
            {errors.carTypeId && <span className="field-error">{errors.carTypeId}</span>}
            {selectedCar && <span className="hint">{selectedCar.tagline}</span>}
          </div>

          {service === 'airport' && airportMode === 'from_airport' ? (
            <div className={`field ${errors.pickup ? 'error' : ''}`}>
              <label htmlFor="airportPickup">Airport pickup</label>
              <select
                id="airportPickup"
                value={pickup}
                onChange={(e) => setPickup(e.target.value)}
              >
                <option value="">Select airport</option>
                {AIRPORTS.map((a) => (
                  <option key={a.id} value={`${a.name}, ${a.area}`}>
                    {a.name}
                  </option>
                ))}
              </select>
              {errors.pickup && <span className="field-error">{errors.pickup}</span>}
            </div>
          ) : (
            <PlaceSuggest
              label="Pickup location"
              value={pickup}
              onChange={setPickup}
              placeholder="Enter pickup location"
              error={errors.pickup}
            />
          )}

          {tripType !== 'hourly' &&
            (service === 'airport' && airportMode === 'from_home' ? (
              <div className={`field ${errors.dropoff ? 'error' : ''}`}>
                <label htmlFor="airportDrop">Airport drop-off</label>
                <select
                  id="airportDrop"
                  value={dropoff}
                  onChange={(e) => setDropoff(e.target.value)}
                >
                  <option value="">Select airport</option>
                  {AIRPORTS.map((a) => (
                    <option key={a.id} value={`${a.name}, ${a.area}`}>
                      {a.name}
                    </option>
                  ))}
                </select>
                {errors.dropoff && <span className="field-error">{errors.dropoff}</span>}
              </div>
            ) : (
              <PlaceSuggest
                label="Drop-off location"
                value={dropoff}
                onChange={setDropoff}
                placeholder="Enter drop-off location"
                error={errors.dropoff}
              />
            ))}

          <div className={`field ${errors.pickupAt ? 'error' : ''}`}>
            <label htmlFor="pickupAt">Pickup date & time</label>
            <input
              id="pickupAt"
              type="datetime-local"
              value={pickupAt}
              onChange={(e) => setPickupAt(e.target.value)}
            />
            {errors.pickupAt && <span className="field-error">{errors.pickupAt}</span>}
          </div>

          <AnimatePresence initial={false}>
            {tripType === 'round' && (
              <motion.div
                className={`field ${errors.returnAt ? 'error' : ''}`}
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
              >
                <label htmlFor="returnAt">Return date & time</label>
                <input
                  id="returnAt"
                  type="datetime-local"
                  value={returnAt}
                  onChange={(e) => setReturnAt(e.target.value)}
                />
                {errors.returnAt && <span className="field-error">{errors.returnAt}</span>}
              </motion.div>
            )}
            {tripType === 'hourly' && (
              <motion.div
                className={`field ${errors.hours ? 'error' : ''}`}
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
              >
                <label>Hours</label>
                <div className="hours-stepper">
                  <button type="button" onClick={() => setHours((h) => Math.max(2, h - 1))}>
                    −
                  </button>
                  <span>{hours} hours</span>
                  <button type="button" onClick={() => setHours((h) => Math.min(24, h + 1))}>
                    +
                  </button>
                </div>
                {errors.hours ? (
                  <span className="field-error">{errors.hours}</span>
                ) : (
                  <span className="hint">Minimum 2 hours required</span>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="widget-foot">
          <p>Admin reviews your route and sends a fare before you confirm.</p>
          <button type="submit" className="btn btn-primary book-btn" disabled={submitting}>
            {submitting ? 'Booking…' : 'Book trip'}
            <ArrowRight size={18} />
          </button>
        </div>
      </form>

      <style>{`
        .booking-widget {
          background: rgba(255,255,255,0.96);
          border-radius: 24px;
          box-shadow: var(--shadow);
          overflow: hidden;
          color: var(--ink);
          border: 1px solid rgba(255,255,255,0.55);
          backdrop-filter: blur(10px);
        }
        .tabs {
          display: flex;
          gap: 0.35rem;
          padding: 0.85rem 1rem 0;
          background: linear-gradient(180deg, #f7fafc, white);
        }
        .tabs button {
          border: 0;
          background: transparent;
          display: inline-flex;
          align-items: center;
          gap: 0.45rem;
          padding: 0.75rem 1rem;
          border-radius: 14px 14px 0 0;
          font-weight: 700;
          color: var(--ink-soft);
          position: relative;
        }
        .tabs button.active {
          color: var(--brand-deep);
          background: white;
          box-shadow: 0 -1px 0 white;
        }
        .tabs button.active::after {
          content: '';
          position: absolute;
          left: 1rem;
          right: 1rem;
          bottom: 0.35rem;
          height: 3px;
          border-radius: 999px;
          background: var(--accent);
        }
        .widget-body { padding: 1.1rem 1.15rem 1.25rem; }
        .trip-row { margin-bottom: 1rem; }
        .segmented {
          display: inline-flex;
          flex-wrap: wrap;
          gap: 0.35rem;
          padding: 0.3rem;
          border-radius: 999px;
          background: #eef3f6;
        }
        .segmented button {
          border: 0;
          background: transparent;
          border-radius: 999px;
          padding: 0.55rem 0.95rem;
          font-weight: 650;
          color: var(--ink-soft);
        }
        .segmented button.active {
          background: var(--brand);
          color: white;
        }
        .grid-fields {
          display: grid;
          gap: 0.85rem;
          grid-template-columns: repeat(2, minmax(0, 1fr));
        }
        .hint {
          color: var(--muted);
          font-size: 0.8rem;
        }
        .hours-stepper {
          display: flex;
          align-items: center;
          justify-content: space-between;
          border: 1px solid var(--line);
          border-radius: 14px;
          background: #f8fbfd;
          padding: 0.35rem;
        }
        .hours-stepper button {
          width: 2.4rem;
          height: 2.4rem;
          border: 0;
          border-radius: 10px;
          background: white;
          font-size: 1.2rem;
          box-shadow: var(--shadow-soft);
        }
        .hours-stepper span { font-weight: 700; }
        .widget-foot {
          margin-top: 1.1rem;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 1rem;
          flex-wrap: wrap;
        }
        .widget-foot p {
          color: var(--muted);
          font-size: 0.92rem;
          max-width: 34ch;
        }
        .book-btn {
          min-width: 10.5rem;
          font-size: 1rem;
        }
        @media (max-width: 720px) {
          .grid-fields { grid-template-columns: 1fr; }
          .widget-foot { align-items: stretch; }
          .book-btn { width: 100%; }
        }
      `}</style>
    </motion.section>
  )
}

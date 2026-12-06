import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import {
  DEMO_USER,
  SEED_BOOKINGS,
  suggestAdminPrice,
  type Booking,
  type BookingStatus,
  type ServiceTab,
  type TripType,
} from '../data/demo'

const STORAGE_KEY = 'mhrent.bookings.v1'
const SESSION_KEY = 'mhrent.session.v1'

export type SessionUser = {
  name: string
  phone: string
  role: 'rider' | 'admin'
}

export type BookingDraft = {
  service: ServiceTab
  tripType: TripType
  carTypeId: string
  pickup: string
  dropoff: string
  pickupAt: string
  returnAt?: string
  hours?: number
  notes?: string
}

type BookingContextValue = {
  bookings: Booking[]
  user: SessionUser | null
  loginAs: (role: 'rider' | 'admin', name?: string, phone?: string) => void
  logout: () => void
  createBooking: (draft: BookingDraft) => Booking
  setAdminPrice: (id: string, price: number, note?: string) => void
  confirmBooking: (id: string) => void
  cancelBooking: (id: string) => void
  getBooking: (id: string) => Booking | undefined
  simulateAdminQuote: (id: string, delayMs?: number) => void
}

const BookingContext = createContext<BookingContextValue | null>(null)

function loadBookings(): Booking[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return SEED_BOOKINGS
    const parsed = JSON.parse(raw) as Booking[]
    return Array.isArray(parsed) && parsed.length ? parsed : SEED_BOOKINGS
  } catch {
    return SEED_BOOKINGS
  }
}

function loadUser(): SessionUser | null {
  try {
    const raw = localStorage.getItem(SESSION_KEY)
    return raw ? (JSON.parse(raw) as SessionUser) : null
  } catch {
    return null
  }
}

function nextId(existing: Booking[]) {
  const n = existing.length + 2400 + Math.floor(Math.random() * 40)
  return `MH-${n}`
}

export function BookingProvider({ children }: { children: ReactNode }) {
  const [bookings, setBookings] = useState<Booking[]>(() => loadBookings())
  const [user, setUser] = useState<SessionUser | null>(() => loadUser())

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(bookings))
  }, [bookings])

  useEffect(() => {
    if (user) localStorage.setItem(SESSION_KEY, JSON.stringify(user))
    else localStorage.removeItem(SESSION_KEY)
  }, [user])

  const loginAs = useCallback((role: 'rider' | 'admin', name?: string, phone?: string) => {
    setUser({
      role,
      name: name?.trim() || (role === 'admin' ? 'MHRent Admin' : DEMO_USER.name),
      phone: phone?.trim() || DEMO_USER.phone,
    })
  }, [])

  const logout = useCallback(() => setUser(null), [])

  const createBooking = useCallback(
    (draft: BookingDraft) => {
      const booking: Booking = {
        id: nextId(bookings),
        createdAt: new Date().toISOString(),
        service: draft.service,
        tripType: draft.tripType,
        carTypeId: draft.carTypeId,
        pickup: draft.pickup,
        dropoff: draft.dropoff,
        pickupAt: draft.pickupAt,
        returnAt: draft.returnAt,
        hours: draft.hours,
        notes: draft.notes,
        passengerName: user?.name || DEMO_USER.name,
        phone: user?.phone || DEMO_USER.phone,
        status: 'awaiting_price',
      }
      setBookings((prev) => [booking, ...prev])
      return booking
    },
    [bookings, user],
  )

  const patch = useCallback((id: string, updates: Partial<Booking>) => {
    setBookings((prev) => prev.map((b) => (b.id === id ? { ...b, ...updates } : b)))
  }, [])

  const setAdminPrice = useCallback(
    (id: string, price: number, note?: string) => {
      patch(id, {
        adminPrice: price,
        adminNote: note,
        status: 'priced' satisfies BookingStatus,
        pricedAt: new Date().toISOString(),
      })
    },
    [patch],
  )

  const confirmBooking = useCallback(
    (id: string) => {
      patch(id, {
        status: 'confirmed',
        confirmedAt: new Date().toISOString(),
      })
    },
    [patch],
  )

  const cancelBooking = useCallback(
    (id: string) => {
      patch(id, { status: 'cancelled' })
    },
    [patch],
  )

  const getBooking = useCallback((id: string) => bookings.find((b) => b.id === id), [bookings])

  const simulateAdminQuote = useCallback(
    (id: string, delayMs = 2200) => {
      window.setTimeout(() => {
        setBookings((prev) =>
          prev.map((b) => {
            if (b.id !== id || b.status !== 'awaiting_price') return b
            return {
              ...b,
              adminPrice: suggestAdminPrice(b),
              adminNote: 'Quoted by MHRent ops · includes fuel & driver',
              status: 'priced',
              pricedAt: new Date().toISOString(),
            }
          }),
        )
      }, delayMs)
    },
    [],
  )

  const value = useMemo(
    () => ({
      bookings,
      user,
      loginAs,
      logout,
      createBooking,
      setAdminPrice,
      confirmBooking,
      cancelBooking,
      getBooking,
      simulateAdminQuote,
    }),
    [
      bookings,
      user,
      loginAs,
      logout,
      createBooking,
      setAdminPrice,
      confirmBooking,
      cancelBooking,
      getBooking,
      simulateAdminQuote,
    ],
  )

  return <BookingContext.Provider value={value}>{children}</BookingContext.Provider>
}

export function useBookings() {
  const ctx = useContext(BookingContext)
  if (!ctx) throw new Error('useBookings must be used within BookingProvider')
  return ctx
}

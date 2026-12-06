export type CarType = {
  id: string
  name: string
  seats: number
  tagline: string
  baseMin: number
  baseMax: number
  image: string
}

export type Place = {
  id: string
  name: string
  area: string
  kind: 'city' | 'airport' | 'landmark'
}

export type TripType = 'one_way' | 'round' | 'hourly'
export type ServiceTab = 'car' | 'airport'

export type BookingStatus =
  | 'awaiting_price'
  | 'priced'
  | 'confirmed'
  | 'cancelled'
  | 'completed'

export type Booking = {
  id: string
  createdAt: string
  service: ServiceTab
  tripType: TripType
  carTypeId: string
  pickup: string
  dropoff: string
  pickupAt: string
  returnAt?: string
  hours?: number
  passengerName: string
  phone: string
  notes?: string
  status: BookingStatus
  adminPrice?: number
  adminNote?: string
  pricedAt?: string
  confirmedAt?: string
}

export const CARS: CarType[] = [
  {
    id: 'sedan-economy',
    name: 'Sedan Economy',
    seats: 4,
    tagline: 'Everyday city & highway trips',
    baseMin: 3500,
    baseMax: 6500,
    image:
      'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'sedan-premium',
    name: 'Sedan Premium',
    seats: 4,
    tagline: 'Comfort for business travel',
    baseMin: 5500,
    baseMax: 9500,
    image:
      'https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'noah',
    name: 'Noah',
    seats: 7,
    tagline: 'Family & group rides',
    baseMin: 7500,
    baseMax: 14000,
    image:
      'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'hiace',
    name: 'HiAce',
    seats: 11,
    tagline: 'Teams, tours & events',
    baseMin: 11000,
    baseMax: 22000,
    image:
      'https://images.unsplash.com/photo-1464219789935-c2d9d9aba644?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'suv',
    name: 'SUV Premium',
    seats: 6,
    tagline: 'Elevated long-distance comfort',
    baseMin: 9000,
    baseMax: 18000,
    image:
      'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=800&q=80',
  },
]

export const PLACES: Place[] = [
  { id: 'dhaka', name: 'Dhaka', area: 'Dhaka Division', kind: 'city' },
  { id: 'du', name: 'Dhaka University', area: 'Shahbag, Dhaka', kind: 'landmark' },
  { id: 'gulshan', name: 'Gulshan 2', area: 'Dhaka', kind: 'landmark' },
  { id: 'banani', name: 'Banani', area: 'Dhaka', kind: 'landmark' },
  { id: 'dhanmondi', name: 'Dhanmondi 27', area: 'Dhaka', kind: 'landmark' },
  { id: 'uttara', name: 'Uttara Sector 7', area: 'Dhaka', kind: 'landmark' },
  { id: 'motijheel', name: 'Motijheel', area: 'Dhaka', kind: 'landmark' },
  { id: 'mirpur', name: 'Mirpur 10', area: 'Dhaka', kind: 'landmark' },
  { id: 'dac', name: 'Hazrat Shahjalal Intl Airport', area: 'Dhaka', kind: 'airport' },
  { id: 'cxb', name: "Cox's Bazar", area: 'Chattogram Division', kind: 'city' },
  { id: 'cxb-air', name: "Cox's Bazar Airport", area: "Cox's Bazar", kind: 'airport' },
  { id: 'ctg', name: 'Chattogram', area: 'Chattogram Division', kind: 'city' },
  { id: 'cgpl', name: 'Shah Amanat Intl Airport', area: 'Chattogram', kind: 'airport' },
  { id: 'sylhet', name: 'Sylhet', area: 'Sylhet Division', kind: 'city' },
  { id: 'zyj', name: 'Osmani Intl Airport', area: 'Sylhet', kind: 'airport' },
  { id: 'rajshahi', name: 'Rajshahi', area: 'Rajshahi Division', kind: 'city' },
  { id: 'khulna', name: 'Khulna', area: 'Khulna Division', kind: 'city' },
  { id: 'barishal', name: 'Barishal', area: 'Barishal Division', kind: 'city' },
  { id: 'rangpur', name: 'Rangpur', area: 'Rangpur Division', kind: 'city' },
  { id: 'sajek', name: 'Sajek Valley', area: 'Rangamati', kind: 'landmark' },
  { id: 'sreemangal', name: 'Sreemangal', area: 'Moulvibazar', kind: 'landmark' },
  { id: 'kuakata', name: 'Kuakata', area: 'Patuakhali', kind: 'landmark' },
]

export const AIRPORTS = PLACES.filter((p) => p.kind === 'airport')

export const STATS = [
  { label: 'Trips completed', value: '128K+' },
  { label: 'Happy riders', value: '86K+' },
  { label: 'Partner drivers', value: '4.2K+' },
  { label: 'Districts covered', value: '64' },
]

export const SERVICES = [
  {
    id: 'intercity',
    title: 'Intercity rental',
    copy: 'Point-to-point trips across Bangladesh with a clear admin quote before you confirm.',
    image:
      'https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 'airport',
    title: 'Airport transfer',
    copy: 'Meet-and-greet pickups and drop-offs timed to your flight window.',
    image:
      'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 'hourly',
    title: 'Hourly hire',
    copy: 'Keep a dedicated car and driver on the clock for meetings, errands, or city hops.',
    image:
      'https://images.unsplash.com/photo-1485291571150-772bcfc10da5?auto=format&fit=crop&w=1200&q=80',
  },
]

export const STEPS = [
  {
    title: 'Request your trip',
    copy: 'Pick a car, places, and time from the homepage booking panel.',
  },
  {
    title: 'Get an admin price',
    copy: 'Our ops team reviews the route and sends a transparent fare.',
  },
  {
    title: 'Confirm & ride',
    copy: 'Accept the quote, track your booking, and meet your driver.',
  },
]

export const TESTIMONIALS = [
  {
    name: 'Nadia Rahman',
    role: 'Product manager, Dhaka',
    quote:
      'I booked Dhaka to Cox’s overnight. The admin quote landed in minutes and the Noah was spotless.',
  },
  {
    name: 'Arif Chowdhury',
    role: 'Founder, Chattogram',
    quote:
      'Airport transfers used to be chaotic. MHRent’s confirm-after-price flow makes corporate trips predictable.',
  },
  {
    name: 'Samira Haque',
    role: 'Travel planner',
    quote:
      'Families love knowing the exact fare before confirming. No surprise meter games on long tours.',
  },
]

export const DEMO_USER = {
  name: 'Demo Rider',
  phone: '+8801712345678',
}

export function getCar(id: string) {
  return CARS.find((c) => c.id === id)
}

export function formatBdt(amount: number) {
  return `৳${amount.toLocaleString('en-BD')}`
}

export function suggestAdminPrice(booking: Pick<Booking, 'carTypeId' | 'tripType' | 'hours' | 'pickup' | 'dropoff'>) {
  const car = getCar(booking.carTypeId) ?? CARS[0]
  const mid = (car.baseMin + car.baseMax) / 2
  let price = mid

  if (booking.tripType === 'round') price *= 1.75
  if (booking.tripType === 'hourly') price = car.baseMin * 0.35 * Math.max(booking.hours ?? 2, 2)

  const longHaul = /cox|sajek|sylhet|kuakata|chattogram|khulna|rajshahi|rangpur|barishal/i
  if (longHaul.test(`${booking.pickup} ${booking.dropoff}`)) price *= 1.35

  const jitter = 0.92 + Math.random() * 0.16
  return Math.round((price * jitter) / 50) * 50
}

export const SEED_BOOKINGS: Booking[] = [
  {
    id: 'MH-2401',
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 26).toISOString(),
    service: 'car',
    tripType: 'one_way',
    carTypeId: 'noah',
    pickup: 'Gulshan 2, Dhaka',
    dropoff: "Cox's Bazar",
    pickupAt: new Date(Date.now() + 1000 * 60 * 60 * 30).toISOString(),
    passengerName: 'Demo Rider',
    phone: '+8801712345678',
    status: 'confirmed',
    adminPrice: 12500,
    adminNote: 'Includes overnight driver allowance',
    pricedAt: new Date(Date.now() - 1000 * 60 * 60 * 25).toISOString(),
    confirmedAt: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(),
  },
  {
    id: 'MH-2398',
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 70).toISOString(),
    service: 'airport',
    tripType: 'one_way',
    carTypeId: 'sedan-premium',
    pickup: 'Banani, Dhaka',
    dropoff: 'Hazrat Shahjalal Intl Airport',
    pickupAt: new Date(Date.now() - 1000 * 60 * 60 * 48).toISOString(),
    passengerName: 'Demo Rider',
    phone: '+8801712345678',
    status: 'completed',
    adminPrice: 2200,
    pricedAt: new Date(Date.now() - 1000 * 60 * 60 * 69).toISOString(),
    confirmedAt: new Date(Date.now() - 1000 * 60 * 60 * 68).toISOString(),
  },
]

import type { BookingStatus } from '../data/demo'

const meta: Record<BookingStatus, { label: string; className: string }> = {
  awaiting_price: { label: 'Awaiting price', className: 'badge-awaiting' },
  priced: { label: 'Price ready', className: 'badge-priced' },
  confirmed: { label: 'Confirmed', className: 'badge-confirmed' },
  cancelled: { label: 'Cancelled', className: 'badge-cancelled' },
  completed: { label: 'Completed', className: 'badge-completed' },
}

export function StatusBadge({ status }: { status: BookingStatus }) {
  const item = meta[status]
  return <span className={`badge ${item.className}`}>{item.label}</span>
}

import { MapPin } from 'lucide-react'
import { useEffect, useMemo, useRef, useState } from 'react'
import { PLACES } from '../data/demo'

type Props = {
  label: string
  value: string
  onChange: (value: string) => void
  placeholder?: string
  error?: string
  airportsOnly?: boolean
}

export function PlaceSuggest({
  label,
  value,
  onChange,
  placeholder = 'Search place',
  error,
  airportsOnly,
}: Props) {
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState(value)
  const wrapRef = useRef<HTMLDivElement>(null)

  useEffect(() => setQuery(value), [value])

  useEffect(() => {
    const onDoc = (e: MouseEvent) => {
      if (!wrapRef.current?.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('mousedown', onDoc)
    return () => document.removeEventListener('mousedown', onDoc)
  }, [])

  const results = useMemo(() => {
    const source = airportsOnly ? PLACES.filter((p) => p.kind === 'airport') : PLACES
    const q = query.trim().toLowerCase()
    if (!q) return source.slice(0, 6)
    return source
      .filter((p) => `${p.name} ${p.area}`.toLowerCase().includes(q))
      .slice(0, 7)
  }, [query, airportsOnly])

  return (
    <div className={`field place-suggest ${error ? 'error' : ''}`} ref={wrapRef}>
      <label>{label}</label>
      <div className="suggest-input">
        <MapPin size={16} />
        <input
          value={query}
          placeholder={placeholder}
          onFocus={() => setOpen(true)}
          onChange={(e) => {
            setQuery(e.target.value)
            onChange(e.target.value)
            setOpen(true)
          }}
          autoComplete="off"
        />
      </div>
      {error && <span className="field-error">{error}</span>}
      {open && results.length > 0 && (
        <ul className="suggest-list" role="listbox">
          {results.map((place) => (
            <li key={place.id}>
              <button
                type="button"
                onClick={() => {
                  const next = `${place.name}, ${place.area}`
                  setQuery(next)
                  onChange(next)
                  setOpen(false)
                }}
              >
                <strong>{place.name}</strong>
                <span>{place.area}</span>
              </button>
            </li>
          ))}
        </ul>
      )}
      <style>{`
        .place-suggest { position: relative; }
        .suggest-input {
          display: flex;
          align-items: center;
          gap: 0.55rem;
          border: 1px solid var(--line);
          background: #f8fbfd;
          border-radius: 14px;
          padding: 0 0.9rem;
        }
        .place-suggest.error .suggest-input {
          border-color: rgba(192, 57, 43, 0.55);
          background: #fff8f7;
        }
        .suggest-input:focus-within {
          border-color: rgba(11, 79, 108, 0.45);
          background: white;
          box-shadow: 0 0 0 4px rgba(11, 79, 108, 0.1);
        }
        .suggest-input input {
          border: 0 !important;
          background: transparent !important;
          box-shadow: none !important;
          padding-left: 0;
        }
        .suggest-input svg { color: var(--brand); flex-shrink: 0; }
        .suggest-list {
          position: absolute;
          z-index: 20;
          left: 0;
          right: 0;
          top: calc(100% + 0.35rem);
          margin: 0;
          padding: 0.4rem;
          list-style: none;
          background: white;
          border-radius: 14px;
          box-shadow: var(--shadow);
          border: 1px solid var(--line);
          max-height: 240px;
          overflow: auto;
        }
        .suggest-list button {
          width: 100%;
          text-align: left;
          border: 0;
          background: transparent;
          border-radius: 10px;
          padding: 0.7rem 0.75rem;
          display: grid;
          gap: 0.15rem;
        }
        .suggest-list button:hover { background: var(--brand-soft); }
        .suggest-list span {
          color: var(--muted);
          font-size: 0.82rem;
        }
      `}</style>
    </div>
  )
}

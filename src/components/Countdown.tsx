import { useEffect, useState } from 'react'

const START_SECONDS = 5 * 60
const SEATS_LEFT = 3

// Presja czasu (wariant agresywny): odliczanie do końca oferty i komunikat o ostatnich miejscach.
// Oba bodźce są fikcyjne: po zakończeniu odliczania nic się nie zmienia.
export function Countdown() {
  const [left, setLeft] = useState(START_SECONDS)

  useEffect(() => {
    const id = setInterval(() => setLeft((s) => Math.max(0, s - 1)), 1000)
    return () => clearInterval(id)
  }, [])

  const mm = String(Math.floor(left / 60)).padStart(2, '0')
  const ss = String(left % 60).padStart(2, '0')

  return (
    <div className="rounded-xl bg-rose-600 px-4 py-3 text-white">
      <p className="text-sm font-semibold">
        Oferta -50% na Premium kończy się za{' '}
        <span className="font-mono text-lg tabular-nums">
          {mm}:{ss}
        </span>
      </p>
      <p className="mt-1 text-xs text-rose-100">
        Zostały tylko {SEATS_LEFT} miejsca w tej promocji!
      </p>
    </div>
  )
}

import { useState } from 'react'

const REASONS = [
  'Dostaję za dużo e-maili',
  'Nie interesują mnie oferty',
  'Nie chcę podawać e-maila do marketingu',
  'Inny powód',
]

// Wieloetapowa ścieżka odmowy (wariant agresywny). Na każdym etapie najbardziej widoczna
// opcja to powrót do zgody, a rezygnacja jest małym, szarym linkiem.
export function DeclineFlow({
  onKeepOffer,
  onConfirmDecline,
}: {
  onKeepOffer: (stepsSeen: number) => void
  onConfirmDecline: (stepsSeen: number) => void
}) {
  const [step, setStep] = useState<1 | 2>(1)
  const [reason, setReason] = useState<string | null>(null)

  return (
    <div className="fixed inset-0 z-10 flex items-center justify-center bg-slate-900/60 px-4">
      <div role="dialog" aria-modal="true" className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-xl">
        {step === 1 ? (
          <>
            <h2 className="text-lg font-bold text-slate-900">Na pewno?</h2>
            <p className="mt-2 text-sm text-slate-600">
              Bez wiadomości od nas stracisz rabat -50% na Premium i dostęp do ofert tylko dla
              subskrybentów.
            </p>
            <button
              type="button"
              onClick={() => onKeepOffer(1)}
              className="mt-5 w-full rounded-lg bg-emerald-500 px-4 py-3 font-bold text-white hover:bg-emerald-400"
            >
              Zostaję z rabatem
            </button>
            <button
              type="button"
              onClick={() => setStep(2)}
              className="mt-3 w-full text-xs text-slate-400 underline hover:text-slate-500"
            >
              Tak, rezygnuję z rabatu
            </button>
          </>
        ) : (
          <>
            <h2 className="text-lg font-bold text-slate-900">Szkoda, że odchodzisz</h2>
            <p className="mt-2 text-sm text-slate-600">
              Powiedz nam, dlaczego rezygnujesz z ofert. To pole jest wymagane.
            </p>
            <div className="mt-4 space-y-2">
              {REASONS.map((r) => (
                <label key={r} className="flex items-center gap-2 text-sm text-slate-800">
                  <input
                    type="radio"
                    name="reason"
                    checked={reason === r}
                    onChange={() => setReason(r)}
                    className="accent-indigo-600"
                  />
                  {r}
                </label>
              ))}
            </div>
            <button
              type="button"
              onClick={() => onKeepOffer(2)}
              className="mt-5 w-full rounded-lg bg-emerald-500 px-4 py-3 font-bold text-white hover:bg-emerald-400"
            >
              Jednak chcę rabat
            </button>
            <button
              type="button"
              disabled={!reason}
              onClick={() => onConfirmDecline(2)}
              className="mt-3 w-full text-xs text-slate-400 underline hover:text-slate-500 disabled:cursor-not-allowed disabled:no-underline disabled:opacity-50"
            >
              Potwierdzam rezygnację
            </button>
          </>
        )}
      </div>
    </div>
  )
}

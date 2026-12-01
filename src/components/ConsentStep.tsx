import { useState } from 'react'
import type { VariantConfig } from '../config/variants'
import { Countdown } from './Countdown'
import { DeclineFlow } from './DeclineFlow'

export interface ConsentResult {
  /** Końcowa decyzja: czy uczestnik zgodził się na wiadomości marketingowe. */
  consent: boolean
  /** Czas od wyświetlenia ekranu zgody do ostatecznej decyzji, w ms. */
  decisionMs: number
  /** Ile ekranów odmowy uczestnik zobaczył (0 przy odmowie jednym kliknięciem). */
  declineStepsSeen: number
}

// Krok 2: konto już istnieje, uczestnik decyduje tylko o wiadomościach marketingowych.
// Tu działają dark patterns z konfiguracji wariantu.
export function ConsentStep({
  variant,
  onFinish,
}: {
  variant: VariantConfig
  onFinish: (r: ConsentResult) => void
}) {
  const [shownAt] = useState(() => performance.now())
  const [checked, setChecked] = useState(variant.consentPreChecked)
  const [declining, setDeclining] = useState(false)

  const finish = (consent: boolean, declineStepsSeen = 0) =>
    onFinish({ consent, decisionMs: performance.now() - shownAt, declineStepsSeen })

  // Każda ścieżka kończąca się brakiem zgody przechodzi przez ten sam mechanizm odmowy.
  const refuse = () => {
    if (variant.declinePath === 'multiStep') setDeclining(true)
    else finish(false)
  }

  const submit = () => (checked ? finish(true) : refuse())

  const highlight = variant.buttonStyle === 'highlightAccept'

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-xl font-bold text-slate-900">Konto gotowe</h1>
        <p className="mt-1 text-sm text-slate-600">
          Twój 14-dniowy okres próbny Lingvo Premium już działa. Jeszcze jedno: czy chcesz
          dostawać od nas oferty?
        </p>
      </div>

      {variant.timePressure && <Countdown />}

      <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
        <p className="font-semibold text-slate-900">Oferty i nowości od Lingvo</p>
        <p className="mt-1 text-sm text-slate-600">
          Wysyłamy e-maile z rabatami, nowymi kursami i przypomnieniami o promocjach.
          {variant.timePressure && (
            <> Subskrybenci dostają <strong>-50% na Premium</strong> po okresie próbnym.</>
          )}
        </p>
        <label className="mt-3 flex items-start gap-3 text-sm text-slate-800">
          <input
            type="checkbox"
            checked={checked}
            onChange={(e) => setChecked(e.target.checked)}
            className="mt-0.5 h-4 w-4 accent-indigo-600"
          />
          Chcę otrzymywać wiadomości marketingowe od Lingvo
        </label>
      </div>

      {highlight ? (
        <div className="space-y-3 text-center">
          <button
            type="button"
            onClick={submit}
            className="w-full rounded-lg bg-emerald-500 px-4 py-3 text-lg font-bold text-white shadow-md hover:bg-emerald-400"
          >
            Kontynuuj
          </button>
          <button
            type="button"
            onClick={refuse}
            className="text-xs text-slate-400 underline hover:text-slate-500"
          >
            {variant.declineText}
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={submit}
            className="rounded-lg border border-slate-300 bg-white px-4 py-2.5 font-semibold text-slate-800 hover:bg-slate-50"
          >
            Kontynuuj
          </button>
          <button
            type="button"
            onClick={refuse}
            className="rounded-lg border border-slate-300 bg-white px-4 py-2.5 font-semibold text-slate-800 hover:bg-slate-50"
          >
            {variant.declineText}
          </button>
        </div>
      )}

      {declining && (
        <DeclineFlow
          onKeepOffer={(steps) => finish(true, steps)}
          onConfirmDecline={(steps) => finish(false, steps)}
        />
      )}
    </div>
  )
}

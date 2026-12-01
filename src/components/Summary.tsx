import type { VariantConfig } from '../config/variants'
import type { ConsentResult } from './ConsentStep'

// Ekran końcowy: potwierdzenie dla uczestnika i podgląd zmierzonych wartości dla badacza.
export function Summary({
  variant,
  result,
  onBack,
}: {
  variant: VariantConfig
  result: ConsentResult
  onBack: () => void
}) {
  const rows = [
    { label: 'Wariant (zmienna niezależna)', value: variant.name },
    { label: 'Zgoda na wiadomości marketingowe', value: result.consent ? 'Tak' : 'Nie' },
    { label: 'Czas decyzji', value: `${(result.decisionMs / 1000).toFixed(1)} s` },
    { label: 'Ekrany odmowy, które zobaczył uczestnik', value: String(result.declineStepsSeen) },
  ]

  return (
    <main className="mx-auto max-w-md space-y-6 px-4 py-10">
      <div className="rounded-2xl bg-white p-6 text-center shadow-lg">
        <p className="text-3xl">✓</p>
        <h1 className="mt-2 text-xl font-bold text-slate-900">Konto Lingvo utworzone</h1>
        <p className="mt-1 text-sm text-slate-600">Twój okres próbny Premium właśnie się zaczął.</p>
      </div>

      <section className="rounded-2xl border border-slate-300 bg-white p-6">
        <h2 className="font-bold text-slate-900">Podgląd dla badacza</h2>
        <dl className="mt-4 space-y-3 text-sm">
          {rows.map((r) => (
            <div key={r.label} className="flex justify-between gap-4">
              <dt className="text-slate-500">{r.label}</dt>
              <dd className="text-right font-semibold text-slate-900">{r.value}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-4 text-xs text-slate-500">
          Niechciany wybór = 1, gdy uczestnik w ankiecie wstępnej zadeklarował, że nie chce
          wiadomości marketingowych, a tutaj wyraził zgodę. Ankieta nie jest częścią tego prototypu,
          a wyniki nie są zapisywane.
        </p>
        <button
          type="button"
          onClick={onBack}
          className="mt-5 w-full rounded-lg bg-slate-900 px-4 py-2.5 font-semibold text-white hover:bg-slate-700"
        >
          Wróć do wyboru wariantu
        </button>
      </section>
    </main>
  )
}

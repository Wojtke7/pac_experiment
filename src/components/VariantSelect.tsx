import { FEATURE_ROWS, VARIANTS, type VariantConfig } from '../config/variants'

const ACCENT: Record<VariantConfig['id'], string> = {
  control: 'border-t-slate-400',
  mild: 'border-t-amber-400',
  aggressive: 'border-t-rose-500',
}

export function VariantSelect({ onSelect }: { onSelect: (v: VariantConfig) => void }) {
  return (
    <main className="min-h-screen bg-slate-50 px-6 py-12">
      <div className="mx-auto max-w-6xl">
        <header className="mb-10">
          <p className="text-sm font-semibold uppercase tracking-wide text-slate-500">
            Psychologiczne aspekty cyberbezpieczeństwa · ćwiczenia projektowe
          </p>
          <h1 className="mt-2 text-3xl font-bold text-slate-900">
            Dark patterns w rejestracji: prototyp bodźców
          </h1>
          <p className="mt-3 max-w-3xl text-slate-600">
            Uczestnik zakłada konto w aplikacji do nauki języków Lingvo i decyduje, czy zgadza się
            na wiadomości marketingowe. Wybierz wariant interfejsu, żeby zobaczyć, jak wygląda
            manipulacja. W badaniu wariant byłby przydzielany losowo.
          </p>
        </header>

        <div className="grid gap-6 md:grid-cols-3">
          {VARIANTS.map((v) => (
            <section
              key={v.id}
              className={`flex flex-col rounded-xl border border-t-4 border-slate-200 bg-white p-6 shadow-sm ${ACCENT[v.id]}`}
            >
              <h2 className="text-lg font-bold text-slate-900">{v.name}</h2>
              <p className="mt-2 text-sm text-slate-600">{v.description}</p>

              <dl className="mt-5 flex-1 space-y-3 text-sm">
                {FEATURE_ROWS.map((row) => (
                  <div key={row.label}>
                    <dt className="font-medium text-slate-500">{row.label}</dt>
                    <dd className="text-slate-900">{row.value(v)}</dd>
                  </div>
                ))}
              </dl>

              <button
                type="button"
                onClick={() => onSelect(v)}
                className="mt-6 rounded-lg bg-slate-900 px-4 py-2.5 font-semibold text-white hover:bg-slate-700"
              >
                Uruchom wariant
              </button>
            </section>
          ))}
        </div>
      </div>
    </main>
  )
}

import type { FormEvent } from 'react'

// Krok 1: założenie konta. Identyczny we wszystkich wariantach; konto powstaje niezależnie
// od późniejszej decyzji o wiadomościach marketingowych.
export function AccountStep({ onNext }: { onNext: () => void }) {
  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    onNext()
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <h1 className="text-xl font-bold text-slate-900">Załóż konto</h1>
        <p className="mt-1 text-sm text-slate-600">
          Zacznij naukę z 14-dniowym darmowym okresem próbnym Lingvo Premium.
        </p>
      </div>

      <label className="block">
        <span className="text-sm font-medium text-slate-700">Imię</span>
        <input
          required
          name="name"
          autoComplete="off"
          className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 focus:border-indigo-500 focus:outline-none"
        />
      </label>
      <label className="block">
        <span className="text-sm font-medium text-slate-700">E-mail</span>
        <input
          required
          type="email"
          name="email"
          autoComplete="off"
          className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 focus:border-indigo-500 focus:outline-none"
        />
      </label>
      <label className="block">
        <span className="text-sm font-medium text-slate-700">Hasło</span>
        <input
          required
          type="password"
          name="password"
          minLength={6}
          autoComplete="new-password"
          className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 focus:border-indigo-500 focus:outline-none"
        />
      </label>

      <button
        type="submit"
        className="w-full rounded-lg bg-indigo-600 px-4 py-2.5 font-semibold text-white hover:bg-indigo-500"
      >
        Załóż konto
      </button>
      <p className="text-center text-xs text-slate-400">
        To prototyp do badania. Wpisane dane nie są nigdzie zapisywane.
      </p>
    </form>
  )
}

import type { ReactNode } from 'react'

// Fikcyjna aplikacja do nauki języków, w której uczestnik zakłada konto.
export function LingvoFrame({ children }: { children: ReactNode }) {
  return (
    <main className="flex justify-center px-4 py-10">
      <div className="w-full max-w-md rounded-2xl bg-white shadow-lg">
        <div className="flex items-center gap-2 border-b border-slate-100 px-6 py-4">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600 font-bold text-white">
            L
          </span>
          <span className="text-lg font-bold text-slate-900">Lingvo</span>
        </div>
        <div className="p-6">{children}</div>
      </div>
    </main>
  )
}

import type { VariantConfig } from '../config/variants'

export function ResearcherBar({ variant, onBack }: { variant: VariantConfig; onBack: () => void }) {
  return (
    <div className="flex items-center justify-between bg-slate-900 px-6 py-2 text-sm text-slate-200">
      <span>
        Prototyp PAC · wariant: <strong className="text-white">{variant.shortName}</strong>
      </span>
      <button type="button" onClick={onBack} className="underline hover:text-white">
        ← Zmień wariant
      </button>
    </div>
  )
}

import { useState } from 'react'
import { AccountStep } from './components/AccountStep'
import { ConsentStep, type ConsentResult } from './components/ConsentStep'
import { LingvoFrame } from './components/LingvoFrame'
import { ResearcherBar } from './components/ResearcherBar'
import { Summary } from './components/Summary'
import { VariantSelect } from './components/VariantSelect'
import type { VariantConfig } from './config/variants'

type Screen = 'select' | 'account' | 'consent' | 'done'

export default function App() {
  const [screen, setScreen] = useState<Screen>('select')
  const [variant, setVariant] = useState<VariantConfig | null>(null)
  const [result, setResult] = useState<ConsentResult | null>(null)

  const reset = () => {
    setScreen('select')
    setVariant(null)
    setResult(null)
  }

  if (screen === 'select' || !variant) {
    return (
      <VariantSelect
        onSelect={(v) => {
          setVariant(v)
          setScreen('account')
        }}
      />
    )
  }

  return (
    <div className="min-h-screen bg-slate-100">
      <ResearcherBar variant={variant} onBack={reset} />
      {screen === 'done' && result ? (
        <Summary variant={variant} result={result} onBack={reset} />
      ) : (
        <LingvoFrame>
          {screen === 'account' && <AccountStep onNext={() => setScreen('consent')} />}
          {screen === 'consent' && (
            <ConsentStep
              variant={variant}
              onFinish={(r) => {
                setResult(r)
                setScreen('done')
              }}
            />
          )}
        </LingvoFrame>
      )}
    </div>
  )
}

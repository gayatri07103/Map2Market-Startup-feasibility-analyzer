import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAnalysis } from '../context/AnalysisContext'
import { useAuth } from '../hooks/useAuth'

export default function Report() {
  const { analysisResult } = useAnalysis()
  const { isAuthenticated } = useAuth()
  const navigate = useNavigate()

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login')
    }
  }, [isAuthenticated, navigate])

  if (!isAuthenticated) {
    return null
  }

  if (!analysisResult) {
    return (
      <main className="min-h-screen flex items-center justify-center bg-slate-950 text-slate-100">
        <div className="text-center">
          <p className="text-sm text-slate-400">No report yet. Run an analysis first.</p>
        </div>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100">
      <div className="mx-auto max-w-4xl px-6 py-10">
        <header className="mb-8 border-b border-slate-800 pb-4">
          <h1 className="text-3xl font-semibold">Sample expansion report</h1>
          <p className="mt-2 text-sm text-slate-400">
            Generated at {new Date(analysisResult.generatedAt).toLocaleString()}
          </p>
        </header>

        <section className="mb-8 rounded-xl border border-slate-800 bg-slate-900/60 p-5">
          <h2 className="text-lg font-semibold text-slate-50">Idea</h2>
          <p className="mt-2 text-sm text-slate-200">{analysisResult.idea}</p>
        </section>

        <section className="space-y-4">
          {analysisResult.markets?.map((mkt) => (
            <article
              key={mkt.id}
              className="rounded-xl border border-slate-800 bg-slate-900/60 p-5"
            >
              <div className="flex items-center justify-between gap-4">
                <h3 className="text-base font-semibold text-slate-50">{mkt.location}</h3>
                <div className="flex gap-3 text-xs">
                  <span className="rounded-full bg-emerald-500/10 px-3 py-1 text-emerald-300">
                    Demand score: {mkt.demandScore}/100
                  </span>
                  <span className="rounded-full bg-amber-500/10 px-3 py-1 text-amber-300">
                    Risk score: {mkt.riskScore}/100
                  </span>
                </div>
              </div>

              <div className="mt-4 grid gap-4 text-sm text-slate-200 md:grid-cols-2">
                <div>
                  <p className="font-medium text-emerald-300">Opportunities</p>
                  <ul className="mt-1 space-y-1 text-xs text-slate-300">
                    {mkt.opportunityAreas.map((item, idx) => (
                      <li key={idx}>• {item}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="font-medium text-rose-300">Risks</p>
                  <ul className="mt-1 space-y-1 text-xs text-slate-300">
                    {mkt.keyRisks.map((item, idx) => (
                      <li key={idx}>• {item}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>
          ))}
        </section>
      </div>
    </main>
  )
}


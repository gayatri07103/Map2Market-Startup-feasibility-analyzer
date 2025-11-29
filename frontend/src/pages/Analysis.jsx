import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAnalysis } from '../context/AnalysisContext'
import { useRunAnalysis } from '../hooks/useRunAnalysis'
import { useAuth } from '../hooks/useAuth'

export default function Analysis() {
  const navigate = useNavigate()
  const { idea, locations, analysisResult } = useAnalysis()
  const { run, isLoading, error } = useRunAnalysis()
  const { isAuthenticated } = useAuth()

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login')
      return
    }
    if (!idea) return
    if (analysisResult) return
    void run().then((res) => {
      if (res) {
        setTimeout(() => navigate('/report'), 600)
      }
    })
  }, [isAuthenticated, idea, analysisResult, run, navigate])

  if (!isAuthenticated) {
    return null
  }

  if (!idea) {
    return (
      <main className="min-h-screen flex items-center justify-center bg-slate-950 text-slate-100">
        <div className="text-center">
          <p className="text-sm text-slate-400">No idea found. Start from the home page.</p>
          <button
            onClick={() => navigate('/')}
            className="mt-4 rounded-lg bg-emerald-500 px-4 py-2 text-sm font-semibold text-emerald-950"
          >
            Go back home
          </button>
        </div>
      </main>
    )
  }

  return (
    <main className="min-h-screen flex items-center justify-center bg-slate-950 text-slate-100">
      <div className="w-full max-w-lg rounded-2xl border border-slate-800 bg-slate-900/60 p-8 shadow-xl text-center">
        <h1 className="text-2xl font-semibold">Running sample analysis…</h1>
        <p className="mt-3 text-sm text-slate-400">
          Simulating multi-agent reasoning for your idea in{' '}
          {locations.length ? locations.join(', ') : 'Bangalore'}.
        </p>

        {isLoading && (
          <div className="mt-6 flex items-center justify-center gap-2 text-sm text-emerald-300">
            <span className="h-2 w-2 animate-ping rounded-full bg-emerald-400" />
            <span>Coordinating research, risk, finance and persona agents…</span>
          </div>
        )}

        {error && <p className="mt-4 text-sm text-red-400">{error}</p>}
      </div>
    </main>
  )
}

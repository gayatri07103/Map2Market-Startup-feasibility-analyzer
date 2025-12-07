import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAnalysis } from '../context/AnalysisContext'
import { useRunAnalysis } from '../hooks/useRunAnalysis'
import { useAuth } from '../hooks/useAuth'

export default function Analysis() {
  const navigate = useNavigate()
  const { idea, locations, analysisResult } = useAnalysis()
  const { run, isLoading, error, currentAgent } = useRunAnalysis()
  const { isAuthenticated } = useAuth()
  const [hasStarted, setHasStarted] = useState(false)

  // Debug logging
  console.log('=== ANALYSIS PAGE ===')
  console.log('isAuthenticated:', isAuthenticated)
  console.log('idea:', idea)
  console.log('locations:', locations)
  console.log('isLoading:', isLoading)
  console.log('error:', error)
  console.log('currentAgent:', currentAgent)

  useEffect(() => {
    if (!isAuthenticated) {
      console.log('Not authenticated, redirecting to login')
      navigate('/login')
      return
    }
    if (!idea) {
      console.log('No idea set')
      return
    }
    if (hasStarted) {
      console.log('Analysis already started')
      return
    }
    
    setHasStarted(true)
    console.log('Starting fresh analysis for:', idea, locations)
    
    void run().then((res) => {
      if (res) {
        console.log('Analysis complete, navigating to report...')
        setTimeout(() => navigate('/report'), 800)
      } else {
        console.error('Analysis failed, no result returned')
      }
    })
  }, [isAuthenticated, idea, hasStarted, navigate])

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

  const agents = [
    { name: 'Persona Agent', icon: '👤', color: 'fuchsia' },
    { name: 'Market Research Agent', icon: '📊', color: 'sky' },
    { name: 'Risk Analysis Agent', icon: '⚠️', color: 'rose' },
    { name: 'Technical/Marketing Agent', icon: '💻', color: 'sky' },
    { name: 'Finance Agent', icon: '💰', color: 'amber' },
  ]

  return (
    <main className="min-h-screen flex items-center justify-center bg-slate-950 text-slate-100 px-6">
      <div className="w-full max-w-2xl rounded-2xl border border-slate-800 bg-slate-900/60 p-8 shadow-xl">
        <div className="text-center">
          <h1 className="text-2xl font-semibold">Running Multi-Agent Analysis</h1>
          <p className="mt-3 text-sm text-slate-400">
            Analyzing <span className="text-sky-300 font-medium">{idea}</span> in{' '}
            <span className="text-sky-300 font-medium">
              {locations.length ? locations.join(', ') : 'your location'}
            </span>
          </p>
        </div>

        {isLoading && (
          <div className="mt-8 space-y-4">
            {agents.map((agent, index) => {
              const isActive = currentAgent === agent.name
              const isComplete = agents.findIndex(a => a.name === currentAgent) > index
              
              return (
                <div
                  key={agent.name}
                  className={`flex items-center gap-4 rounded-xl border p-4 transition-all duration-300 ${
                    isActive
                      ? `border-${agent.color}-400/60 bg-${agent.color}-500/10 shadow-lg`
                      : isComplete
                      ? 'border-emerald-500/40 bg-emerald-500/5'
                      : 'border-slate-800 bg-slate-900/40'
                  }`}
                >
                  <div
                    className={`flex h-12 w-12 items-center justify-center rounded-xl text-2xl transition-all ${
                      isActive
                        ? `bg-${agent.color}-500/20 ring-2 ring-${agent.color}-400/50`
                        : isComplete
                        ? 'bg-emerald-500/20'
                        : 'bg-slate-800/50'
                    }`}
                  >
                    {isComplete ? '✓' : agent.icon}
                  </div>
                  <div className="flex-1">
                    <p className={`text-sm font-medium ${isActive ? 'text-slate-50' : 'text-slate-300'}`}>
                      {agent.name}
                    </p>
                    {isActive && (
                      <p className="mt-1 text-xs text-slate-400">Processing...</p>
                    )}
                    {isComplete && (
                      <p className="mt-1 text-xs text-emerald-400">Complete</p>
                    )}
                  </div>
                  {isActive && (
                    <div className="flex gap-1">
                      <span className="h-2 w-2 animate-bounce rounded-full bg-sky-400" style={{ animationDelay: '0ms' }} />
                      <span className="h-2 w-2 animate-bounce rounded-full bg-sky-400" style={{ animationDelay: '150ms' }} />
                      <span className="h-2 w-2 animate-bounce rounded-full bg-sky-400" style={{ animationDelay: '300ms' }} />
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        )}

        {error && (
          <div className="mt-6 rounded-xl border border-red-500/40 bg-red-500/10 p-4">
            <p className="text-sm text-red-400 font-medium">Error</p>
            <p className="mt-1 text-xs text-red-300">{error}</p>
            <button
              onClick={() => navigate('/')}
              className="mt-3 rounded-lg bg-red-500/20 px-4 py-2 text-xs font-semibold text-red-300 hover:bg-red-500/30"
            >
              Go back home
            </button>
          </div>
        )}

        {currentAgent === 'Complete' && (
          <div className="mt-6 text-center">
            <div className="inline-flex items-center gap-2 rounded-full bg-emerald-500/10 px-4 py-2 text-sm text-emerald-300">
              <span className="text-lg">✓</span>
              <span>Analysis complete! Redirecting to report...</span>
            </div>
          </div>
        )}
      </div>
    </main>
  )
}


//user auth, calls run , nevigate to report page
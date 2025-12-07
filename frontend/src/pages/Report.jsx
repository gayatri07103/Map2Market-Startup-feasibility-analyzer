import { useEffect } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAnalysis } from '../context/AnalysisContext'
import { useAuth } from '../hooks/useAuth'

// Helper function to format markdown-style text
const formatText = (text) => {
  if (!text) return text
  
  // Convert **bold** to <strong>
  let formatted = text.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
  
  // Convert *italic* to <em>
  formatted = formatted.replace(/\*(.+?)\*/g, '<em>$1</em>')
  
  // Convert line breaks to <br>
  formatted = formatted.replace(/\n/g, '<br />')
  
  return formatted
}

// Component to render formatted text
const FormattedText = ({ text }) => {
  if (!text) return null
  return <div dangerouslySetInnerHTML={{ __html: formatText(text) }} />
}

export default function Report() {
  const { analysisResult, idea, locations } = useAnalysis()
  const { isAuthenticated } = useAuth()
  const navigate = useNavigate()

  // Debug logging
  useEffect(() => {
    console.log('=== REPORT PAGE DEBUG ===')
    console.log('Report - isAuthenticated:', isAuthenticated)
    console.log('Report - analysisResult:', analysisResult)
    console.log('Report - idea:', idea)
    console.log('Report - locations:', locations)
    
    // Check localStorage
    const storedResult = localStorage.getItem('map2market_result')
    console.log('Report - localStorage result:', storedResult ? 'EXISTS' : 'EMPTY')
    if (storedResult) {
      console.log('Report - Stored data:', JSON.parse(storedResult))
    }
  }, [isAuthenticated, analysisResult, idea, locations])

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
        <div className="max-w-md rounded-2xl border border-slate-800 bg-slate-900/60 p-8 text-center">
          <h2 className="text-2xl font-bold text-slate-50 mb-4">No Report Available</h2>
          <p className="text-sm text-slate-400 mb-2">
            {idea ? `Idea: "${idea}" - Analysis not completed` : 'No analysis has been run yet'}
          </p>
          <p className="text-xs text-slate-500 mb-6">
            Please run an analysis from the home page first.
          </p>
          <Link
            to="/"
            className="inline-block rounded-lg bg-gradient-to-r from-emerald-500 to-emerald-400 px-6 py-3 text-sm font-semibold text-emerald-950 hover:from-emerald-400 hover:to-emerald-300"
          >
            Go to Home
          </Link>
        </div>
      </main>
    )
  }

  const { output } = analysisResult || {}
  const persona = output?.persona || {}
  const market = output?.market || ''
  const risk = output?.risk || ''
  const technical = output?.technical || {}
  const finance = output?.finance || {}

  console.log('Report - Parsed data:', { persona, market, risk, technical, finance })

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100">
      {/* Header */}
      <header className="sticky top-0 z-20 border-b border-slate-800/60 bg-slate-950/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <Link to="/" className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-tr from-sky-400 to-fuchsia-500 text-xs font-bold text-slate-950">
              M2
            </div>
            <span className="text-lg font-semibold tracking-tight text-slate-50">
              map <span className="text-sky-400">2</span> market
            </span>
          </Link>
          <Link
            to="/"
            className="rounded-full bg-slate-800/80 px-4 py-2 text-sm text-slate-200 hover:bg-slate-700"
          >
            New Analysis
          </Link>
        </div>
      </header>

      <div className="mx-auto max-w-5xl px-6 py-10">
        {/* Title Section */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold bg-gradient-to-r from-sky-300 to-fuchsia-300 bg-clip-text text-transparent">
            Market Analysis Report
          </h1>
          <p className="mt-2 text-sm text-slate-400">
            Generated on {new Date(analysisResult.generatedAt).toLocaleString()}
          </p>
        </div>

        {/* Business Idea & Location */}
        <section className="mb-6 rounded-xl border border-slate-800 bg-slate-900/60 p-6">
          <h2 className="text-lg font-semibold text-sky-300 mb-3">Business Overview</h2>
          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <p className="text-xs font-medium uppercase tracking-wide text-slate-400">Business Idea</p>
              <p className="mt-1 text-sm text-slate-200">{idea}</p>
            </div>
            <div>
              <p className="text-xs font-medium uppercase tracking-wide text-slate-400">Target Location(s)</p>
              <p className="mt-1 text-sm text-slate-200">{locations.join(', ')}</p>
            </div>
          </div>
        </section>

        {/* Persona Agent Output */}
        <section className="mb-6 rounded-xl border border-slate-800 bg-slate-900/60 p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-fuchsia-500/20 text-2xl">
              👤
            </div>
            <h2 className="text-lg font-semibold text-fuchsia-300">Persona Analysis</h2>
          </div>
          <div className="grid gap-4 md:grid-cols-2 text-sm">
            <div>
              <p className="font-medium text-slate-300">Core Target</p>
              <p className="mt-1 text-slate-400">{persona.core_target || 'N/A'}</p>
            </div>
            <div>
              <p className="font-medium text-slate-300">Local Context</p>
              <p className="mt-1 text-slate-400">{persona.local_context || 'N/A'}</p>
            </div>
            <div>
              <p className="font-medium text-slate-300">Primary Pain Point</p>
              <p className="mt-1 text-slate-400">{persona.primary_pain_point || 'N/A'}</p>
            </div>
            <div>
              <p className="font-medium text-slate-300">Competitive Factor</p>
              <p className="mt-1 text-slate-400">{persona.competitive_factor || 'N/A'}</p>
            </div>
            {persona.proper_idea_background && (
              <div className="md:col-span-2">
                <p className="font-medium text-slate-300">Idea Background</p>
                <p className="mt-1 text-slate-400">{persona.proper_idea_background}</p>
              </div>
            )}
          </div>
        </section>

        {/* Market Research Agent Output */}
        <section className="mb-6 rounded-xl border border-slate-800 bg-slate-900/60 p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-500/20 text-2xl">
              📊
            </div>
            <h2 className="text-lg font-semibold text-sky-300">Market Research</h2>
          </div>
          <div className="prose prose-invert prose-sm max-w-none text-slate-300 text-sm leading-relaxed">
            <FormattedText text={market} />
          </div>
        </section>

        {/* Risk Analysis Agent Output */}
        <section className="mb-6 rounded-xl border border-slate-800 bg-slate-900/60 p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-rose-500/20 text-2xl">
              ⚠️
            </div>
            <h2 className="text-lg font-semibold text-rose-300">Risk Analysis</h2>
          </div>
          <div className="prose prose-invert prose-sm max-w-none text-slate-300 text-sm leading-relaxed">
            <FormattedText text={risk} />
          </div>
        </section>

        {/* Technical/Marketing Agent Output */}
        <section className="mb-6 rounded-xl border border-slate-800 bg-slate-900/60 p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-400/20 text-2xl">
              💻
            </div>
            <h2 className="text-lg font-semibold text-sky-300">
              {technical.category === 'technical' ? 'Technical Requirements' : 'Marketing Strategy'}
            </h2>
          </div>
          <div className="space-y-4 text-sm">
            {technical.category === 'technical' ? (
              <>
                {technical.recommended_stack && (
                  <div>
                    <p className="font-medium text-slate-300">Recommended Stack</p>
                    <div className="mt-1 text-slate-400">
                      {typeof technical.recommended_stack === 'object' ? (
                        <pre className="whitespace-pre-wrap text-xs bg-slate-950/50 p-3 rounded">
                          {JSON.stringify(technical.recommended_stack, null, 2)}
                        </pre>
                      ) : (
                        <p>{technical.recommended_stack}</p>
                      )}
                    </div>
                  </div>
                )}
                {technical.tools && technical.tools.length > 0 && (
                  <div>
                    <p className="font-medium text-slate-300">Tools Required</p>
                    <ul className="mt-1 space-y-1 text-slate-400">
                      {technical.tools.map((tool, idx) => (
                        <li key={idx}>• {tool}</li>
                      ))}
                    </ul>
                  </div>
                )}
                {technical.team && (
                  <div>
                    <p className="font-medium text-slate-300">Team Requirements</p>
                    <p className="mt-1 text-slate-400">{technical.team}</p>
                  </div>
                )}
                {technical.cloud_and_infra && (
                  <div>
                    <p className="font-medium text-slate-300">Cloud & Infrastructure</p>
                    <p className="mt-1 text-slate-400">{technical.cloud_and_infra}</p>
                  </div>
                )}
                {technical.security_and_scalability && (
                  <div>
                    <p className="font-medium text-slate-300">Security & Scalability</p>
                    <p className="mt-1 text-slate-400">{technical.security_and_scalability}</p>
                  </div>
                )}
                {technical.development_roadmap && (
                  <div>
                    <p className="font-medium text-slate-300">Development Roadmap</p>
                    <div className="mt-1 text-slate-400">
                      {typeof technical.development_roadmap === 'object' ? (
                        <pre className="whitespace-pre-wrap text-xs bg-slate-950/50 p-3 rounded">
                          {JSON.stringify(technical.development_roadmap, null, 2)}
                        </pre>
                      ) : (
                        <p>{technical.development_roadmap}</p>
                      )}
                    </div>
                  </div>
                )}
              </>
            ) : (
              <>
                {technical.instagram && (
                  <div>
                    <p className="font-medium text-slate-300">Instagram Strategy</p>
                    <p className="mt-1 text-slate-400">
                      {typeof technical.instagram === 'object' 
                        ? JSON.stringify(technical.instagram, null, 2) 
                        : technical.instagram}
                    </p>
                  </div>
                )}
                {technical.collaborations && (
                  <div>
                    <p className="font-medium text-slate-300">Collaborations</p>
                    <p className="mt-1 text-slate-400">
                      {typeof technical.collaborations === 'object' 
                        ? JSON.stringify(technical.collaborations, null, 2) 
                        : technical.collaborations}
                    </p>
                  </div>
                )}
                {technical.digital_presence && (
                  <div>
                    <p className="font-medium text-slate-300">Digital Presence</p>
                    <p className="mt-1 text-slate-400">
                      {typeof technical.digital_presence === 'object' 
                        ? JSON.stringify(technical.digital_presence, null, 2) 
                        : technical.digital_presence}
                    </p>
                  </div>
                )}
                {technical.offline_promotion && (
                  <div>
                    <p className="font-medium text-slate-300">Offline Promotion</p>
                    <p className="mt-1 text-slate-400">
                      {typeof technical.offline_promotion === 'object' 
                        ? JSON.stringify(technical.offline_promotion, null, 2) 
                        : technical.offline_promotion}
                    </p>
                  </div>
                )}
                {technical.loyalty_and_offers && (
                  <div>
                    <p className="font-medium text-slate-300">Loyalty & Offers</p>
                    <p className="mt-1 text-slate-400">
                      {typeof technical.loyalty_and_offers === 'object' 
                        ? JSON.stringify(technical.loyalty_and_offers, null, 2) 
                        : technical.loyalty_and_offers}
                    </p>
                  </div>
                )}
                {technical.campaign_ideas && (
                  <div>
                    <p className="font-medium text-slate-300">Campaign Ideas</p>
                    <p className="mt-1 text-slate-400">
                      {typeof technical.campaign_ideas === 'object' 
                        ? JSON.stringify(technical.campaign_ideas, null, 2) 
                        : technical.campaign_ideas}
                    </p>
                  </div>
                )}
              </>
            )}
          </div>
        </section>

        {/* Finance Agent Output */}
        <section className="mb-6 rounded-xl border border-slate-800 bg-slate-900/60 p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-500/20 text-2xl">
              💰
            </div>
            <h2 className="text-lg font-semibold text-amber-300">Financial Analysis</h2>
          </div>
          <div className="space-y-4 text-sm">
            {finance.estimated_monthly_costs && (
              <div>
                <p className="font-medium text-slate-300 mb-2">Estimated Monthly Costs</p>
                <div className="grid gap-2 md:grid-cols-2 bg-slate-950/50 p-4 rounded-lg">
                  <div className="flex justify-between">
                    <span className="text-slate-400">Rent:</span>
                    <span className="text-slate-200 font-medium">
                      ₹{finance.estimated_monthly_costs.rent?.toLocaleString() || 'N/A'}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Staff:</span>
                    <span className="text-slate-200 font-medium">
                      ₹{finance.estimated_monthly_costs.staff?.toLocaleString() || 'N/A'}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Raw Materials:</span>
                    <span className="text-slate-200 font-medium">
                      ₹{finance.estimated_monthly_costs.raw_materials?.toLocaleString() || 'N/A'}
                    </span>
                  </div>
                  <div className="flex justify-between border-t border-slate-700 pt-2">
                    <span className="text-slate-300 font-medium">Total Cost:</span>
                    <span className="text-amber-300 font-bold">
                      ₹{finance.estimated_monthly_costs.total_cost?.toLocaleString() || 'N/A'}
                    </span>
                  </div>
                </div>
              </div>
            )}
            {finance.estimated_revenue && (
              <div>
                <p className="font-medium text-slate-300">Estimated Monthly Revenue</p>
                <p className="mt-1 text-2xl text-emerald-300 font-bold">
                  ₹{finance.estimated_revenue.toLocaleString()}
                </p>
              </div>
            )}
            {finance.profitability_summary && (
              <div>
                <p className="font-medium text-slate-300">Profitability Summary</p>
                <p className="mt-1 text-slate-400">{finance.profitability_summary}</p>
              </div>
            )}
            {finance.financial_risks && finance.financial_risks.length > 0 && (
              <div>
                <p className="font-medium text-slate-300">Financial Risks</p>
                <ul className="mt-1 space-y-1 text-slate-400">
                  {finance.financial_risks.map((risk, idx) => (
                    <li key={idx}>• {risk}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </section>

        {/* Action Buttons */}
        <div className="flex gap-4 justify-center mt-10">
          <Link
            to="/"
            className="rounded-xl bg-gradient-to-r from-sky-500 to-fuchsia-500 px-6 py-3 text-sm font-semibold text-slate-950 hover:from-sky-400 hover:to-fuchsia-400"
          >
            Run New Analysis
          </Link>
          <button
            onClick={() => window.print()}
            className="rounded-xl border border-slate-700 bg-slate-800/80 px-6 py-3 text-sm font-semibold text-slate-200 hover:bg-slate-700"
          >
            Print Report
          </button>
        </div>
      </div>
    </main>
  )
}


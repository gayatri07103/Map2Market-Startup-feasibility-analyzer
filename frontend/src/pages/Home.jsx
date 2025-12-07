import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAnalysis } from '../context/AnalysisContext'
import { useAuth } from '../hooks/useAuth'
import BackendStatus from '../components/BackendStatus'

export default function Home() {
  const navigate = useNavigate()
  const { setIdea, setLocations, setAnalysisResult } = useAnalysis()
  const { isAuthenticated } = useAuth()
  const [localIdea, setLocalIdea] = useState('')
  const [localLocations, setLocalLocations] = useState('')
  const [activeAgent, setActiveAgent] = useState(null)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!isAuthenticated) {
      navigate('/login')
      return
    }
    
    // Clear old analysis result before starting new one
    setAnalysisResult(null)
    
    setIdea(localIdea)
    const parsedLocations = localLocations
      .split(',')
      .map((l) => l.trim())
      .filter(Boolean)
    setLocations(parsedLocations)
    navigate('/analysis')
  }

  return (
    <main className="min-h-screen bg-slate-950 text-slate-50">
      {/* top hero with navbar */}
      <div className="relative overflow-hidden bg-gradient-to-b from-slate-950 via-slate-950 to-slate-950">
        {/* glow background */}
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(56,189,248,0.18),transparent_55%),radial-gradient(circle_at_center,_rgba(244,114,182,0.12),transparent_55%)]" />

        <header className="sticky top-0 z-20 border-b border-slate-800/60 bg-slate-950/80 backdrop-blur-xl">
          <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-tr from-sky-400 to-fuchsia-500 text-xs font-bold text-slate-950">
              M2
              </div>
              <span className="text-lg font-semibold tracking-tight text-slate-50">
                map <span className="text-sky-400">2</span> market
              </span>
            </div>

            <nav className="hidden items-center gap-2 text-sm text-slate-300 md:flex">
              <a
                href="#features"
                className="rounded-full px-4 py-1.5 hover:bg-slate-800/80 hover:text-sky-300"
              >
                Features
              </a>
              <a
                href="#how-it-works"
                className="rounded-full px-4 py-1.5 hover:bg-slate-800/80 hover:text-sky-300"
              >
                How it works
              </a>
              <a
                href="#testimonials"
                className="rounded-full px-4 py-1.5 hover:bg-slate-800/80 hover:text-sky-300"
              >
                Testimonials
              </a>
              <Link
                to="/login"
                className="rounded-full px-4 py-1.5 text-slate-200 hover:bg-slate-800/80 hover:text-sky-300"
              >
                Log in
              </Link>
              <span className="mx-2 h-5 w-px bg-slate-700/80" />
              <Link
                to="/signup"
                className="rounded-full bg-gradient-to-r from-sky-400 to-fuchsia-400 px-5 py-2 text-sm font-semibold text-slate-950 shadow-sm shadow-fuchsia-500/30 hover:from-sky-300 hover:to-fuchsia-300"
              >
                Get early access
              </Link>
            </nav>
          </div>
        </header>

        {/* hero + form (like your second image) */}
        <section className="relative z-10 mx-auto flex max-w-5xl flex-col items-center px-6 pb-20 pt-10 text-center">
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-sky-300/90">
            Autonomous Multi-Agent Startup Feasibility Engine
          </p>
          <h1 className="mt-3 bg-gradient-to-r from-sky-300 via-sky-100 to-fuchsia-300 bg-clip-text text-4xl font-extrabold tracking-tight text-transparent md:text-5xl">
            map <span className="text-sky-300">2</span> market
          </h1>
          <p className="mt-4 max-w-2xl text-sm text-slate-300">
            Describe your business idea and target cities. We&apos;ll coordinate research, risk,
            finance and persona agents to simulate market expansion for you.
          </p>

          <form
            onSubmit={handleSubmit}
            className="mt-10 flex w-full max-w-3xl flex-col gap-4 rounded-2xl border border-slate-800/80 bg-slate-900/70 p-5 text-left shadow-[0_18px_50px_rgba(15,23,42,0.9)]"
          >
            <div className="w-full">
              <label className="block text-[11px] font-medium uppercase tracking-wide text-slate-400">
                Business idea
                <input
                  className="mt-2 w-full rounded-xl border border-slate-700/80 bg-slate-950/70 px-4 py-3 text-sm text-slate-50 outline-none ring-0 placeholder:text-slate-500 focus:border-sky-400"
                  value={localIdea}
                  onChange={(e) => setLocalIdea(e.target.value)}
                  placeholder="Enter your startup idea..."
                  required
                />
              </label>
            </div>
            <div className="w-full">
              <label className="block text-[11px] font-medium uppercase tracking-wide text-slate-400">
                Location
                <input
                  className="mt-2 w-full rounded-xl border border-slate-700/80 bg-slate-950/70 px-4 py-3 text-sm text-slate-50 outline-none ring-0 placeholder:text-slate-500 focus:border-sky-400"
                  value={localLocations}
                  onChange={(e) => setLocalLocations(e.target.value)}
                  placeholder="Location (e.g., San Francisco)"
                  required
                />
              </label>
            </div>
            <button
              type="submit"
              className="inline-flex w-full items-center justify-center rounded-xl bg-gradient-to-r from-emerald-500 to-emerald-400 px-8 py-3 text-sm font-semibold text-emerald-950 shadow-lg shadow-emerald-500/20 transition hover:from-emerald-400 hover:to-emerald-300"
            >
              Run sample analysis
            </button>
          </form>
        </section>
      </div>

      {/* features section - Powered by Advanced AI */}
      <section
        id="features"
        className="border-t border-slate-800/70 bg-slate-950 px-6 py-20 text-slate-100"
      >
        <div className="mx-auto max-w-6xl">
          <h2 className="bg-gradient-to-r from-sky-300 to-sky-100 bg-clip-text text-center text-3xl font-bold tracking-tight text-transparent">
            Powered by Advanced AI
          </h2>
          <p className="mt-3 text-center text-sm text-slate-400">
            Seven specialized agents combine real-time market data, risk modeling and financial
            reasoning to guide your expansion bets.
          </p>

          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {/* card 1 */}
            <article className="relative overflow-hidden rounded-3xl border border-slate-800/80 bg-gradient-to-b from-slate-900/90 to-slate-950/90 p-7 shadow-[0_18px_45px_rgba(15,23,42,0.95)]">
              <div className="absolute -left-10 -top-10 h-40 w-40 rounded-full bg-sky-500/10 blur-3xl" />
              <div className="relative flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-tr from-sky-500 via-sky-400 to-sky-300 shadow-[0_0_40px_rgba(56,189,248,0.45)]">
                <span className="text-2xl">🌐</span>
              </div>
              <h3 className="relative mt-6 text-lg font-semibold text-sky-200">
                Real-Time Market Research
              </h3>
              <p className="relative mt-3 text-sm leading-relaxed text-slate-300">
                Agents autonomously gather and analyze market data, competitor insights, and
                industry trends in real-time for your target cities.
              </p>
            </article>

            {/* card 2 */}
            <article className="relative overflow-hidden rounded-3xl border border-slate-800/80 bg-gradient-to-b from-slate-900/90 to-slate-950/90 p-7 shadow-[0_18px_45px_rgba(15,23,42,0.95)]">
              <div className="absolute -left-10 -top-10 h-40 w-40 rounded-full bg-fuchsia-500/10 blur-3xl" />
              <div className="relative flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-tr from-fuchsia-500 via-fuchsia-400 to-fuchsia-300 shadow-[0_0_40px_rgba(236,72,153,0.45)]">
                <span className="text-2xl">🤖</span>
              </div>
              <h3 className="relative mt-6 text-lg font-semibold text-fuchsia-200">
                Multi-Agent Autonomous Workflow
              </h3>
              <p className="relative mt-3 text-sm leading-relaxed text-slate-300">
                Seven specialized AI agents collaborate seamlessly, each contributing unique
                expertise to your startup analysis and reducing blind spots.
              </p>
            </article>

            {/* card 3 */}
            <article className="relative overflow-hidden rounded-3xl border border-slate-800/80 bg-gradient-to-b from-slate-900/90 to-slate-950/90 p-7 shadow-[0_18px_45px_rgba(15,23,42,0.95)]">
              <div className="absolute -left-10 -top-10 h-40 w-40 rounded-full bg-amber-500/10 blur-3xl" />
              <div className="relative flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-tr from-amber-400 via-amber-300 to-amber-200 shadow-[0_0_40px_rgba(251,191,36,0.45)]">
                <span className="text-2xl">📋</span>
              </div>
              <h3 className="relative mt-6 text-lg font-semibold text-emerald-200">
                Complete Feasibility Report
              </h3>
              <p className="relative mt-3 text-sm leading-relaxed text-slate-300">
                Receive a comprehensive report covering market viability, technical requirements,
                financial projections, and risk assessment for each location.
              </p>
            </article>
          </div>

          {/* agent cards */}
          <div className="mt-16">
            <h3 className="bg-gradient-to-r from-sky-300 to-sky-100 bg-clip-text text-center text-2xl font-semibold tracking-tight text-transparent">
              5 Specialized AI Agents
            </h3>
            <div className="mt-10 grid gap-6 md:grid-cols-5">
              {/* Market Agent */}
              <button
                type="button"
                onClick={() => setActiveAgent('market')}
                className={`flex flex-col items-center rounded-3xl border px-6 py-8 shadow-[0_14px_35px_rgba(15,23,42,0.9)] transition ${
                  activeAgent === 'market'
                    ? 'border-sky-400/80 bg-slate-900 ring-2 ring-sky-400/70 shadow-[0_0_40px_rgba(56,189,248,0.5)]'
                    : 'border-slate-800/80 bg-slate-900/80 hover:border-sky-400/60 hover:shadow-[0_0_30px_rgba(56,189,248,0.35)]'
                }`}
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-sky-500/20 text-3xl">
                  📊
                </div>
                <p className="mt-4 text-sm font-medium text-slate-100">Market Agent</p>
              </button>
              {/* Persona Agent */}
              <button
                type="button"
                onClick={() => setActiveAgent('persona')}
                className={`flex flex-col items-center rounded-3xl border px-6 py-8 shadow-[0_14px_35px_rgba(15,23,42,0.9)] transition ${
                  activeAgent === 'persona'
                    ? 'border-sky-400/80 bg-slate-900 ring-2 ring-sky-400/70 shadow-[0_0_40px_rgba(56,189,248,0.5)]'
                    : 'border-slate-800/80 bg-slate-900/80 hover:border-sky-400/60 hover:shadow-[0_0_30px_rgba(56,189,248,0.35)]'
                }`}
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-fuchsia-500/20 text-3xl">
                  👤
                </div>
                <p className="mt-4 text-sm font-medium text-slate-100">Persona Agent</p>
              </button>
              {/* Tech Agent */}
              <button
                type="button"
                onClick={() => setActiveAgent('tech')}
                className={`flex flex-col items-center rounded-3xl border px-6 py-8 shadow-[0_14px_35px_rgba(15,23,42,0.9)] transition ${
                  activeAgent === 'tech'
                    ? 'border-sky-400/80 bg-slate-900 ring-2 ring-sky-400/70 shadow-[0_0_40px_rgba(56,189,248,0.5)]'
                    : 'border-slate-800/80 bg-slate-900/80 hover:border-sky-400/60 hover:shadow-[0_0_30px_rgba(56,189,248,0.35)]'
                }`}
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-sky-400/20 text-3xl">
                  💻
                </div>
                <p className="mt-4 text-sm font-medium text-slate-100">Tech Agent</p>
              </button>
              {/* Finance Agent */}
              <button
                type="button"
                onClick={() => setActiveAgent('finance')}
                className={`flex flex-col items-center rounded-3xl border px-6 py-8 shadow-[0_14px_35px_rgba(15,23,42,0.9)] transition ${
                  activeAgent === 'finance'
                    ? 'border-sky-400/80 bg-slate-900 ring-2 ring-sky-400/70 shadow-[0_0_40px_rgba(56,189,248,0.5)]'
                    : 'border-slate-800/80 bg-slate-900/80 hover:border-sky-400/60 hover:shadow-[0_0_30px_rgba(56,189,248,0.35)]'
                }`}
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-500/20 text-3xl">
                  💰
                </div>
                <p className="mt-4 text-sm font-medium text-slate-100">Finance Agent</p>
              </button>
              {/* Risk Agent */}
              <button
                type="button"
                onClick={() => setActiveAgent('risk')}
                className={`flex flex-col items-center rounded-3xl border px-6 py-8 shadow-[0_14px_35px_rgba(15,23,42,0.9)] transition ${
                  activeAgent === 'risk'
                    ? 'border-sky-400/80 bg-slate-900 ring-2 ring-sky-400/70 shadow-[0_0_40px_rgba(56,189,248,0.5)]'
                    : 'border-slate-800/80 bg-slate-900/80 hover:border-sky-400/60 hover:shadow-[0_0_30px_rgba(56,189,248,0.35)]'
                }`}
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-rose-500/20 text-3xl">
                  ⚠️
                </div>
                <p className="mt-4 text-sm font-medium text-slate-100">Risk Agent</p>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* how it works section */}
      <section
        id="how-it-works"
        className="border-t border-slate-800/70 bg-gradient-to-b from-slate-950 via-slate-950 to-slate-950 px-6 py-20 text-slate-100"
      >
        <div className="mx-auto max-w-5xl">
          <h2 className="bg-gradient-to-r from-sky-300 to-emerald-200 bg-clip-text text-center text-3xl font-bold tracking-tight text-transparent">
            How it works
          </h2>
          <p className="mt-3 text-center text-sm text-slate-400">
            Go from raw idea to market-ready expansion plan in three guided steps.
          </p>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {/* Step 1 */}
            <div className="relative rounded-3xl border border-slate-800/80 bg-slate-900/80 p-6 shadow-[0_16px_40px_rgba(15,23,42,0.9)]">
              <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-sky-500/10 px-3 py-1 text-xs font-semibold text-sky-300">
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-sky-500 text-[10px] text-slate-950">
                  1
                </span>
                Describe your idea
              </div>
              <h3 className="text-sm font-semibold text-slate-50">Capture your startup & markets</h3>
              <p className="mt-3 text-xs leading-relaxed text-slate-300">
                Share your business model, target users and a shortlist of cities you&apos;re
                considering. Map2Market turns this into a structured brief for the agents.
              </p>
            </div>

            {/* Step 2 */}
            <div className="relative rounded-3xl border border-slate-800/80 bg-slate-900/80 p-6 shadow-[0_16px_40px_rgba(15,23,42,0.9)]">
              <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-fuchsia-500/10 px-3 py-1 text-xs font-semibold text-fuchsia-300">
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-fuchsia-500 text-[10px] text-slate-950">
                  2
                </span>
                Agents go to work
              </div>
              <h3 className="text-sm font-semibold text-slate-50">Multi-agent deep dive</h3>
              <p className="mt-3 text-xs leading-relaxed text-slate-300">
                Market, persona, tech, finance and risk agents research demand, competition,
                regulations and unit economics for each candidate city.
              </p>
            </div>

            {/* Step 3 */}
            <div className="relative rounded-3xl border border-slate-800/80 bg-slate-900/80 p-6 shadow-[0_16px_40px_rgba(15,23,42,0.9)]">
              <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-300">
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-500 text-[10px] text-slate-950">
                  3
                </span>
                Get your playbook
              </div>
              <h3 className="text-sm font-semibold text-slate-50">Ranked markets & next steps</h3>
              <p className="mt-3 text-xs leading-relaxed text-slate-300">
                You receive a ranked list of markets, key risks and opportunities, and concrete
                recommendations you can share with your team or investors.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* testimonials section */}
      <section
        id="testimonials"
        className="border-t border-slate-800/70 bg-slate-950 px-6 py-16 text-slate-100"
      >
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="text-2xl font-semibold">What founders say</h2>
          <p className="mt-6 text-sm text-slate-300">
            &quot;Map2Market felt like having a full-time strategist, market researcher and risk
            analyst in one tab. It gave us the confidence to pick our first three launch cities.&quot;
          </p>
        </div>
      </section>

      {/* footer like your third image */}
      <footer className="border-t border-slate-800 bg-slate-950 px-6 py-10 text-slate-100">
        <div className="mx-auto max-w-4xl text-center">
          <h3 className="text-lg font-semibold text-sky-300">AI Chakravyuh</h3>
          <p className="mt-2 text-sm text-slate-400">
            Empowering entrepreneurs with autonomous AI intelligence.
          </p>
          <div className="mt-6 flex items-center justify-center gap-4">
            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-700 text-xs">
              X
            </span>
            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-700 text-xs">
              in
            </span>
            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-700 text-xs">
              ⚡
            </span>
            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-700 text-xs">
              ✉
            </span>
          </div>
          <p className="mt-6 text-xs text-slate-500">© 2024 AI Chakravyuh. All rights reserved.</p>
        </div>
      </footer>

      {/* Backend Status Indicator */}
      <BackendStatus />
    </main>
  )
}

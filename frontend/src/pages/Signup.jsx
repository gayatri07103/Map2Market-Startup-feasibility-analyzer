import { Link } from 'react-router-dom'

export default function Signup() {
  return (
    <main className="min-h-screen bg-slate-950 text-slate-50">
      <div className="mx-auto flex min-h-screen max-w-5xl items-center px-6 py-16">
        <section className="hidden flex-1 pr-8 md:block">
          <h1 className="bg-gradient-to-r from-sky-300 via-sky-100 to-emerald-300 bg-clip-text text-4xl font-extrabold tracking-tight text-transparent">
            Create your Map2Market workspace
          </h1>
          <p className="mt-4 text-sm text-slate-300">
            Save analyses, invite collaborators and track which cities are closest to launch-ready.
          </p>
        </section>

        <section className="w-full max-w-md rounded-2xl border border-slate-800 bg-slate-900/70 p-8 shadow-[0_18px_40px_rgba(15,23,42,0.9)]">
          <h2 className="text-2xl font-semibold text-slate-50">Sign up</h2>
          <p className="mt-2 text-xs text-slate-400">
            It takes less than a minute to start exploring new markets.
          </p>

          <form className="mt-6 space-y-4">
            <div>
              <label className="block text-xs font-medium text-slate-300">
                Full name
                <input
                  className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-950/80 px-3 py-2 text-sm text-slate-50 outline-none ring-0 placeholder:text-slate-500 focus:border-emerald-400"
                  placeholder="Alex Founder"
                  required
                />
              </label>
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-300">
                Work email
                <input
                  type="email"
                  className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-950/80 px-3 py-2 text-sm text-slate-50 outline-none ring-0 placeholder:text-slate-500 focus:border-emerald-400"
                  placeholder="you@company.com"
                  required
                />
              </label>
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-300">
                Password
                <input
                  type="password"
                  className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-950/80 px-3 py-2 text-sm text-slate-50 outline-none ring-0 placeholder:text-slate-500 focus:border-emerald-400"
                  placeholder="••••••••"
                  required
                />
              </label>
            </div>
            <button
              type="submit"
              className="mt-2 inline-flex w-full items-center justify-center rounded-lg bg-gradient-to-r from-emerald-500 to-sky-400 px-4 py-2 text-sm font-semibold text-slate-950 shadow-sm shadow-emerald-500/30 hover:from-emerald-400 hover:to-sky-300"
            >
              Create account
            </button>
          </form>

          <p className="mt-4 text-center text-xs text-slate-400">
            Already using Map2Market?{' '}
            <Link to="/login" className="text-sky-300 hover:text-sky-200">
              Log in
            </Link>
          </p>
        </section>
      </div>
    </main>
  )
}


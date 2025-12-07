import { useState, useEffect } from 'react'
import { checkBackendHealth } from '../api/analysisApi'

export default function BackendStatus() {
  const [isOnline, setIsOnline] = useState(null)
  const [checking, setChecking] = useState(true)

  useEffect(() => {
    const checkStatus = async () => {
      setChecking(true)
      const status = await checkBackendHealth()
      setIsOnline(status)
      setChecking(false)
    }

    checkStatus()
    // Check every 30 seconds
    const interval = setInterval(checkStatus, 30000)
    return () => clearInterval(interval)
  }, [])

  if (checking) {
    return (
      <div className="fixed bottom-4 right-4 rounded-lg border border-slate-700 bg-slate-900/90 px-4 py-2 text-xs text-slate-400 backdrop-blur-sm">
        Checking backend...
      </div>
    )
  }

  if (isOnline === null) return null

  return (
    <div
      className={`fixed bottom-4 right-4 rounded-lg border px-4 py-2 text-xs backdrop-blur-sm ${
        isOnline
          ? 'border-emerald-500/40 bg-emerald-900/20 text-emerald-300'
          : 'border-red-500/40 bg-red-900/20 text-red-300'
      }`}
    >
      <div className="flex items-center gap-2">
        <span
          className={`h-2 w-2 rounded-full ${
            isOnline ? 'bg-emerald-400 animate-pulse' : 'bg-red-400'
          }`}
        />
        <span>{isOnline ? 'Backend connected' : 'Backend offline'}</span>
      </div>
    </div>
  )
}

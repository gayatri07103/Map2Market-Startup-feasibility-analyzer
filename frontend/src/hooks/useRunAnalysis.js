import { useState } from 'react'
import { runAnalysisMock } from '../api/analysisApi'
import { useAnalysis } from '../context/AnalysisContext'

export function useRunAnalysis() {
  const { idea, locations, setAnalysisResult } = useAnalysis()
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState(null)

  const run = async () => {
    try {
      setIsLoading(true)
      setError(null)
      const result = await runAnalysisMock({ idea, locations })
      setAnalysisResult(result)
      return result
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong')
      return null
    } finally {
      setIsLoading(false)
    }
  }

  return { run, isLoading, error }
}



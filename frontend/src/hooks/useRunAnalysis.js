import { useState } from 'react'
import { runAnalysis } from '../api/analysisApi'
import { useAnalysis } from '../context/AnalysisContext'

export function useRunAnalysis() {
  const { idea, locations, setAnalysisResult } = useAnalysis()
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState(null)
  const [currentAgent, setCurrentAgent] = useState(null)

  const run = async () => {
    try {
      console.log('useRunAnalysis - Starting analysis...', { idea, locations })
      setIsLoading(true)
      setError(null)
      
      // Simulate agent progress for better UX
      const agentSteps = [
        { name: 'Persona Agent', delay: 500 },
        { name: 'Market Research Agent', delay: 2000 },
        { name: 'Risk Analysis Agent', delay: 1500 },
        { name: 'Technical/Marketing Agent', delay: 1500 },
        { name: 'Finance Agent', delay: 1500 },
      ]
      
      // Start showing agent progress
      let stepIndex = 0
      const progressInterval = setInterval(() => {
        if (stepIndex < agentSteps.length) {
          setCurrentAgent(agentSteps[stepIndex].name)
          stepIndex++
        }
      }, 2000)
      
      // Call the real backend API
      console.log('useRunAnalysis - Calling API...')
      const result = await runAnalysis({ idea, locations })
      console.log('useRunAnalysis - API response:', result)
      
      clearInterval(progressInterval)
      setCurrentAgent('Complete')
      
      console.log('useRunAnalysis - Setting result in context')
      setAnalysisResult(result)
      console.log('useRunAnalysis - Done!')
      return result
    } catch (err) {
      console.error('useRunAnalysis - Error:', err)
      setError(err instanceof Error ? err.message : 'Something went wrong')
      return null
    } finally {
      setIsLoading(false)
    }
  }

  return { run, isLoading, error, currentAgent }
}


//http reque, save result in global context
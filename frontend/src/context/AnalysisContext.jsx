import { createContext, useContext, useState } from 'react'

const AnalysisContext = createContext(null)

export function AnalysisProvider({ children }) {
  const [idea, setIdea] = useState('')
  const [locations, setLocations] = useState([])
  const [analysisResult, setAnalysisResult] = useState(null)

  const value = {
    idea,
    setIdea,
    locations,
    setLocations,
    analysisResult,
    setAnalysisResult,
  }

  return <AnalysisContext.Provider value={value}>{children}</AnalysisContext.Provider>
}

export function useAnalysis() {
  const ctx = useContext(AnalysisContext)
  if (!ctx) {
    throw new Error('useAnalysis must be used within an AnalysisProvider')
  }
  return ctx
}



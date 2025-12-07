import { createContext, useContext, useState, useEffect } from 'react'

const AnalysisContext = createContext(null)

export function AnalysisProvider({ children }) {
  // Load from localStorage on mount
  const [idea, setIdea] = useState(() => {
    const saved = localStorage.getItem('map2market_idea')
    return saved || ''
  })
  
  const [locations, setLocations] = useState(() => {
    const saved = localStorage.getItem('map2market_locations')
    return saved ? JSON.parse(saved) : []
  })
  
  const [analysisResult, setAnalysisResult] = useState(() => {
    const saved = localStorage.getItem('map2market_result')
    return saved ? JSON.parse(saved) : null
  })

  // Save to localStorage whenever values change
  useEffect(() => {
    localStorage.setItem('map2market_idea', idea)
  }, [idea])

  useEffect(() => {
    localStorage.setItem('map2market_locations', JSON.stringify(locations))
  }, [locations])

  useEffect(() => {
    if (analysisResult) {
      localStorage.setItem('map2market_result', JSON.stringify(analysisResult))
    }
  }, [analysisResult])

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



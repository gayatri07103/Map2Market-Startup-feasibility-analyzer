// Mocked analysis API for development without a backend

export async function runAnalysisMock({ idea, locations }) {
  // simulate network latency
  await new Promise((resolve) => setTimeout(resolve, 1200))

  const now = new Date().toISOString()

  return {
    idea,
    locations,
    generatedAt: now,
    summary: `High-level expansion outlook for "${idea}" across ${locations.length || 1} market(s).`,
    markets: (locations.length ? locations : ['Bangalore, India']).map((loc, index) => ({
      id: index,
      location: loc,
      demandScore: 82 - index * 5,
      riskScore: 34 + index * 3,
      opportunityAreas: ['High-growth tech corridor', 'Under-served SMB segment'],
      keyRisks: ['Regulatory uncertainty', 'Rising real-estate costs'],
    })),
  }
}



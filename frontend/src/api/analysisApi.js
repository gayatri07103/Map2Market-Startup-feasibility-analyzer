import axios from 'axios'

// Backend API base URL
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000'

console.log('API_BASE_URL:', API_BASE_URL)

// Create axios instance with default config
const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 120000, // 2 minutes timeout for long-running analysis
})

// Add token to requests
apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('access_token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

/**
 * Run the full multi-agent analysis pipeline
 * @param {Object} params
 * @param {string} params.idea - Business idea description
 * @param {string[]} params.locations - Array of target locations
 * @returns {Promise<Object>} Analysis result with all agent outputs
 */
export async function runAnalysis({ idea, locations }) {
  try {
    const response = await apiClient.post('/api/analyze', {
      idea,
      locations,
    })
    
    return {
      ...response.data,
      generatedAt: new Date().toISOString(),
    }
  } catch (error) {
    console.error('Analysis API Error:', error)
    
    if (error.response) {
      // Server responded with error
      throw new Error(error.response.data.detail || 'Analysis failed')
    } else if (error.request) {
      // Request made but no response
      throw new Error('Cannot connect to backend. Make sure the server is running on port 8000.')
    } else {
      // Something else happened
      throw new Error(error.message || 'Unknown error occurred')
    }
  }
}

/**
 * Check if backend is running
 * @returns {Promise<boolean>}
 */
export async function checkBackendHealth() {
  try {
    const response = await apiClient.get('/')
    return response.status === 200
  } catch (error) {
    return false
  }
}



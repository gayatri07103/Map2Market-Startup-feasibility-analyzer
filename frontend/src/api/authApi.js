import axios from 'axios'

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000'

const authClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Add token to requests if available
authClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('access_token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

export async function signup({ email, password, fullName }) {
  try {
    const response = await authClient.post('/api/auth/signup', {
      email,
      password,
      full_name: fullName,
    })
    
    // Save token
    if (response.data.access_token) {
      localStorage.setItem('access_token', response.data.access_token)
      localStorage.setItem('user', JSON.stringify(response.data.user))
    }
    
    return response.data
  } catch (error) {
    throw new Error(error.response?.data?.detail || 'Signup failed')
  }
}

export async function login({ email, password }) {
  try {
    const response = await authClient.post('/api/auth/login', {
      email,
      password,
    })
    
    // Save token
    if (response.data.access_token) {
      localStorage.setItem('access_token', response.data.access_token)
      localStorage.setItem('user', JSON.stringify(response.data.user))
    }
    
    return response.data
  } catch (error) {
    throw new Error(error.response?.data?.detail || 'Login failed')
  }
}

export async function logout() {
  try {
    await authClient.post('/api/auth/logout')
  } catch (error) {
    console.error('Logout error:', error)
  } finally {
    // Clear all local storage including analysis data
    localStorage.removeItem('access_token')
    localStorage.removeItem('user')
    localStorage.removeItem('map2market_result')
    localStorage.removeItem('map2market_idea')
    localStorage.removeItem('map2market_locations')
  }
}

export async function getCurrentUser() {
  try {
    const response = await authClient.get('/api/auth/me')
    return response.data
  } catch (error) {
    throw new Error('Failed to get user info')
  }
}

export function getStoredToken() {
  return localStorage.getItem('access_token')
}

export function getStoredUser() {
  const user = localStorage.getItem('user')
  return user ? JSON.parse(user) : null
}

import { createContext, useContext, useState, useEffect } from 'react'
import { login as apiLogin, signup as apiSignup, logout as apiLogout, getStoredToken, getStoredUser } from '../api/authApi'

const AuthContext = createContext(null)

export function AuthProvider({ children}) {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  // Check if user is already logged in on mount
  useEffect(() => {
    const token = getStoredToken()
    const storedUser = getStoredUser()
    
    if (token && storedUser) {
      setIsAuthenticated(true)
      setUser(storedUser)
    }
    setLoading(false)
  }, [])

  const login = async (email, password) => {
    try {
      const data = await apiLogin({ email, password })
      setIsAuthenticated(true)
      setUser(data.user)
      return { success: true }
    } catch (error) {
      return { success: false, error: error.message }
    }
  }

  const signup = async (email, password, fullName) => {
    try {
      const data = await apiSignup({ email, password, fullName })
      setIsAuthenticated(true)
      setUser(data.user)
      return { success: true }
    } catch (error) {
      return { success: false, error: error.message }
    }
  }

  const logout = async () => {
    await apiLogout()
    setIsAuthenticated(false)
    setUser(null)
  }

  const value = { 
    isAuthenticated, 
    user, 
    loading,
    login, 
    signup,
    logout 
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuthContext() {
  const ctx = useContext(AuthContext)
  if (!ctx) {
    throw new Error('useAuthContext must be used within an AuthProvider')
  }
  return ctx
}



import { createContext, useContext, useState, useEffect } from 'react'
import { toast } from 'react-toastify'

const AuthContext = createContext()

const AuthProvider = ({ children }) => {
  const initialAuth = (() => {
    if (typeof window === 'undefined' || !window.localStorage) return { user: null, token: null }
    try {
      const storedAuth = localStorage.getItem('auth')
      if (!storedAuth) return { user: null, token: null }
      const parsedAuth = JSON.parse(storedAuth)
      return {
        user: parsedAuth.user || null,
        token: parsedAuth.token || null
      }
    } catch (error) {
      console.log('Auth context initialization error:', error)
      return { user: null, token: null }
    }
  })()

  const [user, setUser] = useState(initialAuth.user)
  const [token, setToken] = useState(initialAuth.token)
  const [isAuthenticated, setIsAuthenticated] = useState(Boolean(initialAuth.user && initialAuth.token))
  const [authLoaded, setAuthLoaded] = useState(Boolean(typeof window !== 'undefined'))

  useEffect(() => {
    setAuthLoaded(true)
  }, [])

  const login = (userData, authToken) => {
    setUser(userData)
    setToken(authToken)
    setIsAuthenticated(Boolean(userData && authToken))
    try {
      if (typeof window !== 'undefined' && window.localStorage) {
        localStorage.setItem('auth', JSON.stringify({ user: userData, token: authToken }))
      }
    } catch (error) {
      console.log('Error saving auth to localStorage:', error)
    }
    toast.success('Login successful!')
  }

  const logout = () => {
    setUser(null)
    setToken(null)
    setIsAuthenticated(false)
    try {
      if (typeof window !== 'undefined' && window.localStorage) {
        localStorage.removeItem('auth')
      }
    } catch (error) {
      console.log('Error removing auth from localStorage:', error)
    }
    toast.success('Logged out successfully!')
  }

  useEffect(() => {
    setIsAuthenticated(Boolean(user && token))
  }, [user, token])

  const value = {
    user,
    token,
    isAuthenticated,
    authLoaded,
    login,
    logout
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

export default AuthProvider

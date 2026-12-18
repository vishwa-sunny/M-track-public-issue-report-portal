import PropTypes from 'prop-types'
import { createContext, useContext, useState, useEffect } from 'react'
import { toast } from 'react-toastify'

// Create context
const AuthContext = createContext(null)

// Auth provider component
export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null)
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [isAdmin, setIsAdmin] = useState(false)
  const [loading, setLoading] = useState(true)

  // Check if user is logged in on component mount
  useEffect(() => {
    const storedUser = localStorage.getItem('user')
    if (storedUser) {
      const user = JSON.parse(storedUser)
      setCurrentUser(user)
      setIsAuthenticated(true)
      setIsAdmin(user.role === 'admin')
    }
    setLoading(false)
  }, [])

  // Mock login function (would connect to backend in real app)
  const login = async (email, password) => {
    try {
      setLoading(true)
      
      // This is a mock implementation - in a real app, you would make an API call
      if (email === 'admin@example.com' && password === 'admin123') {
        const user = {
          id: '1',
          name: 'Admin User',
          email: 'admin@example.com',
          role: 'admin'
        }
        
        setCurrentUser(user)
        setIsAuthenticated(true)
        setIsAdmin(true)
        localStorage.setItem('user', JSON.stringify(user))
        
        toast.success('Login successful')
        return true
      } else {
        toast.error('Invalid credentials')
        return false
      }
    } catch (error) {
      toast.error('Login failed')
      return false
    } finally {
      setLoading(false)
    }
  }

  // Logout function
  const logout = () => {
    setCurrentUser(null)
    setIsAuthenticated(false)
    setIsAdmin(false)
    localStorage.removeItem('user')
    toast.info('You have been logged out')
  }

  const value = {
    currentUser,
    isAuthenticated,
    isAdmin,
    loading,
    login,
    logout
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}

AuthProvider.propTypes = {
  children: PropTypes.node.isRequired
}

// Custom hook to use auth context
export function useAuth() {
  return useContext(AuthContext)
}
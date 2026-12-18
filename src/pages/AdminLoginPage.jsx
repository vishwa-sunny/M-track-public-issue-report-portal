import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import styles from './AdminLoginPage.module.css'

function AdminLoginPage() {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  
  const { login } = useAuth()
  const navigate = useNavigate()
  
  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData({
      ...formData,
      [name]: value
    })
    
    // Clear error when user types
    if (error) {
      setError(null)
    }
  }
  
  const handleSubmit = async (e) => {
    e.preventDefault()
    
    // Basic validation
    if (!formData.email.trim() || !formData.password.trim()) {
      setError('Please enter both email and password')
      return
    }
    
    setLoading(true)
    
    try {
      const success = await login(formData.email, formData.password)
      
      if (success) {
        navigate('/admin/dashboard')
      }
    } catch (error) {
      console.error(error)
      setError('Login failed. Please check your credentials and try again.')
    } finally {
      setLoading(false)
    }
  }
  
  return (
    <div className={styles.loginPage}>
      <div className={styles.container}>
        <div className={styles.loginCard}>
          <div className={styles.loginHeader}>
            <h1 className={styles.loginTitle}>Admin Login</h1>
            <p className={styles.loginDescription}>
              Sign in to access the admin dashboard and manage complaints.
            </p>
          </div>
          
          <form className={styles.loginForm} onSubmit={handleSubmit}>
            <div className={styles.formGroup}>
              <label htmlFor="email">Email</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter your email"
              />
            </div>
            
            <div className={styles.formGroup}>
              <label htmlFor="password">Password</label>
              <input
                type="password"
                id="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Enter your password"
              />
            </div>
            
            {error && <p className={styles.errorMessage}>{error}</p>}
            
            <button 
              type="submit" 
              className={styles.loginButton}
              disabled={loading}
            >
              {loading ? 'Signing in...' : 'Sign In'}
            </button>
          </form>
          
          <div className={styles.loginHelp}>
            <p className={styles.helpText}>
              For demo purposes, use the following credentials:
            </p>
            <pre className={styles.demoCredentials}>
              Email: admin@example.com<br />
              Password: admin123
            </pre>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AdminLoginPage
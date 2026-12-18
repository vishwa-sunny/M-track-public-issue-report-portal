import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../../contexts/AuthContext'
import styles from './Header.module.css'

function Header() {
  const { isAuthenticated, isAdmin, logout } = useAuth()
  const navigate = useNavigate()
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  
  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen)
  }
  
  const handleLogout = () => {
    logout()
    navigate('/')
  }

  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <div className={styles.logo}>
          <Link to="/">
            <h1>Mtrack</h1>
          </Link>
        </div>
        
        <button 
          className={styles.menuToggle} 
          onClick={toggleMenu}
          aria-label="Toggle menu"
        >
          <span className={styles.bar}></span>
          <span className={styles.bar}></span>
          <span className={styles.bar}></span>
        </button>
        
        <nav className={`${styles.nav} ${isMenuOpen ? styles.active : ''}`}>
          <ul className={styles.navList}>
            <li>
              <Link to="/" onClick={() => setIsMenuOpen(false)}>Home</Link>
            </li>
            
            {!isAdmin && (
              <>
                <li>
                  <Link to="/submit" onClick={() => setIsMenuOpen(false)}>
                    Report Issue
                  </Link>
                </li>
                <li>
                  <Link to="/track" onClick={() => setIsMenuOpen(false)}>
                    Track Complaint
                  </Link>
                </li>
              </>
            )}
            
            {isAdmin && (
              <li>
                <Link to="/admin/dashboard" onClick={() => setIsMenuOpen(false)}>
                  Dashboard
                </Link>
              </li>
            )}
            
            {isAuthenticated ? (
              <li>
                <button 
                  className={styles.logoutButton}
                  onClick={() => {
                    handleLogout()
                    setIsMenuOpen(false)
                  }}
                >
                  Logout
                </button>
              </li>
            ) : (
              <li>
                <Link 
                  to="/admin/login" 
                  className={styles.loginButton}
                  onClick={() => setIsMenuOpen(false)}
                >
                  Admin Login
                </Link>
              </li>
            )}
          </ul>
        </nav>
      </div>
    </header>
  )
}

export default Header
import { useState, useEffect } from 'react'
import PropTypes from 'prop-types'
import { Routes, Route, Navigate } from 'react-router-dom'
import { useAuth } from './contexts/AuthContext'
import Header from './components/layout/Header'
import Footer from './components/layout/Footer'
import HomePage from './pages/HomePage'
import SubmitComplaintPage from './pages/SubmitComplaintPage'
import TrackComplaintPage from './pages/TrackComplaintPage'
import AdminLoginPage from './pages/AdminLoginPage'
import AdminDashboardPage from './pages/AdminDashboardPage'
import AdminComplaintDetailsPage from './pages/AdminComplaintDetailsPage'
import NotFoundPage from './pages/NotFoundPage'
import LoadingSpinner from './components/ui/LoadingSpinner'

function App() {
  const { isAuthenticated, isAdmin, loading } = useAuth()
  const [isAppReady, setIsAppReady] = useState(false)
  
  useEffect(() => {
    // Simulate initial app loading
    const timer = setTimeout(() => {
      setIsAppReady(true)
    }, 1000)
    
    return () => clearTimeout(timer)
  }, [])

  if (!isAppReady || loading) {
    return <LoadingSpinner fullScreen />
  }

  // Protected route component for admin routes
  const AdminRoute = ({ children }) => {
    if (!isAuthenticated || !isAdmin) {
      return <Navigate to="/admin/login" replace />
    }
    return children
  }

  AdminRoute.propTypes = {
    children: PropTypes.node.isRequired
  }

  return (
    <div className="app">
      <Header />
      <main className="main-content">
        <Routes>
          {/* Public routes */}
          <Route path="/" element={<HomePage />} />
          <Route path="/submit" element={<SubmitComplaintPage />} />
          <Route path="/track" element={<TrackComplaintPage />} />
          <Route path="/admin/login" element={<AdminLoginPage />} />
          
          {/* Protected admin routes */}
          <Route 
            path="/admin/dashboard" 
            element={
              <AdminRoute>
                <AdminDashboardPage />
              </AdminRoute>
            } 
          />
          <Route 
            path="/admin/complaints/:id" 
            element={
              <AdminRoute>
                <AdminComplaintDetailsPage />
              </AdminRoute>
            } 
          />
          
          {/* 404 route */}
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}

export default App
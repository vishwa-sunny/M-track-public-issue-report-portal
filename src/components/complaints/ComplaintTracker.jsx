import { useState } from 'react'
import { format } from 'date-fns'
import { toast } from 'react-toastify'
import { api } from '../../api/mockApi'
import Map from '../ui/Map'
import styles from './ComplaintTracker.module.css'

function ComplaintTracker() {
  const [formData, setFormData] = useState({
    id: '',
    email: ''
  })
  const [complaint, setComplaint] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  
  // Handle form input changes
  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
    
    // Clear error when user types
    if (error) {
      setError(null)
    }
  }
  
  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault()
    
    // Validate form
    if (!formData.id.trim() || !formData.email.trim()) {
      setError('Please enter both complaint ID and email address')
      return
    }
    
    setLoading(true)
    setError(null)
    
    try {
      const result = await api.trackComplaint(formData.id, formData.email)
      setComplaint(result)
    } catch (error) {
      setError('Complaint not found or email does not match. Please check your details and try again.')
      toast.error('Unable to find complaint')
    } finally {
      setLoading(false)
    }
  }
  
  // Get status badge class
  const getBadgeClass = (status) => {
    switch (status) {
      case 'pending': return styles.pendingBadge
      case 'accepted': return styles.acceptedBadge
      case 'completed': return styles.completedBadge
      default: return styles.pendingBadge
    }
  }
  
  // Format date
  const formatDate = (dateString) => {
    try {
      return format(new Date(dateString), 'MMM d, yyyy h:mm a')
    } catch (error) {
      return 'Invalid date'
    }
  }
  
  // Reset tracker to search again
  const resetTracker = () => {
    setComplaint(null)
    setError(null)
  }
  
  return (
    <div className={styles.tracker}>
      {!complaint ? (
        <div className={styles.trackerForm}>
          <h2 className={styles.trackerTitle}>Track Your Complaint</h2>
          <p className={styles.trackerDescription}>
            Enter your complaint ID and the email address you used when submitting your complaint.
          </p>
          
          <form onSubmit={handleSubmit}>
            <div className={styles.formGroup}>
              <label htmlFor="id">Complaint ID</label>
              <input
                type="text"
                id="id"
                name="id"
                value={formData.id}
                onChange={handleChange}
                placeholder="Enter your complaint ID"
                className={error ? styles.errorInput : ''}
              />
            </div>
            
            <div className={styles.formGroup}>
              <label htmlFor="email">Email Address</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter your email"
                className={error ? styles.errorInput : ''}
              />
            </div>
            
            {error && <p className={styles.errorMessage}>{error}</p>}
            
            <button 
              type="submit" 
              className={styles.trackButton}
              disabled={loading}
            >
              {loading ? 'Searching...' : 'Track Complaint'}
            </button>
          </form>
        </div>
      ) : (
        <div className={styles.complaintResult}>
          <div className={styles.resultHeader}>
            <h2 className={styles.resultTitle}>{complaint.title}</h2>
            <span className={`${styles.badge} ${getBadgeClass(complaint.status)}`}>
              {complaint.status}
            </span>
          </div>
          
          <div className={styles.resultMeta}>
            <div className={styles.metaItem}>
              <span className={styles.metaLabel}>Complaint ID:</span>
              <span className={styles.metaValue}>#{complaint.id}</span>
            </div>
            
            <div className={styles.metaItem}>
              <span className={styles.metaLabel}>Category:</span>
              <span className={styles.metaValue}>{complaint.category}</span>
            </div>
            
            <div className={styles.metaItem}>
              <span className={styles.metaLabel}>Submitted On:</span>
              <span className={styles.metaValue}>{formatDate(complaint.submittedAt)}</span>
            </div>
            
            <div className={styles.metaItem}>
              <span className={styles.metaLabel}>Last Updated:</span>
              <span className={styles.metaValue}>{formatDate(complaint.updatedAt)}</span>
            </div>
          </div>
          
          <div className={styles.resultContent}>
            <div className={styles.resultSection}>
              <h3 className={styles.sectionTitle}>Description</h3>
              <p className={styles.description}>{complaint.description}</p>
            </div>
            
            <div className={styles.resultSection}>
              <h3 className={styles.sectionTitle}>Location</h3>
              <p className={styles.locationAddress}>{complaint.location.address}</p>
              
              <div className={styles.mapContainer}>
                <Map location={complaint.location.coordinates} readOnly={true} />
              </div>
            </div>
            
            {complaint.images && complaint.images.length > 0 && (
              <div className={styles.resultSection}>
                <h3 className={styles.sectionTitle}>Uploaded Images</h3>
                <div className={styles.imagesGrid}>
                  {complaint.images.map((image, index) => (
                    <div key={index} className={styles.imageContainer}>
                      <img src={image} alt={`Complaint image ${index + 1}`} />
                    </div>
                  ))}
                </div>
              </div>
            )}
            
            <div className={styles.statusInfo}>
              <h3 className={styles.sectionTitle}>Status Information</h3>
              
              <div className={styles.statusDetails}>
                {complaint.status === 'pending' && (
                  <div className={styles.statusMessage}>
                    <p>Your complaint is currently under review. We're working to address your issue as soon as possible.</p>
                  </div>
                )}
                
                {complaint.status === 'accepted' && (
                  <div className={styles.statusMessage}>
                    <p>Good news! Your complaint has been accepted and is currently being addressed by our team.</p>
                  </div>
                )}
                
                {complaint.status === 'completed' && (
                  <div className={styles.statusMessage}>
                    <p>Your issue has been resolved. Thank you for your patience and for helping improve our community!</p>
                  </div>
                )}
              </div>
            </div>
          </div>
          
          <div className={styles.resultActions}>
            <button 
              className={styles.backButton}
              onClick={resetTracker}
            >
              Track Another Complaint
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

export default ComplaintTracker
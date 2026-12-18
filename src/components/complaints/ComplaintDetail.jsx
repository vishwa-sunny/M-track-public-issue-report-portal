import { useState } from 'react'
import PropTypes from 'prop-types'
import { format } from 'date-fns'
import { toast } from 'react-toastify'
import { api } from '../../api/mockApi'
import Map from '../ui/Map'
import styles from './ComplaintDetail.module.css'

function ComplaintDetail({ complaint, onStatusUpdate }) {
  const [updatingStatus, setUpdatingStatus] = useState(false)
  
  // Format date to be more readable
  const formatDate = (dateString) => {
    try {
      return format(new Date(dateString), 'MMM d, yyyy h:mm a')
    } catch (error) {
      return 'Invalid date'
    }
  }
  
  // Get badge class based on status
  const getBadgeClass = (status) => {
    switch (status) {
      case 'pending': return styles.pendingBadge
      case 'accepted': return styles.acceptedBadge
      case 'completed': return styles.completedBadge
      default: return styles.pendingBadge
    }
  }
  
  // Handle status update
  const handleStatusUpdate = async (newStatus) => {
    if (newStatus === complaint.status) return
    
    setUpdatingStatus(true)
    
    try {
      const updatedComplaint = await api.updateComplaintStatus(complaint.id, newStatus)
      toast.success(`Complaint status updated to ${newStatus}`)
      
      // Call the onStatusUpdate callback if provided
      if (onStatusUpdate) {
        onStatusUpdate(updatedComplaint)
      }
    } catch (error) {
      toast.error('Failed to update complaint status')
    } finally {
      setUpdatingStatus(false)
    }
  }
  
  return (
    <div className={styles.complaintDetail}>
      <div className={styles.complaintHeader}>
        <h2 className={styles.complaintTitle}>{complaint.title}</h2>
        
        <div className={styles.statusSection}>
          <div className={styles.currentStatus}>
            <span className={styles.statusLabel}>Current Status:</span>
            <span className={`${styles.badge} ${getBadgeClass(complaint.status)}`}>
              {complaint.status}
            </span>
          </div>
          
          <div className={styles.statusActions}>
            <button
              className={`${styles.statusButton} ${styles.acceptButton} ${complaint.status === 'accepted' ? styles.active : ''}`}
              onClick={() => handleStatusUpdate('accepted')}
              disabled={updatingStatus || complaint.status === 'accepted'}
            >
              Accept Request
            </button>
            
            <button
              className={`${styles.statusButton} ${styles.pendingButton} ${complaint.status === 'pending' ? styles.active : ''}`}
              onClick={() => handleStatusUpdate('pending')}
              disabled={updatingStatus || complaint.status === 'pending'}
            >
              Mark as Pending
            </button>
            
            <button
              className={`${styles.statusButton} ${styles.completedButton} ${complaint.status === 'completed' ? styles.active : ''}`}
              onClick={() => handleStatusUpdate('completed')}
              disabled={updatingStatus || complaint.status === 'completed'}
            >
              Mark as Completed
            </button>
          </div>
        </div>
      </div>
      
      <div className={styles.complaintMeta}>
        <div className={styles.metaItem}>
          <span className={styles.metaLabel}>Complaint ID:</span>
          <span className={styles.metaValue}>#{complaint.id}</span>
        </div>
        
        <div className={styles.metaItem}>
          <span className={styles.metaLabel}>Category:</span>
          <span className={styles.metaValue}>{complaint.category}</span>
        </div>
        
        <div className={styles.metaItem}>
          <span className={styles.metaLabel}>Submitted:</span>
          <span className={styles.metaValue}>{formatDate(complaint.submittedAt)}</span>
        </div>
        
        <div className={styles.metaItem}>
          <span className={styles.metaLabel}>Last Updated:</span>
          <span className={styles.metaValue}>{formatDate(complaint.updatedAt)}</span>
        </div>
      </div>
      
      <div className={styles.complaintContent}>
        <div className={styles.complaintSection}>
          <h3 className={styles.sectionTitle}>Description</h3>
          <p className={styles.description}>{complaint.description}</p>
        </div>
        
        <div className={styles.complaintSection}>
          <h3 className={styles.sectionTitle}>Location</h3>
          <p className={styles.locationAddress}>{complaint.location.address}</p>
          
          <div className={styles.mapContainer}>
            <Map location={complaint.location.coordinates} readOnly={true} />
          </div>
        </div>
        
        {complaint.images && complaint.images.length > 0 && (
          <div className={styles.complaintSection}>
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
        
        <div className={styles.complaintSection}>
          <h3 className={styles.sectionTitle}>Reporter Information</h3>
          <div className={styles.reporterInfo}>
            <div className={styles.reporterItem}>
              <span className={styles.reporterLabel}>Name:</span>
              <span className={styles.reporterValue}>{complaint.submittedBy.name}</span>
            </div>
            
            <div className={styles.reporterItem}>
              <span className={styles.reporterLabel}>Email:</span>
              <span className={styles.reporterValue}>{complaint.submittedBy.email}</span>
            </div>
            
            <div className={styles.reporterItem}>
              <span className={styles.reporterLabel}>Phone:</span>
              <span className={styles.reporterValue}>{complaint.submittedBy.phone}</span>
            </div>
          </div>
        </div>
      </div>
      
      <div className={styles.complaintActions}>
        <button className={styles.backButton} onClick={() => window.history.back()}>
          Back to List
        </button>
      </div>
    </div>
  )
}

ComplaintDetail.propTypes = {
  complaint: PropTypes.shape({
    id: PropTypes.string,
    title: PropTypes.string,
    description: PropTypes.string,
    category: PropTypes.string,
    status: PropTypes.string,
    location: PropTypes.shape({
      address: PropTypes.string,
      coordinates: PropTypes.shape({
        lat: PropTypes.number,
        lng: PropTypes.number
      })
    }),
    images: PropTypes.arrayOf(PropTypes.string),
    submittedBy: PropTypes.shape({
      name: PropTypes.string,
      email: PropTypes.string,
      phone: PropTypes.string
    }),
    submittedAt: PropTypes.string,
    updatedAt: PropTypes.string
  }).isRequired,
  onStatusUpdate: PropTypes.func
}

export default ComplaintDetail
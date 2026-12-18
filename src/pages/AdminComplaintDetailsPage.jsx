import { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { toast } from 'react-toastify'
import { api } from '../api/mockApi'
import ComplaintDetail from '../components/complaints/ComplaintDetail'
import LoadingSpinner from '../components/ui/LoadingSpinner'
import styles from './AdminComplaintDetailsPage.module.css'

function AdminComplaintDetailsPage() {
  const { id } = useParams()
  const [complaint, setComplaint] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  
  // Fetch complaint details
  useEffect(() => {
    const fetchComplaint = async () => {
      try {
        const data = await api.getComplaintById(id)
        setComplaint(data)
      } catch (error) {
        setError('Failed to load complaint details')
        toast.error('Failed to load complaint details')
      } finally {
        setLoading(false)
      }
    }
    
    fetchComplaint()
  }, [id])
  
  // Handle complaint status update
  const handleStatusUpdate = (updatedComplaint) => {
    setComplaint(updatedComplaint)
  }
  
  if (loading) {
    return <LoadingSpinner fullScreen />
  }
  
  if (error || !complaint) {
    return (
      <div className={styles.errorPage}>
        <div className={styles.container}>
          <h2 className={styles.errorTitle}>Error</h2>
          <p className={styles.errorMessage}>{error || 'Complaint not found'}</p>
          <button 
            onClick={() => window.history.back()}
            className={styles.backButton}
          >
            Go Back
          </button>
        </div>
      </div>
    )
  }
  
  return (
    <div className={styles.detailsPage}>
      <div className={styles.container}>
        <div className={styles.pageHeader}>
          <h1 className={styles.pageTitle}>Complaint Details</h1>
        </div>
        
        <ComplaintDetail
          complaint={complaint}
          onStatusUpdate={handleStatusUpdate}
        />
      </div>
    </div>
  )
}

export default AdminComplaintDetailsPage
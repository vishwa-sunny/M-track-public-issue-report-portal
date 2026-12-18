import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import ComplaintForm from '../components/complaints/ComplaintForm'
import styles from './SubmitComplaintPage.module.css'

function SubmitComplaintPage() {
  const navigate = useNavigate()
  const [submitted, setSubmitted] = useState(false)
  const [complaintId, setComplaintId] = useState(null)
  const [userEmail, setUserEmail] = useState('')
  
  const handleSuccess = (complaint) => {
    setComplaintId(complaint.id)
    setUserEmail(complaint.submittedBy.email)
    setSubmitted(true)
    
    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }
  
  const handleTrackClick = () => {
    navigate('/track')
  }
  
  const handleNewComplaint = () => {
    setSubmitted(false)
    setComplaintId(null)
    setUserEmail('')
    
    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }
  
  return (
    <div className={styles.submitPage}>
      <div className={styles.container}>
        {!submitted ? (
          <>
            <div className={styles.pageHeader}>
              <h1 className={styles.pageTitle}>Report an Issue</h1>
              <p className={styles.pageDescription}>
                Fill out the form below to report an infrastructure or public service issue. 
                Your report will be sent to the appropriate department for review.
              </p>
            </div>
            
            <ComplaintForm onSuccess={handleSuccess} />
          </>
        ) : (
          <div className={styles.successMessage}>
            <div className={styles.successIcon}>✓</div>
            <h2 className={styles.successTitle}>Report Submitted Successfully!</h2>
            <p className={styles.successText}>
              Thank you for your report. Your complaint has been submitted and will be reviewed by our team.
            </p>
            
            <div className={styles.complaintInfoBox}>
              <div className={styles.infoItem}>
                <span className={styles.infoLabel}>Complaint ID:</span>
                <span className={styles.infoValue}>#{complaintId}</span>
              </div>
              <div className={styles.infoItem}>
                <span className={styles.infoLabel}>Status:</span>
                <span className={`${styles.statusBadge} ${styles.pendingBadge}`}>
                  Pending
                </span>
              </div>
              <p className={styles.infoText}>
                Please save your Complaint ID for future reference. You can track the status of your 
                complaint at any time using this ID and your email address.
              </p>
            </div>
            
            <div className={styles.successActions}>
              <button onClick={handleTrackClick} className={styles.trackButton}>
                Track Your Complaint
              </button>
              <button onClick={handleNewComplaint} className={styles.newButton}>
                Submit Another Complaint
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default SubmitComplaintPage
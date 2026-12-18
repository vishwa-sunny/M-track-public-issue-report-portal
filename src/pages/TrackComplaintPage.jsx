import ComplaintTracker from '../components/complaints/ComplaintTracker'
import styles from './TrackComplaintPage.module.css'

function TrackComplaintPage() {
  return (
    <div className={styles.trackPage}>
      <div className={styles.container}>
        <div className={styles.pageHeader}>
          <h1 className={styles.pageTitle}>Track Your Complaint</h1>
          <p className={styles.pageDescription}>
            Check the status of your complaint by entering your complaint ID and email address.
          </p>
        </div>
        
        <ComplaintTracker />
      </div>
    </div>
  )
}

export default TrackComplaintPage
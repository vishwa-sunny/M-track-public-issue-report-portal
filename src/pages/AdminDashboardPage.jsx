import { useState, useEffect } from 'react'
import { toast } from 'react-toastify'
import { api } from '../api/mockApi'
import ComplaintList from '../components/complaints/ComplaintList'
import LoadingSpinner from '../components/ui/LoadingSpinner'
import styles from './AdminDashboardPage.module.css'

function AdminDashboardPage() {
  const [complaints, setComplaints] = useState([])
  const [loading, setLoading] = useState(true)
  
  // Fetch all complaints
  useEffect(() => {
    const fetchComplaints = async () => {
      try {
        const data = await api.getComplaints()
        setComplaints(data)
      } catch (error) {
        console.error(error)
        toast.error('Failed to load complaints')
      } finally {
        setLoading(false)
      }
    }
    
    fetchComplaints()
  }, [])
  
  // Calculate counts
  const totalComplaints = complaints.length
  const pendingComplaints = complaints.filter(c => c.status === 'pending').length
  const acceptedComplaints = complaints.filter(c => c.status === 'accepted').length
  const completedComplaints = complaints.filter(c => c.status === 'completed').length
  
  if (loading) {
    return <LoadingSpinner fullScreen />
  }
  
  return (
    <div className={styles.dashboardPage}>
      <div className={styles.container}>
        <div className={styles.dashboardHeader}>
          <h1 className={styles.dashboardTitle}>Admin Dashboard</h1>
          <p className={styles.dashboardSubtitle}>
            Manage and respond to citizen complaints
          </p>
        </div>
        
        <div className={styles.statsCards}>
          <div className={styles.statCard}>
            <div className={styles.statValue}>{totalComplaints}</div>
            <div className={styles.statLabel}>Total Complaints</div>
          </div>
          
          <div className={`${styles.statCard} ${styles.pendingCard}`}>
            <div className={styles.statValue}>{pendingComplaints}</div>
            <div className={styles.statLabel}>Pending</div>
          </div>
          
          <div className={`${styles.statCard} ${styles.acceptedCard}`}>
            <div className={styles.statValue}>{acceptedComplaints}</div>
            <div className={styles.statLabel}>Accepted</div>
          </div>
          
          <div className={`${styles.statCard} ${styles.completedCard}`}>
            <div className={styles.statValue}>{completedComplaints}</div>
            <div className={styles.statLabel}>Completed</div>
          </div>
        </div>
        
        <div className={styles.complaintListSection}>
          <h2 className={styles.sectionTitle}>Complaint Management</h2>
          <ComplaintList complaints={complaints} loading={loading} />
        </div>
      </div>
    </div>
  )
}

export default AdminDashboardPage
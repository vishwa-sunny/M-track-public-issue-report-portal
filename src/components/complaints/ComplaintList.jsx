import { useState } from 'react'
import PropTypes from 'prop-types'
import { format } from 'date-fns'
import { Link } from 'react-router-dom'
import styles from './ComplaintList.module.css'

function ComplaintList({ complaints, loading }) {
  const [filter, setFilter] = useState('all')
  const [searchTerm, setSearchTerm] = useState('')
  
  // Filter complaints based on status and search term
  const filteredComplaints = complaints.filter(complaint => {
    const matchesFilter = filter === 'all' || complaint.status === filter
    const matchesSearch = 
      complaint.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      complaint.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      complaint.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
      complaint.location.address.toLowerCase().includes(searchTerm.toLowerCase()) ||
      complaint.submittedBy.name.toLowerCase().includes(searchTerm.toLowerCase())
    
    return matchesFilter && matchesSearch
  })
  
  // Generate appropriate badge class based on status
  const getBadgeClass = (status) => {
    switch (status) {
      case 'pending': return styles.pendingBadge
      case 'accepted': return styles.acceptedBadge
      case 'completed': return styles.completedBadge
      default: return styles.pendingBadge
    }
  }
  
  // Format date to be more readable
  const formatDate = (dateString) => {
    try {
      return format(new Date(dateString), 'MMM d, yyyy')
    } catch (error) {
      return 'Invalid date'
    }
  }
  
  if (loading) {
    return (
      <div className={styles.complaintListLoading}>
        <p>Loading complaints...</p>
      </div>
    )
  }
  
  return (
    <div className={styles.complaintList}>
      <div className={styles.listHeader}>
        <div className={styles.filterControls}>
          <button 
            className={`${styles.filterButton} ${filter === 'all' ? styles.active : ''}`}
            onClick={() => setFilter('all')}
          >
            All
          </button>
          <button 
            className={`${styles.filterButton} ${filter === 'pending' ? styles.active : ''}`}
            onClick={() => setFilter('pending')}
          >
            Pending
          </button>
          <button 
            className={`${styles.filterButton} ${filter === 'accepted' ? styles.active : ''}`}
            onClick={() => setFilter('accepted')}
          >
            Accepted
          </button>
          <button 
            className={`${styles.filterButton} ${filter === 'completed' ? styles.active : ''}`}
            onClick={() => setFilter('completed')}
          >
            Completed
          </button>
        </div>
        
        <div className={styles.searchBar}>
          <input
            type="text"
            placeholder="Search complaints..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>
      
      {filteredComplaints.length === 0 ? (
        <div className={styles.noComplaints}>
          <p>No complaints found matching your criteria</p>
        </div>
      ) : (
        <div className={styles.complaintItems}>
          {filteredComplaints.map(complaint => (
            <Link 
              key={complaint.id} 
              to={`/admin/complaints/${complaint.id}`}
              className={styles.complaintItem}
            >
              <div className={styles.complaintMeta}>
                <span className={`${styles.badge} ${getBadgeClass(complaint.status)}`}>
                  {complaint.status}
                </span>
                <span className={styles.complaintDate}>
                  {formatDate(complaint.submittedAt)}
                </span>
              </div>
              
              <h3 className={styles.complaintTitle}>{complaint.title}</h3>
              
              <div className={styles.complaintDetails}>
                <div className={styles.detailGroup}>
                  <span className={styles.detailLabel}>Category:</span>
                  <span className={styles.detailValue}>{complaint.category}</span>
                </div>
                
                <div className={styles.detailGroup}>
                  <span className={styles.detailLabel}>Location:</span>
                  <span className={styles.detailValue}>{complaint.location.address}</span>
                </div>
                
                <div className={styles.detailGroup}>
                  <span className={styles.detailLabel}>Reported by:</span>
                  <span className={styles.detailValue}>{complaint.submittedBy.name}</span>
                </div>
              </div>
              
              <div className={styles.complaintPreview}>
                <p>
                  {complaint.description.length > 120 
                    ? `${complaint.description.substring(0, 120)}...` 
                    : complaint.description}
                </p>
              </div>
              
              {complaint.images && complaint.images.length > 0 && (
                <div className={styles.complaintImageIndicator}>
                  <span>{complaint.images.length} {complaint.images.length === 1 ? 'image' : 'images'} attached</span>
                </div>
              )}
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}

ComplaintList.propTypes = {
  complaints: PropTypes.arrayOf(PropTypes.shape({
    id: PropTypes.string,
    title: PropTypes.string,
    description: PropTypes.string,
    category: PropTypes.string,
    location: PropTypes.shape({ address: PropTypes.string }),
    submittedBy: PropTypes.shape({ name: PropTypes.string }),
    status: PropTypes.string,
    images: PropTypes.arrayOf(PropTypes.string)
  })).isRequired,
  loading: PropTypes.bool
}

export default ComplaintList
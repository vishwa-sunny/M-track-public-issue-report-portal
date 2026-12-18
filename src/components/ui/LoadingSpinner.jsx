import PropTypes from 'prop-types'
import { ClipLoader } from 'react-spinners'
import styles from './LoadingSpinner.module.css'

function LoadingSpinner({ size = 50, color = '#6E8894', fullScreen = false }) {
  if (fullScreen) {
    return (
      <div className={styles.fullScreenLoader}>
        <ClipLoader color={color} size={size} />
        <p className={styles.loadingText}>Loading...</p>
      </div>
    )
  }
  
  return (
    <div className={styles.loader}>
      <ClipLoader color={color} size={size} />
    </div>
  )
}

LoadingSpinner.propTypes = {
  size: PropTypes.number,
  color: PropTypes.string,
  fullScreen: PropTypes.bool
}

export default LoadingSpinner
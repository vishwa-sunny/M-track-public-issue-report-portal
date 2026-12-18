import { Link } from 'react-router-dom'
import { useState, useEffect } from 'react'
import { api } from '../api/mockApi'
import { toast } from 'react-toastify'
import styles from './HomePage.module.css'

function HomePage() {
  const [categories, setCategories] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const data = await api.getCategories()
        setCategories(data)
      } catch (error) {
        console.error('Failed to load categories:', error)
        toast.error('Failed to load categories. Please try again later.')
      } finally {
        setLoading(false)
      }
    }

    fetchCategories()
  }, [])

  return (
    <div className={styles.homePage}>
      <section className={styles.heroSection}>
        <div className={styles.container}>
          <div className={styles.heroContent}>
            <h1 className={styles.heroTitle}>
              Report & Track <span>Public Infrastructure Issues</span>
            </h1>
            <p className={styles.heroDescription}>
              A simple, efficient way to report problems in your community and track their resolution. Help make your city better, one report at a time.
            </p>
            <div className={styles.heroButtons}>
              <Link to="/submit" className={styles.primaryButton}>
                Report an Issue
              </Link>
              <Link to="/track" className={styles.secondaryButton}>
                Track Your Complaint
              </Link>
            </div>
          </div>
          <div className={styles.heroImage}>
            <img 
              src="https://images.pexels.com/photos/2219024/pexels-photo-2219024.jpeg" 
              alt="City maintenance worker fixing infrastructure"
              className={styles.heroImg}
            />
          </div>
        </div>
      </section>
      
      <section className={styles.categorySection}>
        <div className={styles.container}>
          <h2 className={styles.sectionTitle}>Report Issues In These Categories</h2>
          
          <div className={styles.categories}>
            {loading ? (
              <div className={styles.loadingCategories}>Loading categories...</div>
            ) : categories.length > 0 ? (
              categories.map((category) => (
                <Link 
                  key={category} 
                  to={`/submit?category=${encodeURIComponent(category)}`} 
                  className={styles.categoryCard}
                >
                  <img 
                    src={getCategoryImage(category)} 
                    alt={category}
                    className={styles.categoryImage}
                  />
                  <div className={styles.categoryOverlay}>
                    <h3 className={styles.categoryTitle}>{category}</h3>
                  </div>
                </Link>
              ))
            ) : (
              <div className={styles.noCategories}>
                No categories available at the moment.
              </div>
            )}
          </div>
        </div>
      </section>
      
      <section className={styles.featuresSection}>
        <div className={styles.container}>
          <h2 className={styles.sectionTitle}>How It Works</h2>
          
          <div className={styles.features}>
            <div className={styles.featureCard}>
              <div className={styles.featureIcon}>1</div>
              <h3 className={styles.featureTitle}>Report an Issue</h3>
              <p className={styles.featureDescription}>
                Submit details about the problem, upload photos, and pin the exact location on the map.
              </p>
            </div>
            
            <div className={styles.featureCard}>
              <div className={styles.featureIcon}>2</div>
              <h3 className={styles.featureTitle}>Track Progress</h3>
              <p className={styles.featureDescription}>
                Check the status of your complaint using your unique complaint ID and email address.
              </p>
            </div>
            
            <div className={styles.featureCard}>
              <div className={styles.featureIcon}>3</div>
              <h3 className={styles.featureTitle}>Get Updates</h3>
              <p className={styles.featureDescription}>
                Receive notifications as your complaint is processed, accepted, and resolved.
              </p>
            </div>
            
            <div className={styles.featureCard}>
              <div className={styles.featureIcon}>4</div>
              <h3 className={styles.featureTitle}>Problem Solved</h3>
              <p className={styles.featureDescription}>
                Local authorities address the issue and mark it as resolved once fixed.
              </p>
            </div>
          </div>
        </div>
      </section>
      
      <section className={styles.statsSection}>
        <div className={styles.container}>
          <div className={styles.stats}>
            <div className={styles.statItem}>
              <h3 className={styles.statNumber}>1,200+</h3>
              <p className={styles.statLabel}>Issues Reported</p>
            </div>
            
            <div className={styles.statItem}>
              <h3 className={styles.statNumber}>85%</h3>
              <p className={styles.statLabel}>Resolution Rate</p>
            </div>
            
            <div className={styles.statItem}>
              <h3 className={styles.statNumber}>48hrs</h3>
              <p className={styles.statLabel}>Average Response Time</p>
            </div>
            
            <div className={styles.statItem}>
              <h3 className={styles.statNumber}>5,000+</h3>
              <p className={styles.statLabel}>Citizens Served</p>
            </div>
          </div>
        </div>
      </section>
      
      <section className={styles.ctaSection}>
        <div className={styles.container}>
          <div className={styles.ctaContent}>
            <h2 className={styles.ctaTitle}>Ready to Report an Issue?</h2>
            <p className={styles.ctaDescription}>
              Help improve your community by reporting infrastructure problems.
              It only takes a few minutes!
            </p>
            <Link to="/submit" className={styles.ctaButton}>
              Report Now
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

// Helper function to get category images
function getCategoryImage(category) {
  const images = {
    'Roads': 'https://www.deccanchronicle.com/h-upload/2024/08/08/1829697-road.webp',
    'Water': 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRKavaBYGLS5LS9Ti42t9Ke6m1aK6kDlNpzsA&s',
    'Electricity': 'https://www.heathelectricalservices.com/wp-content/uploads/2022/02/high-voltage-power-cord-1.jpg',
    'Street Lighting': 'https://www.sce.com/sites/default/files/2019-01/picture%201.png',
    'Public Transport': 'https://static.theprint.in/wp-content/uploads/2024/06/buses-in-india--696x392.jpg?dpr=1.0&q=70&compress=true&quality=80&w=800',
    'Sanitation': 'https://images.pexels.com/photos/4239146/pexels-photo-4239146.jpeg',
    'Public Health': 'https://images.pexels.com/photos/3938022/pexels-photo-3938022.jpeg',
    'Parks & Recreation': 'https://images.pexels.com/photos/1152359/pexels-photo-1152359.jpeg',
    'Sidewalks': 'https://images.pexels.com/photos/5793977/pexels-photo-5793977.jpeg',
    'Traffic Signals': 'https://images.pexels.com/photos/1162251/pexels-photo-1162251.jpeg',
    'Noise Pollution': 'https://images.pexels.com/photos/144429/pexels-photo-144429.jpeg',
    'Illegal Dumping': 'https://images.pexels.com/photos/2768961/pexels-photo-2768961.jpeg',
    'Tree Maintenance': 'https://images.pexels.com/photos/589840/pexels-photo-589840.jpeg',
    'Graffiti': 'https://images.pexels.com/photos/1647121/pexels-photo-1647121.jpeg',
    'Pest Control': 'https://images.pexels.com/photos/8480059/pexels-photo-8480059.jpeg',
    'Building Safety': 'https://images.pexels.com/photos/2219024/pexels-photo-2219024.jpeg',
    'Playground Equipment': 'https://images.pexels.com/photos/2005992/pexels-photo-2005992.jpeg',
    'Parking Issues': 'https://images.pexels.com/photos/753864/pexels-photo-753864.jpeg',
    'Storm Drains': 'https://images.pexels.com/photos/5746254/pexels-photo-5746254.jpeg',
    'Street Signs': 'https://images.pexels.com/photos/1178448/pexels-photo-1178448.jpeg',
    'Bus Shelters': 'https://images.pexels.com/photos/2901209/pexels-photo-2901209.jpeg',
    'Public Restrooms': 'https://images.pexels.com/photos/6446709/pexels-photo-6446709.jpeg',
    'Beach & Waterfront': 'https://images.pexels.com/photos/1705254/pexels-photo-1705254.jpeg',
    'Other': 'https://images.pexels.com/photos/3184423/pexels-photo-3184423.jpeg'
  }
  
  return images[category] || images['Other']
}

export default HomePage
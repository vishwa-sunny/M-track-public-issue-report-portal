import { useState, useEffect } from 'react'
import PropTypes from 'prop-types'
import { useSearchParams } from 'react-router-dom'
import { toast } from 'react-toastify'
import { api } from '../../api/mockApi'
import { analyzeComplaintImages } from '../../api/aiPhotoAnalyzer'
import Map from '../ui/Map'
import styles from './ComplaintForm.module.css'

function ComplaintForm({ onSuccess }) {
  const [searchParams] = useSearchParams()
  const [categories, setCategories] = useState([])
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: searchParams.get('category') || '',
    location: {
      address: '',
      coordinates: null
    },
    images: [],
    submittedBy: {
      name: '',
      email: '',
      phone: ''
    }
  })
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)
  const [loadingCategories, setLoadingCategories] = useState(true)
  
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const categoriesData = await api.getCategories()
        setCategories(categoriesData)
      } catch (error) {
        console.error('Failed to load categories:', error)
      } finally {
        setLoadingCategories(false)
      }
    }
    
    fetchCategories()
  }, [])
  
  const handleChange = (e) => {
    const { name, value } = e.target
    
    if (name === 'submittedBy.phone') {
      const cleaned = value.replace(/\D/g, '')
      if (cleaned.length <= 10) {
        setFormData(prev => ({
          ...prev,
          submittedBy: {
            ...prev.submittedBy,
            phone: cleaned
          }
        }))
      }
      return
    }
    
    if (name.includes('.')) {
      const [parent, child] = name.split('.')
      setFormData(prev => ({
        ...prev,
        [parent]: {
          ...prev[parent],
          [child]: value
        }
      }))
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: value
      }))
    }
    
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }))
    }
  }
  
  const handleLocationSelect = (coordinates) => {
    setFormData(prev => ({
      ...prev,
      location: {
        ...prev.location,
        coordinates
      }
    }))
    
    if (errors['location.coordinates']) {
      setErrors(prev => ({
        ...prev,
        'location.coordinates': ''
      }))
    }
  }
  
  const handleImageUpload = async (e) => {
    const files = Array.from(e.target.files)
    setLoading(true)
    
    try {
      const uploadPromises = files.map(file => api.uploadImage(file))
      const imageUrls = await Promise.all(uploadPromises)
      
      setFormData(prev => ({
        ...prev,
        images: [...prev.images, ...imageUrls]
      }))
      
      if (errors.images) {
        setErrors(prev => ({
          ...prev,
          images: ''
        }))
      }
    } catch (error) {
      console.error(error)
      toast.error('Failed to upload images. Please try again.')
    } finally {
      setLoading(false)
    }
  }
  
  const handleRemoveImage = (index) => {
    setFormData(prev => ({
      ...prev,
      images: prev.images.filter((_, i) => i !== index)
    }))
  }
  
  const validateForm = () => {
    const newErrors = {}
    
    if (!formData.title.trim()) newErrors.title = 'Title is required'
    if (!formData.description.trim()) newErrors.description = 'Description is required'
    if (!formData.category) newErrors.category = 'Category is required'
    if (!formData.location.address.trim()) newErrors['location.address'] = 'Address is required'
    if (!formData.location.coordinates) newErrors['location.coordinates'] = 'Please select a location on the map'
    if (!formData.submittedBy.name.trim()) newErrors['submittedBy.name'] = 'Name is required'
    if (!formData.submittedBy.email.trim()) newErrors['submittedBy.email'] = 'Email is required'
    if (!formData.submittedBy.phone.trim()) newErrors['submittedBy.phone'] = 'Phone number is required'
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (formData.submittedBy.email && !emailRegex.test(formData.submittedBy.email)) {
      newErrors['submittedBy.email'] = 'Please enter a valid email address'
    }
    
    const phoneRegex = /^\d{10}$/
    if (formData.submittedBy.phone && !phoneRegex.test(formData.submittedBy.phone)) {
      newErrors['submittedBy.phone'] = 'Please enter a valid 10-digit phone number'
    }
    
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }
  
  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (!validateForm()) {
      toast.error('Please fix the errors in the form')
      return
    }
    
    setLoading(true)
    
    try {
      const aiAnalysisResult = await analyzeComplaintImages(formData.images)
      const payload = {
        ...formData,
        aiAnalysis: aiAnalysisResult,
        riskLevel: aiAnalysisResult.overallRisk,
        intensityLevel: aiAnalysisResult.overallIntensity,
        estimatedResponseTime: aiAnalysisResult.estimatedResponseTime
      }

      const response = await api.submitComplaint(payload)
      toast.success('Complaint submitted successfully!')
      
      setFormData({
        title: '',
        description: '',
        category: '',
        location: {
          address: '',
          coordinates: null
        },
        images: [],
        submittedBy: {
          name: '',
          email: '',
          phone: ''
        }
      })
      
      if (onSuccess) {
        onSuccess(response)
      }
    } catch (error) {
      console.error(error)
      toast.error('Failed to submit complaint. Please try again.')
    } finally {
      setLoading(false)
    }
  }

ComplaintForm.propTypes = {
  onSuccess: PropTypes.func
}
  
  return (
    <form className={styles.complaintForm} onSubmit={handleSubmit}>
      <div className={styles.formSection}>
        <h3 className={styles.sectionTitle}>Complaint Details</h3>
        
        <div className={styles.formGroup}>
          <label htmlFor="title">Title *</label>
          <input
            type="text"
            id="title"
            name="title"
            value={formData.title}
            onChange={handleChange}
            placeholder="Brief description of the issue"
            className={errors.title ? styles.errorInput : ''}
          />
          {errors.title && <p className={styles.errorMessage}>{errors.title}</p>}
        </div>
        
        <div className={styles.formGroup}>
          <label htmlFor="category">Category *</label>
          <select
            id="category"
            name="category"
            value={formData.category}
            onChange={handleChange}
            className={errors.category ? styles.errorInput : ''}
            disabled={loadingCategories}
          >
            <option value="">Select a category</option>
            {categories.map(category => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
          {errors.category && <p className={styles.errorMessage}>{errors.category}</p>}
        </div>
        
        <div className={styles.formGroup}>
          <label htmlFor="description">Description *</label>
          <textarea
            id="description"
            name="description"
            value={formData.description}
            onChange={handleChange}
            rows="4"
            placeholder="Provide detailed information about the issue"
            className={errors.description ? styles.errorInput : ''}
          />
          {errors.description && <p className={styles.errorMessage}>{errors.description}</p>}
        </div>
      </div>
      
      <div className={styles.formSection}>
        <h3 className={styles.sectionTitle}>Location Information</h3>
        
        <div className={styles.formGroup}>
          <label htmlFor="address">Address *</label>
          <input
            type="text"
            id="address"
            name="location.address"
            value={formData.location.address}
            onChange={handleChange}
            placeholder="Street address, landmarks, etc."
            className={errors['location.address'] ? styles.errorInput : ''}
          />
          {errors['location.address'] && (
            <p className={styles.errorMessage}>{errors['location.address']}</p>
          )}
        </div>
        
        <div className={styles.formGroup}>
          <label>Pin Location on Map *</label>
          <Map 
            location={formData.location.coordinates}
            onLocationSelect={handleLocationSelect}
          />
          {errors['location.coordinates'] && (
            <p className={styles.errorMessage}>{errors['location.coordinates']}</p>
          )}
        </div>
      </div>
      
      <div className={styles.formSection}>
        <h3 className={styles.sectionTitle}>Upload Images</h3>
        
        <div className={styles.formGroup}>
          <label htmlFor="images">Upload Photos of the Issue</label>
          <input
            type="file"
            id="images"
            accept="image/*"
            multiple
            onChange={handleImageUpload}
            className={styles.fileInput}
            disabled={loading}
          />
          
          {formData.images.length > 0 && (
            <div className={styles.imagePreviewContainer}>
              {formData.images.map((image, index) => (
                <div key={index} className={styles.imagePreview}>
                  <img src={image} alt={`Preview ${index + 1}`} />
                  <button
                    type="button"
                    className={styles.removeImageBtn}
                    onClick={() => handleRemoveImage(index)}
                    disabled={loading}
                  >
                    ×
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
      
      <div className={styles.formSection}>
        <h3 className={styles.sectionTitle}>Contact Information</h3>
        
        <div className={styles.formGroup}>
          <label htmlFor="name">Your Name *</label>
          <input
            type="text"
            id="name"
            name="submittedBy.name"
            value={formData.submittedBy.name}
            onChange={handleChange}
            placeholder="Your full name"
            className={errors['submittedBy.name'] ? styles.errorInput : ''}
          />
          {errors['submittedBy.name'] && (
            <p className={styles.errorMessage}>{errors['submittedBy.name']}</p>
          )}
        </div>
        
        <div className={styles.formGroup}>
          <label htmlFor="email">Email Address *</label>
          <input
            type="email"
            id="email"
            name="submittedBy.email"
            value={formData.submittedBy.email}
            onChange={handleChange}
            placeholder="Your email address"
            className={errors['submittedBy.email'] ? styles.errorInput : ''}
          />
          {errors['submittedBy.email'] && (
            <p className={styles.errorMessage}>{errors['submittedBy.email']}</p>
          )}
        </div>
        
        <div className={styles.formGroup}>
          <label htmlFor="phone">Phone Number * (10 digits)</label>
          <input
            type="tel"
            id="phone"
            name="submittedBy.phone"
            value={formData.submittedBy.phone}
            onChange={handleChange}
            placeholder="Enter 10-digit mobile number"
            className={errors['submittedBy.phone'] ? styles.errorInput : ''}
          />
          {errors['submittedBy.phone'] && (
            <p className={styles.errorMessage}>{errors['submittedBy.phone']}</p>
          )}
        </div>
      </div>
      
      <div className={styles.formActions}>
        <button
          type="submit"
          className={styles.submitButton}
          disabled={loading}
        >
          {loading ? 'Submitting...' : 'Submit Complaint'}
        </button>
      </div>
    </form>
  )
}

export default ComplaintForm
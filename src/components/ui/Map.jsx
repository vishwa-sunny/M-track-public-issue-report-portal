import { useRef, useEffect, useState } from 'react'
import PropTypes from 'prop-types'
import { MapContainer, TileLayer, Marker, useMap } from 'react-leaflet'
import 'leaflet/dist/leaflet.css'
import L from 'leaflet'
import styles from './Map.module.css'

// Fix for default marker icon
delete L.Icon.Default.prototype._getIconUrl
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png'
})

const defaultCenter = {
  lat: 40.712776,
  lng: -74.005974
}

// Component to handle map center updates
function MapUpdater({ center }) {
  const map = useMap()
  useEffect(() => {
    map.setView([center.lat, center.lng])
  }, [map, center])
  return null
}

function Map({ location, onLocationSelect, readOnly = false }) {
  const [currentLocation, setCurrentLocation] = useState(location || defaultCenter)
  const markerRef = useRef(null)

  // Try to get user's current location
  useEffect(() => {
    if (!location && !readOnly && navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const userLocation = {
            lat: position.coords.latitude,
            lng: position.coords.longitude
          }
          setCurrentLocation(userLocation)
          if (onLocationSelect) {
            onLocationSelect(userLocation)
          }
        },
        (error) => {
          console.log('Error getting current location:', error)
        }
      )
    }
  }, [location, onLocationSelect, readOnly])

  const handleMapClick = (e) => {
    if (readOnly) return

    const newLocation = {
      lat: e.latlng.lat,
      lng: e.latlng.lng
    }
    setCurrentLocation(newLocation)
    if (onLocationSelect) {
      onLocationSelect(newLocation)
    }
  }

  const eventHandlers = readOnly ? {} : {
    dragend() {
      const marker = markerRef.current
      if (marker) {
        const position = marker.getLatLng()
        const newLocation = {
          lat: position.lat,
          lng: position.lng
        }
        setCurrentLocation(newLocation)
        if (onLocationSelect) {
          onLocationSelect(newLocation)
        }
      }
    }
  }

  return (
    <div className={styles.mapContainer}>
      <MapContainer
        center={[currentLocation.lat, currentLocation.lng]}
        zoom={14}
        style={{ height: '300px', width: '100%' }}
        onClick={handleMapClick}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <Marker
          position={[currentLocation.lat, currentLocation.lng]}
          draggable={!readOnly}
          ref={markerRef}
          eventHandlers={eventHandlers}
        />
        <MapUpdater center={currentLocation} />
      </MapContainer>

      {!readOnly && (
        <p className={styles.mapHelper}>
          Click on the map to set the exact location or drag the marker to adjust
        </p>
      )}
    </div>
  )
}

Map.propTypes = {
  location: PropTypes.shape({
    lat: PropTypes.number,
    lng: PropTypes.number
  }),
  onLocationSelect: PropTypes.func,
  readOnly: PropTypes.bool
}

export default Map
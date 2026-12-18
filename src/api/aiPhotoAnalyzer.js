// AI-assisted photo analysis for maintenance complaints.
// This is a client-side, heuristic-based analysis module.

const measureSizeCategory = (width, height) => {
  const area = width * height
  if (area > 1000000) return 'large'
  if (area > 300000) return 'medium'
  return 'small'
}

const measureIntensity = (sizeCategory) => {
  switch (sizeCategory) {
    case 'large': return 'high'
    case 'medium': return 'medium'
    default: return 'low'
  }
}

const inferRiskFromLevel = (intensity) => {
  switch (intensity) {
    case 'high': return 'high'
    case 'medium': return 'medium'
    default: return 'low'
  }
}

const estimateResponseTime = (risk) => {
  switch (risk) {
    case 'high': return '1-3 hours'
    case 'medium': return '4-12 hours'
    default: return '24+ hours'
  }
}

export const analyzeSingleImage = (imageUrl) => {
  return new Promise((resolve) => {
    const img = new Image()
    img.crossOrigin = 'Anonymous'
    img.onload = () => {
      const sizeCategory = measureSizeCategory(img.width, img.height)
      const intensity = measureIntensity(sizeCategory)
      const riskLevel = inferRiskFromLevel(intensity)
      const responseTime = estimateResponseTime(riskLevel)

      resolve({
        imageUrl,
        width: img.width,
        height: img.height,
        sizeCategory,
        intensity,
        riskLevel,
        responseTime
      })
    }

    img.onerror = () => {
      resolve({
        imageUrl,
        width: null,
        height: null,
        sizeCategory: 'unknown',
        intensity: 'unknown',
        riskLevel: 'unknown',
        responseTime: 'unknown'
      })
    }

    img.src = imageUrl
  })
}

export const analyzeComplaintImages = async (imageUrls = []) => {
  if (!imageUrls || !imageUrls.length) {
    return {
      imageCount: 0,
      overallIntensity: 'low',
      overallRisk: 'low',
      estimatedResponseTime: '24+ hours',
      items: []
    }
  }

  const items = await Promise.all(imageUrls.map(analyzeSingleImage))

  const riskPriority = ['unknown', 'low', 'medium', 'high']
  const overallRisk = items.reduce((best, item) => {
    if (!item.riskLevel) return best
    return riskPriority.indexOf(item.riskLevel) > riskPriority.indexOf(best)
      ? item.riskLevel
      : best
  }, 'low')

  const intensityPriority = ['unknown', 'low', 'medium', 'high']
  const overallIntensity = items.reduce((best, item) => {
    if (!item.intensity) return best
    return intensityPriority.indexOf(item.intensity) > intensityPriority.indexOf(best)
      ? item.intensity
      : best
  }, 'low')

  const estimatedResponseTime = estimateResponseTime(overallRisk)

  return {
    imageCount: items.length,
    overallIntensity,
    overallRisk,
    estimatedResponseTime,
    items
  }
}

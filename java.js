import Tflite from 'react-native-tflite';
let tflite = new Tflite();

// Example placeholder values for lint safety (no runtime binding in this module)
const imagePathFromCamera = ''
const setIntensity = () => {}

// Load the model you created
tflite.loadModel({
  model: 'pothole_model.tflite', 
  labels: 'labels.txt'
}, (err, results) => {
  if (err) console.log(err)
  else console.log('AI Ready!', results)
})

// Run the AI on a photo
tflite.runModelOnImage({
  path: imagePathFromCamera,
  numResults: 1
}, (err, results) => {
  if (err) {
    console.log(err)
    return
  }

  if (results && results.length > 0) {
    setIntensity(results[0].label)
  }
})
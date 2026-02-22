const express = require('express')
const multer = require('multer')
const cors = require('cors')
const fs = require('fs')

const app = express()
app.use(cors())

// ✅ Create uploads folder if not exists
if (!fs.existsSync('uploads')) {
  fs.mkdirSync('uploads')
}

// ✅ Storage configuration
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/')
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + '-' + file.originalname)
  },
})

// ✅ File type validation (only PDF allowed)
const fileFilter = (req, file, cb) => {
  if (file.mimetype === 'application/pdf') {
    cb(null, true)
  } else {
    cb(new Error('Only PDF files are allowed'), false)
  }
}

// ✅ Multer setup with size limit (2MB)
const upload = multer({
  storage,
  fileFilter,
  limits: { fileSize: 2 * 1024 * 1024 }, // 2MB
})

let totalUploads = 0

// ✅ Upload API
app.post('/upload', upload.single('invoice'), (req, res) => {
  totalUploads++
  console.log('Upload received. Total:', totalUploads)

  res.json({
    message: 'Invoice uploaded successfully',
    totalUploads,
  })
})

// ✅ Global error handler
app.use((err, req, res, next) => {
  console.error(err.message)

  if (err.code === 'LIMIT_FILE_SIZE') {
    return res.status(400).json({
      error: 'File size exceeds 2MB limit',
    })
  }

  res.status(400).json({
    error: err.message,
  })
})

// ✅ Health check
app.get('/', (req, res) => {
  res.send('Backend is running')
})

app.listen(8000, () => {
  console.log('Server running on port 8000')
})
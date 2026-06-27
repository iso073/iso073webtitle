import fs from 'fs'
import path from 'path'
import jwt from 'jsonwebtoken'

export const config = {
  api: {
    bodyParser: {
      sizeLimit: '10mb', // Allow uploads up to 10MB
    },
  },
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', ['POST'])
    return res.status(405).end(`Method ${req.method} Not Allowed`)
  }

  // Auth check
  const auth = req.headers.authorization || ''
  const token = auth.split(' ')[1]
  try {
    const secret = process.env.JWT_SECRET || 'dev-secret'
    const payload = jwt.verify(token, secret)
    if (!payload || payload.role !== 'admin') {
      return res.status(401).json({ error: 'Unauthorized' })
    }
  } catch (e) {
    return res.status(401).json({ error: 'Unauthorized' })
  }

  const { file, name } = req.body || {}
  if (!file || !name) {
    return res.status(400).json({ error: 'File data and file name are required' })
  }

  try {
    // Check if it is a valid base64 data URL
    const matches = file.match(/^data:([A-Za-z-+\/]+);base64,(.+)$/)
    if (!matches || matches.length !== 3) {
      return res.status(400).json({ error: 'Invalid base64 image data format' })
    }

    const fileType = matches[1]
    const base64Data = matches[2]
    const buffer = Buffer.from(base64Data, 'base64')

    // Validate file type (only allow images)
    if (!fileType.startsWith('image/')) {
      return res.status(400).json({ error: 'Only image files are allowed' })
    }

    // Determine file extension
    let extension = path.extname(name).toLowerCase()
    if (!extension) {
      // Fallback based on mime type
      const mimeToExt = {
        'image/jpeg': '.jpg',
        'image/jpg': '.jpg',
        'image/png': '.png',
        'image/gif': '.gif',
        'image/webp': '.webp',
      }
      extension = mimeToExt[fileType] || '.jpg'
    }

    // Generate unique file name
    const uniqueFilename = `upload_${Date.now()}_${Math.random().toString(36).substring(2, 9)}${extension}`
    
    // Ensure public/uploads directory exists
    const uploadDir = path.join(process.cwd(), 'public', 'uploads')
    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir, { recursive: true })
    }

    // Write file to local disk
    const filePath = path.join(uploadDir, uniqueFilename)
    fs.writeFileSync(filePath, buffer)

    // Return the relative URL path
    const fileUrl = `/uploads/${uniqueFilename}`
    return res.status(200).json({ url: fileUrl })
  } catch (err) {
    return res.status(500).json({ error: err.message })
  }
}

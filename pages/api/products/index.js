const prisma = require('../../../lib/prisma')

export default async function handler(req, res) {
  if (req.method === 'GET') {
    const products = await prisma.product.findMany({ orderBy: { createdAt: 'desc' } })
    res.status(200).json(products)
    return
  }

  if (req.method === 'POST') {
    // Require Authorization: Bearer <token>
    const auth = req.headers.authorization || ''
    const token = auth.split(' ')[1]
    const jwt = require('jsonwebtoken')
    try {
      const secret = process.env.JWT_SECRET || 'dev-secret'
      const payload = jwt.verify(token, secret)
      if (!payload || payload.role !== 'admin') throw new Error('Unauthorized')
    } catch (e) {
      res.status(401).json({ error: 'Unauthorized' })
      return
    }

    const { name, description, price, stock, imageUrl, category, images } = req.body
    let imagesStr = "[]"
    if (images) {
      imagesStr = typeof images === 'string' ? images : JSON.stringify(images)
    }

    try {
      const product = await prisma.product.create({ 
        data: { 
          name, 
          description, 
          price: Number(price), 
          stock: Number(stock), 
          imageUrl,
          images: imagesStr,
          category: category || 'Diğer'
        } 
      })
      res.status(201).json(product)
    } catch (err) {
      res.status(500).json({ error: err.message })
    }
    return
  }

  res.setHeader('Allow', ['GET', 'POST'])
  res.status(405).end(`Method ${req.method} Not Allowed`)
}

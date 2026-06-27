const prisma = require('../../../lib/prisma')

export default async function handler(req, res) {
  const { id } = req.query
  if (req.method === 'GET') {
    const product = await prisma.product.findUnique({ where: { id: Number(id) } })
    if (!product) return res.status(404).json({ error: 'Not found' })
    return res.status(200).json(product)
  }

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

  if (req.method === 'PUT') {
    const { name, description, price, stock, imageUrl, category, images } = req.body
    let imagesStr = "[]"
    if (images) {
      imagesStr = typeof images === 'string' ? images : JSON.stringify(images)
    }

    try {
      const product = await prisma.product.update({ 
        where: { id: Number(id) }, 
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
      res.status(200).json(product)
    } catch (err) {
      res.status(500).json({ error: err.message })
    }
    return
  }

  if (req.method === 'DELETE') {
    try {
      await prisma.product.delete({ where: { id: Number(id) } })
      res.status(204).end()
    } catch (err) {
      res.status(500).json({ error: err.message })
    }
    return
  }

  res.setHeader('Allow', ['GET', 'PUT', 'DELETE'])
  res.status(405).end(`Method ${req.method} Not Allowed`)
}

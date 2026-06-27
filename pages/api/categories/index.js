const prisma = require('../../../lib/prisma')
const jwt = require('jsonwebtoken')

export default async function handler(req, res) {
  if (req.method === 'GET') {
    try {
      const categories = await prisma.category.findMany({
        orderBy: { name: 'asc' }
      })
      res.status(200).json(categories)
    } catch (err) {
      res.status(500).json({ error: err.message })
    }
    return
  }

  if (req.method === 'POST') {
    // Require Authorization: Bearer <token>
    const auth = req.headers.authorization || ''
    const token = auth.split(' ')[1]
    
    try {
      const secret = process.env.JWT_SECRET || 'dev-secret'
      const payload = jwt.verify(token, secret)
      if (!payload || payload.role !== 'admin') {
        res.status(401).json({ error: 'Unauthorized' })
        return
      }
    } catch (e) {
      res.status(401).json({ error: 'Unauthorized' })
      return
    }

    const { name } = req.body
    if (!name || !name.trim()) {
      res.status(400).json({ error: 'Category name is required' })
      return
    }

    try {
      // Check if category already exists
      const existing = await prisma.category.findUnique({
        where: { name: name.trim() }
      })
      if (existing) {
        res.status(400).json({ error: 'Category already exists' })
        return
      }

      const category = await prisma.category.create({
        data: { name: name.trim() }
      })
      res.status(201).json(category)
    } catch (err) {
      res.status(500).json({ error: err.message })
    }
    return
  }

  res.setHeader('Allow', ['GET', 'POST'])
  res.status(405).end(`Method ${req.method} Not Allowed`)
}
